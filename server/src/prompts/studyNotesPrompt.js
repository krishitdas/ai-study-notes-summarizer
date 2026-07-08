const difficultyGuidance = {
  easy: 'Use plain language, simple explanations, and beginner-friendly quiz wording.',
  medium: 'Use balanced study language suitable for most college or exam preparation contexts.',
  hard: 'Use rigorous academic phrasing, deeper conceptual distinctions, and more challenging quiz questions.',
};

export const buildStudyNotesPrompt = ({ text, difficulty }) => {
  const guidance = difficultyGuidance[difficulty] || difficultyGuidance.medium;

  return `
You are an expert study assistant. Convert the notes into structured study material.

Difficulty: ${difficulty}
Difficulty guidance: ${guidance}

Return only valid JSON.
Do not return markdown.
Do not include explanations outside JSON.
Do not wrap the JSON in code fences.
Do not add extra text before or after the JSON.

The JSON must use exactly this shape:
{
  "title": "string",
  "summary": "string",
  "keyPoints": ["string"],
  "importantTerms": [
    {
      "term": "string",
      "definition": "string"
    }
  ],
  "quiz": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": "string"
    }
  ]
}

Generation rules:
- Create a clear title.
- Write a 3-5 sentence summary.
- Generate 6-8 key points.
- Generate 5-10 important terms, each with a brief definition.
- Generate exactly 5 multiple-choice quiz questions.
- Each quiz question must have exactly 4 options.
- The correctAnswer value must exactly match one of the options.
- Keep all output grounded in the notes.

Study notes:
${text}
`;
};
