import { slugify } from './formatters.js';

export const buildFullResultText = (result) => {
  const keyPoints = result.keyPoints.map((point) => `- ${point}`).join('\n');
  const terms = result.importantTerms.map((item) => `- ${item.term}: ${item.definition}`).join('\n');
  const quiz = result.quiz
    .map(
      (item, index) =>
        `${index + 1}. ${item.question}\n${item.options.map((option) => `   - ${option}`).join('\n')}\n   Answer: ${
          item.correctAnswer
        }`,
    )
    .join('\n\n');

  return `${result.title}\n\nSummary\n${result.summary}\n\nKey Points\n${keyPoints}\n\nImportant Terms\n${terms}\n\nQuiz\n${quiz}\n`;
};

const downloadBlob = ({ content, filename, type }) => {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};

export const exportResultAsTxt = (result) => {
  downloadBlob({
    content: buildFullResultText(result),
    filename: `${slugify(result.title)}.txt`,
    type: 'text/plain;charset=utf-8',
  });
};

export const exportResultAsPdf = async (result) => {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 48;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  const ensureSpace = (height = 18) => {
    if (y + height > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const addText = (text, size = 11, style = 'normal', spacing = 16) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, maxWidth);
    lines.forEach((line) => {
      ensureSpace(spacing);
      doc.text(line, margin, y);
      y += spacing;
    });
    y += 6;
  };

  addText(result.title, 22, 'bold', 26);
  addText('Summary', 15, 'bold', 20);
  addText(result.summary);

  addText('Key Points', 15, 'bold', 20);
  result.keyPoints.forEach((point) => addText(`- ${point}`));

  addText('Important Terms', 15, 'bold', 20);
  result.importantTerms.forEach((item) => addText(`${item.term}: ${item.definition}`));

  addText('Quiz', 15, 'bold', 20);
  result.quiz.forEach((item, index) => {
    addText(`${index + 1}. ${item.question}`, 11, 'bold');
    item.options.forEach((option) => addText(`- ${option}`));
    addText(`Answer: ${item.correctAnswer}`, 11, 'bold');
  });

  doc.save(`${slugify(result.title)}.pdf`);
};
