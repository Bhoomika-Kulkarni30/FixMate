
import mongoose from 'mongoose';

const timelineSchema = new mongoose.Schema(
  {
    status: String,
    at: { type: Date, default: Date.now },
    note: String,
  },
  { _id: false }
);

const serviceRequestSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    technician: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
      index: true,
    },

    rejectedBy: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      default: null,
    },

    category: { type: String, required: true, index: true },
    problemSlug: String,
    problem: { type: String, required: true },
    description: { type: String, default: '' },
    photos: [String],

    location: {
      address: String,
      city: String,
      lat: Number,
      lng: Number,
      source: {
        type: String,
        enum: ['demo', 'saved', 'manual'],
        default: 'demo',
      },
    },

    scheduleType: {
      type: String,
      enum: ['now', 'scheduled'],
      default: 'now',
    },

    scheduledAt: Date,

    status: {
      type: String,
      enum: [
        'requested',
        'accepted',
        'on_the_way',
        'arrived',
        'repairing',
        'completed',
        'cancelled',
      ],
      default: 'requested',
      index: true,
    },

    estimatedPriceMin: Number,
    estimatedPriceMax: Number,

    finalPrice: { type: Number, default: 0 },
    additionalCharges: { type: Number, default: 0 },
    additionalNote: { type: String, default: '' },
    additionalApproved: { type: Boolean, default: false },

    timeline: [timelineSchema],

    cancelReason: String,
  },
  { timestamps: true }
);

serviceRequestSchema.index({
  status: 1,
  category: 1,
  createdAt: -1,
});

export const ServiceRequest = mongoose.model(
  'ServiceRequest',
  serviceRequestSchema
);
