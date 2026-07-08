import styles from './TextAreaInput.module.css';
import { MAX_TEXT_CHARACTERS, MIN_TEXT_CHARACTERS } from '../utils/validators.js';

function TextAreaInput({ value, onChange, characterCount, wordCount, disabled }) {
  const isOverLimit = characterCount > MAX_TEXT_CHARACTERS;

  return (
    <div className={styles.wrapper}>
      <label htmlFor="study-notes">Study notes</label>
      <textarea
        id="study-notes"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        minLength={MIN_TEXT_CHARACTERS}
        maxLength={MAX_TEXT_CHARACTERS + 500}
        placeholder="Paste lecture notes, textbook excerpts, or revision material here..."
        disabled={disabled}
      />
      <div className={styles.counterRow}>
        <span>{wordCount.toLocaleString()} words</span>
        <span className={isOverLimit ? styles.overLimit : undefined}>
          {characterCount.toLocaleString()} / {MAX_TEXT_CHARACTERS.toLocaleString()} characters
        </span>
      </div>
    </div>
  );
}

export default TextAreaInput;
