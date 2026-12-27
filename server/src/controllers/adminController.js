
import { User } from '../models/User.js';
import { TechnicianProfile } from '../models/TechnicianProfile.js';
import { ServiceRequest } from '../models/ServiceRequest.js';
import { Payment } from '../models/Payment.js';
import { Complaint } from '../models/Complaint.js';
import { Category } from '../models/Category.js';
import { notify } from '../services/notify.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// Dashboard statistics
export const stats = asyncHandler(async (req, res) => {
  const [customers, technicians, pending, active, completed] =
    await Promise.all([
      User.countDocuments({ role: 'customer' }),

      User.countDocuments({ role: 'technician' }),

      TechnicianProfile.countDocuments({
        verificationStatus: 'pending',
      }),

      ServiceRequest.countDocuments({
        status: {
          $in: [
            'requested',
            'accepted',
            'on_the_way',
            'arrived',
            'repairing',
          ],
        },
      }),

      ServiceRequest.countDocuments({
        status: 'completed',
      }),
    ]);

  res.json({
    customers,
    technicians,
    pending,
    active,
    completed,
  });
});

// Pending technicians
export const pendingTechnicians = asyncHandler(async (req, res) => {
  const technicians = await TechnicianProfile.find({
    verificationStatus: 'pending',
  }).populate(
    'user',
    'name email phone createdAt'
  );

  res.json(technicians);
});

// All technicians
export const allTechnicians = asyncHandler(async (req, res) => {
  const technicians = await TechnicianProfile.find()
    .populate(
      'user',
      'name email phone'
    )
    .sort({ createdAt: -1 });

  res.json(technicians);
});

// Verify / reject technician
export const verifyTechnician = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;

  if (!['verified', 'rejected'].includes(status)) {
    throw new ApiError(
      400,
      'Invalid verification status.'
    );
  }

  const profile = await TechnicianProfile.findByIdAndUpdate(
    req.params.id,
    {
      verificationStatus: status,
      'verificationMeta.reviewedAt': new Date(),
      'verificationMeta.notes': notes || '',
    },
    { new: true }
  ).populate(
    'user',
    'name email phone'
  );

  if (!profile) {
    throw new ApiError(
      404,
      'Technician not found.'
    );
  }

  await notify(profile.user._id, {
    title:
      status === 'verified'
        ? 'Technician verification approved'
        : 'Technician verification rejected',

    body:
      status === 'verified'
        ? 'Your technician account has been verified.'
        : 'Your technician verification was rejected.',

    type: 'verification',
  });

  res.json(profile);
});

// All users
export const users = asyncHandler(async (req, res) => {
  const role = req.query.role;

  const filter = role
    ? { role }
    : {
        role: {
          $in: ['customer', 'technician'],
        },
      };

  const users = await User.find(filter)
    .sort({ createdAt: -1 })
    .limit(100);

  res.json(users);
});

// Service requests
export const requests = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.status) {
    filter.status = req.query.status;
  }

  const requests = await ServiceRequest.find(filter)
    .populate(
      'customer',
      'name email'
    )
    .populate(
      'technician',
      'name email'
    )
    .sort({ createdAt: -1 })
    .limit(100);

  res.json(requests);
});

// Complaints
export const complaints = asyncHandler(async (req, res) => {
  const complaints = await Complaint.find()
    .populate(
      'customer',
      'name email'
    )
    .populate(
      'technician',
      'name email'
    )
    .sort({ createdAt: -1 });

  res.json(complaints);
});

// Update complaint
export const updateComplaint = asyncHandler(async (req, res) => {
  const { status, adminNote } = req.body;

  const validStatuses = [
    'open',
    'in_review',
    'resolved',
  ];

  if (!validStatuses.includes(status)) {
    throw new ApiError(
      400,
      'Invalid complaint status.'
    );
  }

  const complaint = await Complaint.findByIdAndUpdate(
    req.params.id,
    {
      status,
      adminNote: adminNote || '',
    },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!complaint) {
    throw new ApiError(
      404,
      'Complaint not found.'
    );
  }

  res.json(complaint);
});

// Service categories
export const categories = asyncHandler(async (req, res) => {
  const categories = await Category.find()
    .sort({ name: 1 });

  res.json(categories);
});

// Add / update category
export const upsertCategory = asyncHandler(async (req, res) => {
  const category = await Category.findOneAndUpdate(
    { slug: req.body.slug },
    req.body,
    {
      upsert: true,
      new: true,
      setDefaultsOnInsert: true,
      runValidators: true,
    }
  );

  res.json(category);
});
