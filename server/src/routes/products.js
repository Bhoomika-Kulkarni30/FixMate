import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { createProduct, deleteProduct, getProduct, listProducts, updateProduct } from '../controllers/productController.js';

const router = Router();
router.use(protect, authorize('customer', 'admin'));
router.get('/', listProducts);
router.post('/', createProduct);
router.get('/:id', getProduct);
router.patch('/:id', updateProduct);
router.delete('/:id', deleteProduct);
export default router;
