import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  acceptRequest,
  approveCharges,
  cancelRequest,
  createRequest,
  getRequest,
  incomingRequests,
  listRequests,
  rejectIncoming,
  updateStatus,
  warrantyCheck,
} from '../controllers/requestController.js';

const router = Router();
router.use(protect);
router.get('/', listRequests);
router.get('/incoming', authorize('technician'), incomingRequests);
router.get('/warranty-check', authorize('customer'), warrantyCheck);
router.post('/', authorize('customer'), upload.array('photos', 4), createRequest);
router.get('/:id', getRequest);
router.post('/:id/accept', authorize('technician'), acceptRequest);
router.post('/:id/reject', authorize('technician'), rejectIncoming);
router.patch('/:id/status', authorize('technician'), updateStatus);
router.post('/:id/cancel', cancelRequest);
router.post('/:id/approve-charges', authorize('customer'), approveCharges);
export default router;
