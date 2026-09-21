import { Router } from 'express';

import {
  getMyWarranties,
  createWarranty,
  deleteWarranty,
} from '../controllers/warrantyController.js';

import { protect } from '../middleware/auth.js';

const router = Router();

router.get('/', protect, getMyWarranties);

router.post('/', protect, createWarranty);

router.delete('/:id', protect, deleteWarranty);

export default router;