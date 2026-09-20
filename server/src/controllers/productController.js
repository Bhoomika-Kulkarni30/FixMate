import { Product } from '../models/Product.js';
import { DocumentFile } from '../models/Document.js';
import { ServiceHistory } from '../models/ServiceHistory.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

function expiryFrom(purchaseDate, months) {
  const d = new Date(purchaseDate);
  d.setMonth(d.getMonth() + Number(months || 0));
  return d;
}

function sortProducts(list) {
  const rank = (p) => {
    const days = Math.ceil((new Date(p.warrantyExpiry) - new Date()) / 86400000);
    if (days < 0) return 2;
    return 0;
  };
  return [...list].sort((a, b) => {
    const ra = rank(a);
    const rb = rank(b);
    if (ra !== rb) return ra - rb;
    return new Date(a.warrantyExpiry) - new Date(b.warrantyExpiry);
  });
}

export const createProduct = asyncHandler(async (req, res) => {
  const { name, brand, category, purchaseDate, purchasePrice, warrantyDurationMonths, warrantyExpiry, notes } = req.body;
  const expiry = warrantyExpiry ? new Date(warrantyExpiry) : expiryFrom(purchaseDate, warrantyDurationMonths);
  const product = await Product.create({
    customer: req.user._id,
    name,
    brand,
    category,
    purchaseDate,
    purchasePrice,
    warrantyDurationMonths: warrantyDurationMonths || 12,
    warrantyExpiry: expiry,
    notes,
  });
  res.status(201).json(product);
});

export const listProducts = asyncHandler(async (req, res) => {
  const items = await Product.find({ customer: req.user._id });
  res.json(sortProducts(items));
});

export const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, customer: req.user._id });
  if (!product) throw new ApiError(404, 'Product not found.');
  const documents = await DocumentFile.find({ product: product._id, customer: req.user._id });
  const history = await ServiceHistory.find({ product: product._id, customer: req.user._id })
    .populate('technician', 'name')
    .sort({ completedAt: -1 });
  res.json({ product, documents, history });
});

export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ _id: req.params.id, customer: req.user._id });
  if (!product) throw new ApiError(404, 'Product not found.');
  const fields = ['name', 'brand', 'category', 'purchaseDate', 'purchasePrice', 'warrantyDurationMonths', 'warrantyExpiry', 'notes'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) product[f] = req.body[f];
  });
  if (req.body.purchaseDate && req.body.warrantyDurationMonths && !req.body.warrantyExpiry) {
    product.warrantyExpiry = expiryFrom(req.body.purchaseDate, req.body.warrantyDurationMonths);
  }
  await product.save();
  res.json(product);
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOneAndDelete({ _id: req.params.id, customer: req.user._id });
  if (!product) throw new ApiError(404, 'Product not found.');
  await DocumentFile.deleteMany({ product: product._id, customer: req.user._id });
  res.json({ ok: true });
});
