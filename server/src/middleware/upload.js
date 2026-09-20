import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { env } from '../config/env.js';
import { ApiError } from '../utils/apiError.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const uploadsRoot = path.join(__dirname, '../../', env.uploadDir);

const allowed = new Set(['image/jpeg', 'image/png', 'image/jpg', 'application/pdf']);

const storage = multer.diskStorage({
  destination(req, file, cb) {
    const dir = path.join(uploadsRoot, String(req.user._id));
    fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename(req, file, cb) {
    const safe = `${Date.now()}-${Math.round(Math.random() * 1e6)}${path.extname(file.originalname).toLowerCase()}`;
    cb(null, safe);
  },
});

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(req, file, cb) {
    if (!allowed.has(file.mimetype)) {
      return cb(new ApiError(400, 'Only PDF, JPG and PNG files are allowed.'));
    }
    cb(null, true);
  },
});

export function publicFileKey(userId, filename) {
  return `${userId}/${filename}`;
}

export function resolveStoredFile(storageKey) {
  const full = path.normalize(path.join(uploadsRoot, storageKey));
  if (!full.startsWith(path.normalize(uploadsRoot))) {
    throw new ApiError(400, 'Invalid file path.');
  }
  return full;
}
