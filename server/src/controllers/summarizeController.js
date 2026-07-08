import { extractPdfText } from '../services/pdfService.js';
import { generateStudyMaterial } from '../services/geminiService.js';
import { AppError } from '../utils/AppError.js';
import {
  MAX_TEXT_CHARACTERS,
  MIN_TEXT_CHARACTERS,
  SUPPORTED_DIFFICULTIES,
} from '../utils/constants.js';
import { normalizeWhitespace, wordCount } from '../utils/textUtils.js';

const parseDifficulty = (value) => {
  const difficulty = String(value || 'medium').toLowerCase();
  return SUPPORTED_DIFFICULTIES.includes(difficulty) ? difficulty : 'medium';
};

const validateStudyText = (text) => {
  if (!text) {
    throw new AppError('Add study notes or upload a PDF before summarizing.', 400);
  }

  if (text.length < MIN_TEXT_CHARACTERS) {
    throw new AppError(`Please provide at least ${MIN_TEXT_CHARACTERS} characters of study notes.`, 400);
  }

  if (text.length > MAX_TEXT_CHARACTERS) {
    throw new AppError(`Study notes must be under ${MAX_TEXT_CHARACTERS.toLocaleString()} characters.`, 413);
  }

  if (wordCount(text) < 20) {
    throw new AppError('Please provide at least 20 words so the summary has enough context.', 400);
  }
};

export const summarizeNotes = async (request, response, next) => {
  try {
    const difficulty = parseDifficulty(request.body?.difficulty);
    let sourceText = '';

    if (request.file) {
      sourceText = await extractPdfText(request.file.buffer);
    } else {
      sourceText = normalizeWhitespace(request.body?.text);
    }

    validateStudyText(sourceText);

    const studyMaterial = await generateStudyMaterial({
      text: sourceText,
      difficulty,
    });

    response.status(200).json(studyMaterial);
  } catch (error) {
    next(error);
  }
};
