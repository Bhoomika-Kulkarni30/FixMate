import { Complaint } from '../models/Complaint.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createComplaint = asyncHandler(async (req, res) => {
  const item = await Complaint.create({
    customer: req.user._id,
    technician: req.body.technicianId,
    serviceRequest: req.body.serviceRequestId,
    message: req.body.message,
  });
  res.status(201).json(item);
});

export const myComplaints = asyncHandler(async (req, res) => {
  const items = await Complaint.find({ customer: req.user._id }).sort({ createdAt: -1 });
  res.json(items);
});
