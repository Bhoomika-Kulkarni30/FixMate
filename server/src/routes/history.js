import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { customerHistory, technicianEarnings, technicianHistory } from '../controllers/historyController.js';

const router = Router();
router.get('/me', protect, authorize('customer'), customerHistory);
router.get('/technician', protect, authorize('technician'), technicianHistory);
router.get('/earnings', protect, authorize('technician'), technicianEarnings);
export default router;
