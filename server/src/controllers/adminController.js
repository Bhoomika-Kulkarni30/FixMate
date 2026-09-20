import { User } from '../models/User.js';
import { TechnicianProfile } from '../models/TechnicianProfile.js';
import { ServiceRequest } from '../models/ServiceRequest.js';
import { Payment } from '../models/Payment.js';
import { Complaint } from '../models/Complaint.js';
import { Category } from '../models/Category.js';
import { notify } from '../services/notify.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const stats = asyncHandler(async (req, res) => {
  const [customers, technicians, pending, active, completed, payments] = await Promise.all([
    User.countDocuments({ role: 'customer' }),
    User.countDocuments({ role: 'technician' }),
    TechnicianProfile.countDocuments({ verificationStatus: 'pending' }),
    ServiceRequest.countDocuments({ status: { $in: ['requested', 'accepted', 'on_the_way', 'arrived', 'repairing'] } }),
    ServiceRequest.countDocuments({ status: 'completed' }),
    Payment.aggregate([{ $match: { status: 'paid' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
  ]);
  res.json({
    customers,
    technicians,
    pending,
    active,
    completed,
    revenue: payments[0]?.total || 0,
  });
});

export const pendingTechnicians = asyncHandler(async (req, res) => {
  const items = await TechnicianProfile.find({ verificationStatus: 'pending' }).populate('user', 'name email phone createdAt');
  res.json(items);
});

export const verifyTechnician = asyncHandler(async (req, res) => {
  const status = req.body.status;
  if (!['verified', 'rejected'].includes(status)) throw new ApiError(400, 'Invalid verification status.');
  const profile = await TechnicianProfile.findByIdAndUpdate(
    req.params.id,
    {
      verificationStatus: status,
      'verificationMeta.reviewedAt': new Date(),
      'verificationMeta.notes': req.body.notes || '',
    },
    { new: true }
  ).populate('user', 'name email');
  if (!profile) throw new ApiError(404, 'Not found.');
  await notify(profile.user._id, {
    title: status === 'verified' ? 'You are verified' : 'Verification was not approved',
    body:
      status === 'verified'
        ? 'You can now go online and accept nearby jobs.'
        : 'Please update your profile details and resubmit later.',
    type: 'verification',
  });
  res.json(profile);
});

export const users = asyncHandler(async (req, res) => {
  const role = req.query.role;
  const filter = role ? { role } : { role: { $in: ['customer', 'technician'] } };
  const items = await User.find(filter).sort({ createdAt: -1 }).limit(100);
  res.json(items);
});

export const requests = asyncHandler(async (req, res) => {
  const filter = {};
  const map = {
    pending: 'requested',
    active: { $in: ['accepted', 'on_the_way', 'arrived', 'repairing'] },
    completed: 'completed',
    cancelled: 'cancelled',
  };
  if (req.query.status && map[req.query.status]) filter.status = map[req.query.status];
  const items = await ServiceRequest.find(filter)
    .populate('customer technician', 'name email')
    .sort({ createdAt: -1 })
    .limit(100);
  res.json(items);
});

export const complaints = asyncHandler(async (req, res) => {
  const items = await Complaint.find()
    .populate('customer technician', 'name email')
    .sort({ createdAt: -1 });
  res.json(items);
});

export const updateComplaint = asyncHandler(async (req, res) => {
  const item = await Complaint.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status, adminNote: req.body.adminNote },
    { new: true }
  );
  res.json(item);
});

export const categories = asyncHandler(async (req, res) => {
  const items = await Category.find().sort({ name: 1 });
  res.json(items);
});

export const upsertCategory = asyncHandler(async (req, res) => {
  const item = await Category.findOneAndUpdate({ slug: req.body.slug }, req.body, { upsert: true, new: true, setDefaultsOnInsert: true });
  res.json(item);
});

export const allTechnicians = asyncHandler(async (req, res) => {
  const items = await TechnicianProfile.find().populate('user', 'name email phone');
  res.json(items);
});
