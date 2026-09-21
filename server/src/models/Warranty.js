import mongoose from 'mongoose';

const warrantySchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    productName: {
      type: String,
      required: true,
    },

    brand: {
      type: String,
      required: true,
    },

    purchaseDate: {
      type: Date,
      required: true,
    },

    expiryDate: {
      type: Date,
      required: true,
    },

    inoviceNumber: {
      type: String,
    },

    notes: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const Warranty = mongoose.model('Warranty', warrantySchema);