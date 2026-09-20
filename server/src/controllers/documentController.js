import fs from 'fs';
import { DocumentFile } from '../models/Document.js';
import { Product } from '../models/Product.js';
import { publicFileKey, resolveStoredFile } from '../middleware/upload.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const uploadDocument = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'File is required.');
  const product = await Product.findOne({ _id: req.body.productId, customer: req.user._id });
  if (!product) throw new ApiError(404, 'Product not found.');
  const type = req.body.type;
  if (!['bill', 'warranty', 'service'].includes(type)) throw new ApiError(400, 'Invalid document type.');
  const doc = await DocumentFile.create({
    customer: req.user._id,
    product: product._id,
    type,
    originalName: req.file.originalname,
    mimeType: req.file.mimetype,
    size: req.file.size,
    storageKey: publicFileKey(req.user._id, req.file.filename),
  });
  res.status(201).json(doc);
});

export const listDocuments = asyncHandler(async (req, res) => {
  const filter = { customer: req.user._id };
  if (req.query.productId) filter.product = req.query.productId;
  const items = await DocumentFile.find(filter).populate('product', 'name brand').sort({ createdAt: -1 });
  res.json(items);
});

export const getDocumentMeta = asyncHandler(async (req, res) => {
  const doc = await DocumentFile.findById(req.params.id);
  if (!doc) throw new ApiError(404, 'Document not found.');
  if (String(doc.customer) !== String(req.user._id) && req.user.role !== 'admin') {
    throw new ApiError(403, 'You cannot access this file.');
  }
  res.json(doc);
});

export const downloadDocument = asyncHandler(async (req, res) => {
  const doc = await DocumentFile.findById(req.params.id);
  if (!doc) throw new ApiError(404, 'Document not found.');
  if (String(doc.customer) !== String(req.user._id) && req.user.role !== 'admin') {
    throw new ApiError(403, 'You cannot access this file.');
  }
  const full = resolveStoredFile(doc.storageKey);
  if (!fs.existsSync(full)) throw new ApiError(404, 'File is missing on disk.');
  res.setHeader('Content-Type', doc.mimeType || 'application/octet-stream');
  res.setHeader('Content-Disposition', `${req.query.dl === '1' ? 'attachment' : 'inline'}; filename="${doc.originalName}"`);
  fs.createReadStream(full).pipe(res);
});

export const deleteDocument = asyncHandler(async (req, res) => {
  const doc = await DocumentFile.findById(req.params.id);
  if (!doc) throw new ApiError(404, 'Document not found.');
  if (String(doc.customer) !== String(req.user._id)) throw new ApiError(403, 'You cannot delete this file.');
  const full = resolveStoredFile(doc.storageKey);
  if (fs.existsSync(full)) fs.unlinkSync(full);
  await doc.deleteOne();
  res.json({ ok: true });
});
