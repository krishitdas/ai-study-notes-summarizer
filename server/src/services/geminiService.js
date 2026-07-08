import { GoogleGenAI } from '@google/genai';
import { buildStudyNotesPrompt } from '../prompts/studyNotesPrompt.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { GEMINI_TIMEOUT_MS } from '../utils/constants.js';
import { validateStudyMaterial } from '../utils/validateStudyMaterial.js';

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
    throw new AppError('Gemini returned invalid JSON. Please try again.', 502);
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

export const generateStudyMaterial = async ({ text, difficulty }) => {
  const ai = getAiClient();
  const prompt = buildStudyNotesPrompt({ text, difficulty });

  try {
    const response = await withTimeout(
      ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseJsonSchema: studyMaterialSchema,
        },
      }),
      GEMINI_TIMEOUT_MS,
    );

    const parsed = parseGeminiJson(response.text);
    return validateStudyMaterial(parsed);
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError('Gemini could not generate study material right now. Please try again shortly.', 502);
  }
};
