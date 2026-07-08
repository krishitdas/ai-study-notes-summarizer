import { GoogleGenAI } from '@google/genai';
import { buildStudyNotesPrompt } from '../prompts/studyNotesPrompt.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { GEMINI_TIMEOUT_MS } from '../utils/constants.js';
import { validateStudyMaterial } from '../utils/validateStudyMaterial.js';

const GEMINI_MODEL = 'gemini-2.5-flash';

const studyMaterialSchema = {
  type: 'object',
  properties: {
    title: { type: 'string' },
    summary: { type: 'string' },
    keyPoints: {
      type: 'array',
      minItems: 6,
      maxItems: 8,
      items: { type: 'string' },
    },
    importantTerms: {
      type: 'array',
      minItems: 5,
      maxItems: 10,
      items: {
        type: 'object',
        properties: {
          term: { type: 'string' },
          definition: { type: 'string' },
        },
        required: ['term', 'definition'],
      },
    },
    quiz: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          question: { type: 'string' },
          options: {
            type: 'array',
            minItems: 4,
            maxItems: 4,
            items: { type: 'string' },
          },
          correctAnswer: { type: 'string' },
        },
        required: ['question', 'options', 'correctAnswer'],
      },
      minItems: 5,
      maxItems: 5,
    },
  },
  required: ['title', 'summary', 'keyPoints', 'importantTerms', 'quiz'],
};

const withTimeout = (promise, timeoutMs) =>
  Promise.race([
    promise,
    new Promise((_, reject) => {
      setTimeout(() => {
        reject(new AppError('Gemini took too long to respond. Please try again.', 504));
      }, timeoutMs);
    }),
  ]);

const parseGeminiJson = (rawText) => {
  try {
    return JSON.parse(rawText);
  } catch {
    throw new AppError('Gemini returned an invalid response.', 502);
  }
};

let aiClient = null;

const getAiClient = () => {
  if (!aiClient) {
    if (!env.geminiApiKey) {
      throw new AppError('Gemini API key is not configured on the server.', 500);
    }
    aiClient = new GoogleGenAI({ apiKey: env.geminiApiKey });
  }
  return aiClient;
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getApiErrorCode = (error) => error?.error?.code || error?.code || error?.status;
const getApiErrorStatus = (error) => error?.error?.status || error?.status || error?.response?.status;
const getApiErrorMessage = (error) => error?.error?.message || error?.message || 'Unknown error';

const handleGeminiError = (error) => {
  if (error instanceof AppError) {
    return error;
  }

  const code = getApiErrorCode(error);
  const status = getApiErrorStatus(error);

  if (code === 503 || status === 'UNAVAILABLE') {
    return new AppError('Gemini is currently experiencing high demand. Please wait a few moments and try again.', 503);
  }
  if (code === 429 || status === 'RESOURCE_EXHAUSTED') {
    return new AppError('Gemini request limit reached. Please try again shortly.', 429);
  }
  if (code === 401 || code === 403 || status === 'PERMISSION_DENIED' || status === 'UNAUTHENTICATED') {
    return new AppError('Gemini authentication failed.', 401);
  }

  return new AppError('Gemini could not generate study material right now. Please try again shortly.', 502);
};

export const generateStudyMaterial = async ({ text, difficulty }) => {
  const ai = getAiClient();
  const prompt = buildStudyNotesPrompt({ text, difficulty });

  const maxAttempts = 4;
  const backoffDelays = [2000, 4000, 8000];
  const startTime = Date.now();

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await withTimeout(
        ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: prompt,
          config: {
            responseMimeType: 'application/json',
            responseJsonSchema: studyMaterialSchema,
          },
        }),
        GEMINI_TIMEOUT_MS,
      );

      const parsed = parseGeminiJson(response.text);

      console.log('===== RAW GEMINI RESPONSE =====');
      console.log(JSON.stringify(parsed, null, 2));
      console.log('===============================');

      const numQuestions = Array.isArray(parsed.quiz) ? parsed.quiz.length : 0;
      console.log(`[Validation Stats] Total quiz questions: ${numQuestions}`);
      
      if (Array.isArray(parsed.quiz)) {
        parsed.quiz.forEach((q, i) => {
          const numOptions = Array.isArray(q.options) ? q.options.length : 0;
          let exactMatch = false;
          if (Array.isArray(q.options) && typeof q.correctAnswer === 'string') {
            exactMatch = q.options.some(opt => typeof opt === 'string' && opt.trim() === q.correctAnswer.trim());
          }
          console.log(`[Validation Stats] Question ${i + 1} -> Options count: ${numOptions} | Exact Answer Match: ${exactMatch}`);
        });
      }

      const validated = validateStudyMaterial(parsed);
      
      const totalDuration = Date.now() - startTime;
      console.log(`[Gemini API] Success on attempt ${attempt} after ${totalDuration}ms`);
      
      return validated;
    } catch (error) {
      const isLastAttempt = attempt === maxAttempts;
      
      const code = getApiErrorCode(error);
      const status = getApiErrorStatus(error);
      const message = getApiErrorMessage(error);
      
      const isRetryable = code === 503 || status === 'UNAVAILABLE';
      
      console.log(`[Gemini API] Attempt ${attempt}/${maxAttempts} failed.`);
      console.log(`[Gemini API] Model: ${GEMINI_MODEL}`);
      console.log(`[Gemini API] Error Code: ${code} | Status: ${status}`);
      console.log(`[Gemini API] Message: ${message}`);
      console.log(`[Gemini API] Duration so far: ${Date.now() - startTime}ms`);
      
      if (!isRetryable || isLastAttempt) {
        console.error("========== GEMINI ERROR ==========");
        console.error(error);
        console.error("=================================");
        throw handleGeminiError(error);
      }

      const waitTime = backoffDelays[attempt - 1];
      console.log(`[Gemini API] Retrying in ${waitTime}ms...`);
      await wait(waitTime);
    }
  }
};
