import 'pdf-parse/worker';
import { PDFParse } from 'pdf-parse';
import { createCanvas } from '@napi-rs/canvas';
import { AppError } from '../utils/AppError.js';
import { normalizeWhitespace } from '../utils/textUtils.js';

class NodeCanvasFactory {
  create(width, height) {
    const canvas = createCanvas(width, height);
    const context = canvas.getContext('2d');
    return { canvas, context };
  }
  reset(canvasAndContext, width, height) {
    canvasAndContext.canvas.width = width;
    canvasAndContext.canvas.height = height;
  }
  destroy(canvasAndContext) {
    canvasAndContext.canvas.width = 0;
    canvasAndContext.canvas.height = 0;
    canvasAndContext.canvas = null;
    canvasAndContext.context = null;
  }
}

export const extractPdfText = async (buffer) => {
  if (!buffer?.length) {
    throw new AppError('The uploaded PDF is empty.', 400);
  }

  const signature = buffer.subarray(0, 4).toString('utf8');
  if (signature !== '%PDF') {
    throw new AppError('The uploaded file is not a valid PDF.', 400);
  }

  const parser = new PDFParse({ 
    data: buffer,
    CanvasFactory: NodeCanvasFactory
  });

  try {
    const parsed = await parser.getText();
    const text = normalizeWhitespace(parsed.text);

    if (!text) {
      throw new AppError('No readable text could be extracted. If this is a scanned document or image-based PDF, please note that OCR is not currently supported.', 422);
    }

    return text;
  } catch (error) {
    console.error('PDF PARSER ERROR:', error);
    
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError('PDF text extraction failed. Try a text-based PDF or paste the notes directly.', 422);
  } finally {
    if (parser && typeof parser.destroy === 'function') {
      try {
        await parser.destroy();
      } catch (destroyError) {
        console.error('Error destroying PDF parser:', destroyError);
      }
    }
  }
};
