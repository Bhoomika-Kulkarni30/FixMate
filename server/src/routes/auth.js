import { Router } from 'express';
import {
  login,
  loginValidators,
  me,
  registerCustomer,
  registerCustomerValidators,
  registerTechnician,
  registerTechnicianValidators,
  updateMe,
} from '../controllers/authController.js';
import { validate } from '../middleware/validate.js';
import { protect } from '../middleware/auth.js';

const router = Router();
router.post('/register', registerCustomerValidators, validate, registerCustomer);
router.post('/register/technician', registerTechnicianValidators, validate, registerTechnician);
router.post('/login', loginValidators, validate, login);
router.get('/me', protect, me);
router.patch('/me', protect, updateMe);
export default router;
