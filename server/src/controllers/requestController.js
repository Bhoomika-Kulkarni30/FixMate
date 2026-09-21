import fs from 'fs';
import { ServiceRequest } from '../models/ServiceRequest.js';
import { ServiceHistory } from '../models/ServiceHistory.js';
import { TechnicianProfile } from '../models/TechnicianProfile.js';
import { Product } from '../models/Product.js';
import { Warranty } from '../models/Warranty.js';
import { Payment } from '../models/Payment.js';
import { findCategory, findProblem } from '../data/catalog.js';
import { findEligibleTechnicians } from '../services/matching.js';
import { notify } from '../services/notify.js';
import { emitToRequest, emitToUser } from '../config/socket.js';
import { haversineKm } from '../utils/geo.js';
import { publicFileKey } from '../middleware/upload.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const ACTIVE = ['requested', 'accepted', 'on_the_way', 'arrived', 'repairing'];
const FLOW = ['requested', 'accepted', 'on_the_way', 'arrived', 'repairing', 'completed'];

export const createRequest = asyncHandler(async (req, res) => {
  let location = req.body.location;
  if (typeof location === 'string') {
    try {
      location = JSON.parse(location);
    } catch {
      location = null;
    }
  }
  const { category, problemSlug, problem, description, scheduleType, scheduledAt, productId } = req.body;
  const cat = findCategory(category);
  if (!cat) throw new ApiError(400, 'Unknown service category.');
  const priced = findProblem(category, problemSlug);
  const photos = (req.files || []).map((f) => publicFileKey(req.user._id, f.filename));

  let product = null;
  if (productId) {
    product = await Product.findOne({ _id: productId, customer: req.user._id });
  }

  const request = await ServiceRequest.create({
    customer: req.user._id,
    product: product?._id,
    category,
    problemSlug,
    problem: problem || priced?.label || 'Repair',
    description: description || '',
    photos,
    location: location || req.user.location,
    scheduleType: scheduleType || 'now',
    scheduledAt,
    estimatedPriceMin: priced?.min ?? 150,
    estimatedPriceMax: priced?.max ?? 500,
    timeline: [{ status: 'requested', at: new Date() }],
  });

  const matches = await findEligibleTechnicians({
    category,
    lat: request.location.lat,
    lng: request.location.lng,
  });

  const payload = await ServiceRequest.findById(request._id).populate('customer', 'name avatar phone location');
  for (const match of matches) {
    emitToUser(String(match.profile.user._id), 'new-request', {
      request: payload,
      distanceKm: match.distanceKm,
    });
    await notify(match.profile.user._id, {
      title: 'New service request available',
      body: `${cat.name} · ${request.problem}`,
      type: 'request',
      meta: { requestId: request._id },
    });
  }

  res.status(201).json({ request: payload, matchCount: matches.length, warrantyHint: warrantyHint(product) });
});

function warrantyHint(product) {
  if (!product) return null;
  const days = Math.ceil((product.warrantyExpiry - new Date()) / 86400000);
  if (days < 0) return null;
  return {
    productId: product._id,
    name: product.name,
    brand: product.brand,
    daysRemaining: days,
    message: 'Your product may still be under warranty.',
  };
}

export const listRequests = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.user.role === 'customer') filter.customer = req.user._id;
  else if (req.user.role === 'technician') filter.technician = req.user._id;
  if (req.query.status) filter.status = req.query.status;
  if (req.query.scope === 'active') filter.status = { $in: ACTIVE };
  const items = await ServiceRequest.find(filter)
    .populate('customer', 'name avatar phone location')
    .populate('technician', 'name avatar phone')
    .populate('product', 'name brand warrantyExpiry')
    .sort({ createdAt: -1 })
    .limit(50);
  res.json(items);
});

export const incomingRequests = asyncHandler(async (req, res) => {
  const profile = await TechnicianProfile.findOne({ user: req.user._id });
  if (!profile) throw new ApiError(404, 'Technician profile not found.');
  if (profile.verificationStatus !== 'verified') {
    return res.json([]);
  }
  const items = await ServiceRequest.find({
    status: 'requested',
    category: { $in: profile.services },
    technician: null,
  })
    .populate('customer', 'name avatar phone location')
    .sort({ createdAt: -1 })
    .limit(20);

  const enriched = items
    .map((r) => ({
      ...r.toObject(),
      distanceKm: haversineKm(profile.location.lat, profile.location.lng, r.location.lat, r.location.lng),
    }))
    .filter((r) => r.distanceKm == null || r.distanceKm <= profile.serviceRadiusKm);
  res.json(enriched);
});

export const getRequest = asyncHandler(async (req, res) => {
  const item = await ServiceRequest.findById(req.params.id)
    .populate('customer', 'name avatar phone location')
    .populate('technician', 'name avatar phone')
    .populate('product', 'name brand warrantyExpiry category');
  if (!item) throw new ApiError(404, 'Service request not found.');
  const uid = String(req.user._id);
  if (req.user.role !== 'admin' && String(item.customer._id) !== uid && String(item.technician?._id || '') !== uid) {
    throw new ApiError(403, 'You cannot view this request.');
  }
  let distanceKm = null;
  if (item.technician) {
    const profile = await TechnicianProfile.findOne({ user: item.technician._id });
    if (profile) distanceKm = haversineKm(profile.location.lat, profile.location.lng, item.location.lat, item.location.lng);
  }
  res.json({ ...item.toObject(), distanceKm });
});

