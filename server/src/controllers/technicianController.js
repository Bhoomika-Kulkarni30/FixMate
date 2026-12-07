import { TechnicianProfile } from '../models/TechnicianProfile.js';
import { Review } from '../models/Review.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { ServiceHistory } from '../models/ServiceHistory.js';

export const listTechnicians = asyncHandler(async (req, res) => {
  const filter = {
    verificationStatus: 'verified',
  };

  if (req.query.category) {
    filter.services = req.query.category;
  }

  const items = await TechnicianProfile.find(filter)
    .populate('user', 'name avatar phone location');

  res.json(items);
});

export const nearbyTechnicians = asyncHandler(async (req, res) => {
  const category = req.query.category;

  const filter = {
    verificationStatus: 'verified',
  };

  if (category) {
    filter.services = category;
  }

  const items = await TechnicianProfile.find(filter)
    .populate('user', 'name avatar phone location');

  res.json(items);
});

export const getTechnician = asyncHandler(async (req, res) => {
  const profile = await TechnicianProfile.findOne({
    $or: [
      { _id: req.params.id },
      { user: req.params.id },
    ],
  }).populate(
    'user',
    'name avatar phone location createdAt'
  );

  if (!profile) {
    throw new ApiError(404, 'Technician not found.');
  }

  const reviews = await Review.find({
    technician: profile.user._id,
  })
    .populate('customer', 'name avatar')
    .sort({ createdAt: -1 })
    .limit(20);

  const history = await ServiceHistory.find({
    technician: profile.user._id,
  })
    .populate('customer', 'name')
    .populate('product', 'name brand')
    .sort({ createdAt: -1 })
    .limit(20);

  res.json({
    profile,
    reviews,
    history,
  });
});

export const myProfile = asyncHandler(async (req, res) => {
  const profile = await TechnicianProfile.findOne({
    user: req.user._id,
  }).populate(
    'user',
    'name avatar phone location'
  );

  res.json(profile);
});

export const updateAvailability = asyncHandler(async (req, res) => {
  const profile = await TechnicianProfile.findOneAndUpdate(
    { user: req.user._id },
    { isOnline: !!req.body.isOnline },
    { new: true }
  );

  res.json(profile);
});

export const updateProfile = asyncHandler(async (req, res) => {
  const allowed = [
    'services',
    'specializations',
    'experienceYears',
    'qualifications',
    'shop',
    'serviceRadiusKm',
    'location',
  ];

  const updates = {};

  allowed.forEach((key) => {
    if (req.body[key] !== undefined) {
      updates[key] = req.body[key];
    }
  });

  const profile = await TechnicianProfile.findOneAndUpdate(
    { user: req.user._id },
    updates,
    { new: true }
  );

  res.json(profile);
});