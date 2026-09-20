import { Review } from '../models/Review.js';
import { ServiceRequest } from '../models/ServiceRequest.js';
import { ServiceHistory } from '../models/ServiceHistory.js';
import { TechnicianProfile } from '../models/TechnicianProfile.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createReview = asyncHandler(async (req, res) => {
  const { rating, review, serviceRequestId } = req.body;
  const request = await ServiceRequest.findById(serviceRequestId);
  if (!request || String(request.customer) !== String(req.user._id)) throw new ApiError(404, 'Request not found.');
  if (request.status !== 'completed') throw new ApiError(400, 'You can review after completion.');
  const existing = await Review.findOne({ serviceRequest: request._id });
  if (existing) throw new ApiError(409, 'Already reviewed.');
  const doc = await Review.create({
    rating,
    review: review || '',
    customer: req.user._id,
    technician: request.technician,
    serviceRequest: request._id,
  });
  const stats = await Review.aggregate([
    { $match: { technician: request.technician } },
    { $group: { _id: '$technician', avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  if (stats[0]) {
    await TechnicianProfile.findOneAndUpdate(
      { user: request.technician },
      { ratingAvg: Math.round(stats[0].avg * 10) / 10, ratingCount: stats[0].count }
    );
  }
  await ServiceHistory.findOneAndUpdate({ serviceRequest: request._id }, { rating });
  res.status(201).json(doc);
});

export const technicianReviews = asyncHandler(async (req, res) => {
  const items = await Review.find({ technician: req.params.id })
    .populate('customer', 'name avatar')
    .sort({ createdAt: -1 });
  res.json(items);
});
