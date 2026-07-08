import { FiBarChart2 } from 'react-icons/fi';
import styles from './DifficultySelector.module.css';

const difficulties = [
  { value: 'easy', label: 'Easy' },
  { value: 'medium', label: 'Medium' },
  { value: 'hard', label: 'Hard' },
];

function DifficultySelector({ value, onChange, disabled }) {
  return (
    <fieldset className={styles.fieldset}>
      <legend>
        <FiBarChart2 aria-hidden="true" />
        Difficulty
      </legend>
      <div className={styles.options}>
        {difficulties.map((difficulty) => (
          <label key={difficulty.value} className={value === difficulty.value ? styles.selected : styles.option}>
            <input
              type="radio"
              name="difficulty"
              value={difficulty.value}
              checked={value === difficulty.value}
              onChange={(event) => onChange(event.target.value)}
              disabled={disabled}
            />
            {difficulty.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default DifficultySelector;