export const acceptRequest = asyncHandler(async (req, res) => {
  const profile = await TechnicianProfile.findOne({ user: req.user._id });
  if (!profile || profile.verificationStatus !== 'verified') {
    throw new ApiError(403, 'Only verified technicians can accept jobs.');
  }
  if (!profile.isOnline) throw new ApiError(400, 'Go online to accept requests.');

  const busy = await ServiceRequest.findOne({ technician: req.user._id, status: { $in: ACTIVE.filter((s) => s !== 'requested') } });
  if (busy) throw new ApiError(400, 'You already have an active job.');

  const updated = await ServiceRequest.findOneAndUpdate(
    { _id: req.params.id, status: 'requested', technician: null },
    {
      $set: { technician: req.user._id, status: 'accepted' },
      $push: { timeline: { status: 'accepted', at: new Date() } },
    },
    { new: true }
  )
    .populate('customer', 'name avatar phone location')
    .populate('technician', 'name avatar phone');

  if (!updated) throw new ApiError(409, 'This request was already accepted or cancelled.');

  emitToRequest(String(updated._id), 'request-updated', updated);
  emitToUser(String(updated.customer._id), 'request-updated', updated);
  await notify(updated.customer._id, {
    title: 'Technician accepted your request',
    body: `${req.user.name} is assigned to your ${updated.problem.toLowerCase()} request.`,
    type: 'request',
    meta: { requestId: updated._id },
  });
  res.json(updated);
});

export const rejectIncoming = asyncHandler(async (req, res) => {
  res.json({ ok: true });
});

export const updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const item = await ServiceRequest.findById(req.params.id);
  if (!item) throw new ApiError(404, 'Not found.');
  if (String(item.technician) !== String(req.user._id)) throw new ApiError(403, 'Not your job.');
  const currentIndex = FLOW.indexOf(item.status);
  const nextIndex = FLOW.indexOf(status);
  if (nextIndex !== currentIndex + 1) throw new ApiError(400, 'Invalid status transition.');
  item.status = status;
  item.timeline.push({ status, at: new Date() });
  if (req.body.finalPrice) item.finalPrice = Number(req.body.finalPrice);
  if (req.body.additionalCharges) {
    item.additionalCharges = Number(req.body.additionalCharges);
    item.additionalNote = req.body.additionalNote || '';
    item.additionalApproved = false;
  }
  await item.save();

  if (status === 'completed') {
    await ServiceHistory.create({
      serviceRequest: item._id,
      customer: item.customer,
      technician: item.technician,
      product: item.product,
      serviceType: item.category,
      problem: item.problem,
      amount: item.finalPrice || item.estimatedPriceMin,
      status: 'completed',
    });
    await TechnicianProfile.findOneAndUpdate({ user: item.technician }, { $inc: { completedJobs: 1 } });
    await Payment.create({
      serviceRequest: item._id,
      customer: item.customer,
      amount: (item.finalPrice || item.estimatedPriceMin || 0) + (item.additionalApproved ? item.additionalCharges : 0),
      method: 'cash',
      status: 'pending',
    });
  }

  const populated = await ServiceRequest.findById(item._id)
    .populate('customer', 'name avatar phone location')
    .populate('technician', 'name avatar phone');
  emitToRequest(String(item._id), 'request-updated', populated);
  emitToUser(String(item.customer), 'request-updated', populated);

  const messages = {
    on_the_way: 'Your technician is on the way.',
    arrived: 'Your technician has arrived.',
    repairing: 'Repair work has started.',
    completed: 'Service completed.',
  };
  if (messages[status]) {
    await notify(item.customer, {
      title: messages[status],
      body: item.problem,
      type: 'status',
      meta: { requestId: item._id },
    });
  }
  res.json(populated);
});

export const cancelRequest = asyncHandler(async (req, res) => {
  const item = await ServiceRequest.findById(req.params.id);
  if (!item) throw new ApiError(404, 'Not found.');
  const uid = String(req.user._id);
  if (String(item.customer) !== uid && String(item.technician || '') !== uid && req.user.role !== 'admin') {
    throw new ApiError(403, 'Cannot cancel this request.');
  }
  if (['completed', 'cancelled'].includes(item.status)) throw new ApiError(400, 'Request already closed.');
  item.status = 'cancelled';
  item.cancelReason = req.body.reason || '';
  item.timeline.push({ status: 'cancelled', at: new Date(), note: item.cancelReason });
  await item.save();
  const populated = await ServiceRequest.findById(item._id).populate('customer technician', 'name avatar');
  emitToRequest(String(item._id), 'request-updated', populated);
  res.json(populated);
});

export const approveCharges = asyncHandler(async (req, res) => {
  const item = await ServiceRequest.findById(req.params.id);
  if (!item || String(item.customer) !== String(req.user._id)) throw new ApiError(404, 'Not found.');
  item.additionalApproved = true;
  await item.save();
  emitToRequest(String(item._id), 'request-updated', item);
  res.json(item);
});

export const warrantyCheck = asyncHandler(async (req, res) => {
  const warranties = await Warranty.find({
    customer: req.user._id,
    expiryDate: { $gte: new Date() },
  }).sort({ expiryDate: 1 });

  res.json(warranties);
});
