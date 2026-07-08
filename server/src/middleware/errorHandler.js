import multer from 'multer';
import { AppError } from '../utils/AppError.js';
import { MAX_PDF_SIZE_MB } from '../utils/constants.js';

export const errorHandler = (error, _request, response, _next) => {
  if (error.type === 'entity.parse.failed') {
    response.status(400).json({ message: 'Request body must be valid JSON.' });
    return;
  }

  if (error.type === 'entity.too.large') {
    response.status(413).json({ message: 'Request body is too large.' });
    return;
  }

  if (error instanceof multer.MulterError) {
    const message =
      error.code === 'LIMIT_FILE_SIZE'
        ? `PDF uploads must be ${MAX_PDF_SIZE_MB}MB or smaller.`
        : 'The uploaded file could not be processed.';

    response.status(400).json({ message });
    return;
  }

  if (error instanceof AppError) {
    response.status(error.statusCode).json({ message: error.message });
    return;
  }

  console.error(error);
  response.status(500).json({ message: 'Something went wrong while processing your request.' });
};
