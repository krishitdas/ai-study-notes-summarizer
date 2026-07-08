import { Router } from 'express';
import { summarizeNotes } from '../controllers/summarizeController.js';
import { uploadPdf } from '../middleware/upload.js';

const router = Router();

router.post('/', uploadPdf.single('file'), summarizeNotes);

export default router;
