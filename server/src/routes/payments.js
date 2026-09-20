import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { getPayment, pay } from '../controllers/paymentController.js';

const router = Router();
router.use(protect, authorize('customer'));
router.post('/', pay);
router.get('/:requestId', getPayment);
export default router;
