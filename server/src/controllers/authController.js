import { body } from 'express-validator';
import { User } from '../models/User.js';
import { TechnicianProfile } from '../models/TechnicianProfile.js';
import { signToken } from '../utils/jwt.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function authPayload(user) {
  return { token: signToken({ id: user._id, role: user.role }), user: user.toSafeJSON() };
}

export const registerCustomerValidators = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
];

export const registerTechnicianValidators = [
  ...registerCustomerValidators,
  body('services').isArray({ min: 1 }).withMessage('Select at least one service'),
];

export const loginValidators = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
];

export const registerCustomer = asyncHandler(async (req, res) => {
  const exists = await User.findOne({ email: req.body.email.toLowerCase() });
  if (exists) throw new ApiError(409, 'An account with this email already exists.');
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    phone: req.body.phone,
    role: 'customer',
    location: req.body.location,
  });
  res.status(201).json(authPayload(user));
});

export const registerTechnician = asyncHandler(async (req, res) => {
  const exists = await User.findOne({ email: req.body.email.toLowerCase() });
  if (exists) throw new ApiError(409, 'An account with this email already exists.');
  const user = await User.create({
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    phone: req.body.phone,
    role: 'technician',
    location: req.body.location,
  });
  await TechnicianProfile.create({
    user: user._id,
    services: req.body.services,
    specializations: req.body.specializations || [],
    experienceYears: req.body.experienceYears || 0,
    qualifications: req.body.qualifications || [],
    shop: req.body.shop || {},
    location: {
      lat: req.body.location?.lat ?? 12.9352,
      lng: req.body.location?.lng ?? 77.6245,
    },
    verificationStatus: 'pending',
    verificationMeta: {
      method: 'demo',
      label: 'Demo identity check (no Aadhaar stored)',
      submittedAt: new Date(),
    },
  });
  res.status(201).json(authPayload(user));
});

export const login = asyncHandler(async (req, res) => {
  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(req.body.password))) {
    throw new ApiError(401, 'Invalid email or password.');
  }
  const safe = await User.findById(user._id);
  res.json(authPayload(safe));
});

export const me = asyncHandler(async (req, res) => {
  let profile = null;
  if (req.user.role === 'technician') {
    profile = await TechnicianProfile.findOne({ user: req.user._id });
  }
  res.json({ user: req.user.toSafeJSON(), profile });
});

export const updateMe = asyncHandler(async (req, res) => {
  const fields = ['name', 'phone', 'location', 'savedAddresses', 'avatar'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) req.user[f] = req.body[f];
  });
  await req.user.save();
  res.json({ user: req.user.toSafeJSON() });
});
