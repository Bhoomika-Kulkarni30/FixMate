import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  allTechnicians,
  categories,
  complaints,
  pendingTechnicians,
  requests,
  stats,
  updateComplaint,
  upsertCategory,
  users,
  verifyTechnician,
} from '../controllers/adminController.js';

const router = Router();
router.use(protect, authorize('admin'));
router.get('/stats', stats);
router.get('/technicians/pending', pendingTechnicians);
router.get('/technicians', allTechnicians);
router.patch('/technicians/:id/verify', verifyTechnician);
router.get('/users', users);
router.get('/service-requests', requests);
router.get('/complaints', complaints);
router.patch('/complaints/:id', updateComplaint);
router.get('/categories', categories);
router.post('/categories', upsertCategory);
export default router;
