import mongoose from 'mongoose';

const serviceHistorySchema = new mongoose.Schema(
  {
    serviceRequest: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceRequest', required: true },
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    technician: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    serviceType: String,
    problem: String,
    amount: Number,
    status: { type: String, default: 'completed' },
    rating: Number,
    completedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const ServiceHistory = mongoose.model('ServiceHistory', serviceHistorySchema);
