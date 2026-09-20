import { Category } from '../models/Category.js';
import { CATEGORIES } from '../data/catalog.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const listServices = asyncHandler(async (req, res) => {
  let items = await Category.find({ active: true }).sort({ name: 1 });
  if (!items.length) items = CATEGORIES.map((c) => ({ ...c, active: true }));
  res.json(items);
});
