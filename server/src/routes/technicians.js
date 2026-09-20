import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import {
  getTechnician,
  listTechnicians,
  myProfile,
  nearbyTechnicians,
  updateAvailability,
  updateProfile,
} from '../controllers/technicianController.js';
import { technicianReviews } from '../controllers/reviewController.js';

const router = Router();
router.use(protect);
router.get('/', listTechnicians);
router.get('/nearby', nearbyTechnicians);
router.get('/me', authorize('technician'), myProfile);
router.patch('/me', authorize('technician'), updateProfile);
router.patch('/me/availability', authorize('technician'), updateAvailability);
router.get('/:id/reviews', technicianReviews);
router.get('/:id', getTechnician);
export default router;
