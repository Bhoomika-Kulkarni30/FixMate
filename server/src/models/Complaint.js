
import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    technician: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },

    serviceRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceRequest',
    },

    message: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ['open', 'in_review', 'resolved'],
      default: 'open',
      index: true,
    },

    adminNote: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const Complaint = mongoose.model(
  'Complaint',
  complaintSchema
);
