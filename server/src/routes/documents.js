import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import {
  deleteDocument,
  downloadDocument,
  getDocumentMeta,
  listDocuments,
  uploadDocument,
} from '../controllers/documentController.js';

const router = Router();
router.use(protect);
router.get('/', listDocuments);
router.post('/', upload.single('file'), uploadDocument);
router.get('/:id', getDocumentMeta);
router.get('/:id/file', downloadDocument);
router.delete('/:id', deleteDocument);
export default router;
