import { FiCheckCircle, FiX } from 'react-icons/fi';
import styles from './Toast.module.css';

function Toast({ toast, onClose }) {
  if (!toast) {
    return null;
  }

  return (
    <div className={styles.toast} role="status" aria-live="polite">
      <FiCheckCircle aria-hidden="true" />
      <span>{toast}</span>
      <button type="button" onClick={onClose} aria-label="Dismiss notification">
        <FiX aria-hidden="true" />
      </button>
    </div>
  );
}

export default Toast;
