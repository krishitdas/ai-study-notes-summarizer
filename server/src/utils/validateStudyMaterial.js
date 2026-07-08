import { AppError } from './AppError.js';

const isString = (value) => typeof value === 'string' && value.trim().length > 0;

const validateStringArray = (value, fieldName, minLength) => {
  if (!Array.isArray(value) || value.length < minLength || !value.every(isString)) {
    throw new AppError(`Gemini returned an invalid ${fieldName} section.`, 502);
  }
};

export const validateStudyMaterial = (value) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new AppError('Gemini returned an invalid response format.', 502);
  }

  if (!isString(value.title) || !isString(value.summary)) {
    throw new AppError('Gemini returned an incomplete study guide.', 502);
  }

  if (!Array.isArray(value.keyPoints) || value.keyPoints.length < 6 || value.keyPoints.length > 8) {
    throw new AppError('Gemini returned the wrong number of key points.', 502);
  }

  validateStringArray(value.keyPoints, 'key points', 6);

  if (
    !Array.isArray(value.importantTerms) ||
    value.importantTerms.length < 5 ||
    value.importantTerms.length > 10 ||
    !value.importantTerms.every((item) => isString(item?.term) && isString(item?.definition))
  ) {
    throw new AppError('Gemini returned invalid important terms.', 502);
  }

  if (
    !Array.isArray(value.quiz) ||
    value.quiz.length !== 5 ||
    !value.quiz.every(
      (item) =>
        isString(item?.question) &&
        Array.isArray(item.options) &&
        item.options.length === 4 &&
        item.options.every(isString) &&
        isString(item.correctAnswer) &&
        item.options.includes(item.correctAnswer),
    )
  ) {
    throw new AppError('Gemini returned invalid quiz questions.', 502);
  }

  return {
    title: value.title.trim(),
    summary: value.summary.trim(),
    keyPoints: value.keyPoints.map((point) => point.trim()),
    importantTerms: value.importantTerms.map((term) => ({
      term: term.term.trim(),
      definition: term.definition.trim(),
    })),
    quiz: value.quiz.map((item) => ({
      question: item.question.trim(),
      options: item.options.map((option) => option.trim()),
      correctAnswer: item.correctAnswer.trim(),
    })),
  };
};
