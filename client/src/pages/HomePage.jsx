import { useMemo, useState } from 'react';
import { FiBookOpen, FiFileText, FiRefreshCcw, FiSend } from 'react-icons/fi';
import InputModeTabs from '../components/InputModeTabs.jsx';
import TextAreaInput from '../components/TextAreaInput.jsx';
import PdfUpload from '../components/PdfUpload.jsx';
import DifficultySelector from '../components/DifficultySelector.jsx';
import LoadingProgress from '../components/LoadingProgress.jsx';
import styles from './HomePage.module.css';
import {
  MAX_PDF_SIZE_BYTES,
  MAX_TEXT_CHARACTERS,
  MIN_TEXT_CHARACTERS,
  countWords,
  validatePdf,
} from '../utils/validators.js';

const initialDifficulty = 'medium';

function HomePage({ onSubmit, isLoading, progressMessage, error, onClearError }) {
  const [mode, setMode] = useState('text');
  const [text, setText] = useState('');
  const [file, setFile] = useState(null);
  const [difficulty, setDifficulty] = useState(initialDifficulty);
  const [localError, setLocalError] = useState('');

  const characterCount = text.length;
  const wordCount = useMemo(() => countWords(text), [text]);

  const resetForm = () => {
    setText('');
    setFile(null);
    setDifficulty(initialDifficulty);
    setLocalError('');
    onClearError();
  };

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setLocalError('');
    onClearError();
  };

  const handleFileSelect = (nextFile) => {
    const validation = validatePdf(nextFile);
    if (!validation.isValid) {
      setFile(null);
      setLocalError(validation.message);
      return;
    }

    setFile(nextFile);
    setLocalError('');
  };

  const validateSubmission = () => {
    if (mode === 'pdf') {
      const validation = validatePdf(file);
      return validation.isValid ? '' : validation.message;
    }

    if (!text.trim()) {
      return 'Paste study notes before generating a study guide.';
    }

    if (characterCount < MIN_TEXT_CHARACTERS) {
      return `Add at least ${MIN_TEXT_CHARACTERS} characters of notes.`;
    }

    if (characterCount > MAX_TEXT_CHARACTERS) {
      return `Keep notes under ${MAX_TEXT_CHARACTERS.toLocaleString()} characters.`;
    }

    if (wordCount < 20) {
      return 'Add at least 20 words so the AI has enough context.';
    }

    return '';
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationMessage = validateSubmission();

    if (validationMessage) {
      setLocalError(validationMessage);
      return;
    }

    setLocalError('');
    await onSubmit({
      mode,
      text,
      file,
      difficulty,
    });
  };

  const displayedError = localError || error;

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="page-title">
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            <FiBookOpen aria-hidden="true" />
            AI study companion
          </div>
          <h1 id="page-title">AI Study Notes Summarizer</h1>
          <p>
            Turn pasted notes or PDF handouts into a focused study guide with a concise summary,
            key points, important terms, and a practice quiz.
          </p>
        </div>
      </section>

      <section className={styles.workspace} aria-label="Create study material">
        <form className={styles.formPanel} onSubmit={handleSubmit}>
          <div className={styles.panelHeader}>
            <div>
              <span className={styles.kicker}>Source</span>
              <h2>Choose your notes</h2>
            </div>
            <InputModeTabs value={mode} onChange={handleModeChange} disabled={isLoading} />
          </div>

          {mode === 'text' ? (
            <TextAreaInput
              value={text}
              onChange={setText}
              characterCount={characterCount}
              wordCount={wordCount}
              disabled={isLoading}
            />
          ) : (
            <PdfUpload
              file={file}
              maxSizeBytes={MAX_PDF_SIZE_BYTES}
              onSelect={handleFileSelect}
              onRemove={() => setFile(null)}
              disabled={isLoading}
            />
          )}

          <DifficultySelector value={difficulty} onChange={setDifficulty} disabled={isLoading} />

          {displayedError ? (
            <p className={styles.error} role="alert">
              {displayedError}
            </p>
          ) : null}

          {isLoading ? <LoadingProgress message={progressMessage} /> : null}

          <div className={styles.actions}>
            <button type="submit" className={styles.primaryButton} disabled={isLoading}>
              <FiSend aria-hidden="true" />
              Generate Study Guide
            </button>
            <button type="button" className={styles.secondaryButton} onClick={resetForm} disabled={isLoading}>
              <FiRefreshCcw aria-hidden="true" />
              Clear
            </button>
          </div>
        </form>

        <aside className={styles.previewPanel} aria-label="Output preview">
          <FiFileText aria-hidden="true" className={styles.previewIcon} />
          <h2>What you will get</h2>
          <ul>
            <li>3-5 sentence summary</li>
            <li>6-8 high-signal key points</li>
            <li>5-10 terms with definitions</li>
            <li>5 multiple-choice quiz questions</li>
          </ul>
        </aside>
      </section>
    </main>
  );
}

export default HomePage;
