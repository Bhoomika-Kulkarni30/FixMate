import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { createReview } from '../controllers/reviewController.js';

const router = Router();
router.post('/', protect, authorize('customer'), createReview);
export default router;
