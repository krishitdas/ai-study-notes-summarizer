export const MIN_TEXT_CHARACTERS = 80;
export const MAX_TEXT_CHARACTERS = 120_000;
export const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024;

export const countWords = (value = '') => {
  const words = value.trim().match(/\b[\w'-]+\b/g);
  return words ? words.length : 0;
};

export const validatePdf = (file) => {
  if (!file) {
    return { isValid: false, message: 'Upload a PDF before generating a study guide.' };
  }

  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
  if (!isPdf) {
    return { isValid: false, message: 'Only PDF files are supported.' };
  }

  if (file.size > MAX_PDF_SIZE_BYTES) {
    return { isValid: false, message: 'PDF uploads must be 10MB or smaller.' };
  }

  return { isValid: true, message: '' };
};
