import { AppError } from './AppError.js';

const isString = (value) => typeof value === 'string' && value.trim().length > 0;

const normalizeText = (text) => {
  if (typeof text !== 'string') return '';
  return text.replace(/\s+/g, ' ').trim();
};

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

  if (!Array.isArray(value.quiz)) {
    throw new AppError('Gemini returned invalid quiz questions.', 502);
  }

  // Repair: Trim to first 5 if more than 5
  if (value.quiz.length > 5) {
    value.quiz = value.quiz.slice(0, 5);
  }

  if (value.quiz.length !== 5) {
    throw new AppError(`Gemini returned ${value.quiz.length} quiz questions instead of exactly 5.`, 502);
  }

  // Fault tolerant quiz validation and repair
  const repairedQuiz = [];
  
  value.quiz.forEach((item, index) => {
    const qNum = index + 1;
    
    if (!isString(item?.question)) {
      throw new AppError(`Question ${qNum} has an invalid or missing question text.`, 502);
    }
    
    if (!Array.isArray(item.options)) {
      throw new AppError(`Question ${qNum} is missing options.`, 502);
    }

    if (item.options.length !== 4) {
      throw new AppError(`Question ${qNum} contains ${item.options.length} options instead of exactly 4.`, 502);
    }

    if (!item.options.every(isString)) {
      throw new AppError(`Question ${qNum} has invalid empty or non-string options.`, 502);
    }

    if (!isString(item.correctAnswer)) {
      throw new AppError(`Question ${qNum} has no correctAnswer.`, 502);
    }

    const normalizedOptions = item.options.map(normalizeText);
    let correctAnswer = normalizeText(item.correctAnswer);

    // Repair "Option A", "Option B" etc. to actual text
    const optionMatch = correctAnswer.match(/^option\s+([a-d])/i);
    if (optionMatch) {
      const letter = optionMatch[1].toUpperCase();
      const optionIndex = letter.charCodeAt(0) - 65; // A=0, B=1, C=2, D=3
      if (optionIndex >= 0 && optionIndex < normalizedOptions.length) {
        correctAnswer = normalizedOptions[optionIndex];
      }
    }

    // Attempt to match correct answer
    if (!normalizedOptions.includes(correctAnswer)) {
      // Sometimes it returns just the letter "A" or "1"
      if (/^[a-d]$/i.test(correctAnswer)) {
        const optionIndex = correctAnswer.toUpperCase().charCodeAt(0) - 65;
        correctAnswer = normalizedOptions[optionIndex];
      } else if (/^[1-4]$/.test(correctAnswer)) {
        const optionIndex = parseInt(correctAnswer, 10) - 1;
        correctAnswer = normalizedOptions[optionIndex];
      } else {
        // Find if the correct answer is a substring of an option or vice versa (fuzzy match)
        const matchedOption = normalizedOptions.find(opt => 
          opt.toLowerCase().includes(correctAnswer.toLowerCase()) || 
          correctAnswer.toLowerCase().includes(opt.toLowerCase())
        );
        
        if (matchedOption) {
          correctAnswer = matchedOption;
        } else {
          throw new AppError(`Question ${qNum} correctAnswer is not present inside options.`, 502);
        }
      }
    }

    // Clean up question numbering (e.g., "1. What is...")
    let questionText = normalizeText(item.question);
    questionText = questionText.replace(/^(?:Q\d+[:.]?|\d+[\.)])\s*/i, '');

    repairedQuiz.push({
      question: questionText,
      options: normalizedOptions,
      correctAnswer: correctAnswer,
    });
  });

  return {
    title: normalizeText(value.title),
    summary: normalizeText(value.summary),
    keyPoints: value.keyPoints.map(normalizeText),
    importantTerms: value.importantTerms.map((term) => ({
      term: normalizeText(term.term),
      definition: normalizeText(term.definition),
    })),
    quiz: repairedQuiz,
  };
};
