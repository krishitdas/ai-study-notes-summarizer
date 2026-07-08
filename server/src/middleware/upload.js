import path from 'node:path';
import multer from 'multer';
import { AppError } from '../utils/AppError.js';
import { MAX_PDF_SIZE_BYTES } from '../utils/constants.js';

const storage = multer.memoryStorage();

const fileFilter = (_request, file, callback) => {
  const extension = path.extname(file.originalname || '').toLowerCase();
  const isPdf = file.mimetype === 'application/pdf' && extension === '.pdf';

  if (!isPdf) {
    callback(new AppError('Only PDF uploads are supported.', 400));
    return;
  }

  callback(null, true);
};

export const uploadPdf = multer({
  storage,
  limits: {
    fileSize: MAX_PDF_SIZE_BYTES,
    files: 1,
  },
  fileFilter,
});
