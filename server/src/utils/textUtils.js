export const normalizeWhitespace = (value = '') =>
  String(value)
    .replace(/\u0000/g, '')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

export const wordCount = (value = '') => {
  const words = String(value).trim().match(/\b[\w'-]+\b/g);
  return words ? words.length : 0;
};
