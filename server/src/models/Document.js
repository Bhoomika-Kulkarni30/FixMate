import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
    type: { type: String, enum: ['bill', 'warranty', 'service'], required: true },
    originalName: String,
    mimeType: String,
    size: Number,
    storageKey: { type: String, required: true },
  },
  { timestamps: true }
);

export const DocumentFile = mongoose.model('Document', documentSchema);
