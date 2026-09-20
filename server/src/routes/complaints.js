import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { createComplaint, myComplaints } from '../controllers/complaintController.js';

const router = Router();
router.use(protect, authorize('customer'));
router.get('/', myComplaints);
router.post('/', createComplaint);
export default router;
