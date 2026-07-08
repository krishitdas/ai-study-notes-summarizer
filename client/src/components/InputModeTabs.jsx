import { FiEdit3, FiUpload } from 'react-icons/fi';
import styles from './InputModeTabs.module.css';

const modes = [
  { value: 'text', label: 'Text', icon: FiEdit3 },
  { value: 'pdf', label: 'PDF', icon: FiUpload },
];

function InputModeTabs({ value, onChange, disabled }) {
  return (
    <div className={styles.tabs} role="tablist" aria-label="Input source">
      {modes.map((mode) => {
        const Icon = mode.icon;
        const selected = value === mode.value;

        return (
          <button
            key={mode.value}
            type="button"
            role="tab"
            aria-selected={selected}
            className={selected ? styles.active : styles.tab}
            onClick={() => onChange(mode.value)}
            disabled={disabled}
          >
            <Icon aria-hidden="true" />
            {mode.label}
          </button>
        );
      })}
    </div>
  );
}

export default InputModeTabs;
