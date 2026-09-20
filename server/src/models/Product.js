import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    name: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true },
    purchaseDate: { type: Date, required: true },
    purchasePrice: { type: Number, default: 0 },
    warrantyDurationMonths: { type: Number, default: 12 },
    warrantyExpiry: { type: Date, required: true, index: true },
    imageUrl: { type: String, default: '' },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

productSchema.virtual('status').get(function status() {
  const now = new Date();
  const days = Math.ceil((this.warrantyExpiry - now) / (1000 * 60 * 60 * 24));
  if (days < 0) return 'expired';
  if (days <= 30) return 'expiring';
  return 'active';
});

productSchema.set('toJSON', { virtuals: true });
productSchema.set('toObject', { virtuals: true });

export const Product = mongoose.model('Product', productSchema);
