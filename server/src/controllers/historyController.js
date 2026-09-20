import { ServiceHistory } from '../models/ServiceHistory.js';
import { Payment } from '../models/Payment.js';
import { ServiceRequest } from '../models/ServiceRequest.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const customerHistory = asyncHandler(async (req, res) => {
  const items = await ServiceHistory.find({ customer: req.user._id })
    .populate('technician', 'name avatar')
    .populate('product', 'name brand')
    .sort({ completedAt: -1 });
  res.json(items);
});

export const technicianHistory = asyncHandler(async (req, res) => {
  const items = await ServiceHistory.find({ technician: req.user._id })
    .populate('customer', 'name avatar')
    .sort({ completedAt: -1 });
  res.json(items);
});

export const technicianEarnings = asyncHandler(async (req, res) => {
  const completed = await ServiceRequest.find({ technician: req.user._id, status: 'completed' });
  const payments = await Payment.find({ serviceRequest: { $in: completed.map((c) => c._id) }, status: 'paid' });
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayJobs = completed.filter((c) => c.updatedAt >= today);
  const todayAmount = todayJobs.reduce((s, j) => s + (j.finalPrice || j.estimatedPriceMin || 0), 0);
  res.json({
    todayJobs: todayJobs.length,
    todayAmount,
    totalJobs: completed.length,
    totalPaid: payments.reduce((s, p) => s + p.amount, 0),
  });
});
