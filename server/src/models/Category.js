
import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      unique: true,
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    active: {
      type: Boolean,
      default: true,
    },

    problems: [
      {
        slug: String,
        label: String,
        min: Number,
        max: Number,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Category = mongoose.model(
  'Category',
  categorySchema
);
