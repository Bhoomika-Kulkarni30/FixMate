import mongoose from 'mongoose';

const technicianProfileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
    services: [{ type: String, index: true }],
    specializations: [String],
    experienceYears: { type: Number, default: 0 },
    qualifications: [String],
    shop: {
      name: String,
      address: String,
      lat: Number,
      lng: Number,
    },
    verificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
      index: true,
    },
    verificationMeta: {
      method: { type: String, default: 'demo' },
      label: { type: String, default: 'Demo identity check (no Aadhaar stored)' },
      submittedAt: Date,
      reviewedAt: Date,
      notes: String,
    },
    isOnline: { type: Boolean, default: false, index: true },
    serviceRadiusKm: { type: Number, default: 12 },
    location: {
      lat: { type: Number, default: 12.9716 },
      lng: { type: Number, default: 77.5946 },
    },
    ratingAvg: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
    completedJobs: { type: Number, default: 0 },
  },
  { timestamps: true }
);

technicianProfileSchema.index({ 'location.lat': 1, 'location.lng': 1 });

export const TechnicianProfile = mongoose.model('TechnicianProfile', technicianProfileSchema);
