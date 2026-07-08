import { FiActivity } from 'react-icons/fi';
import styles from './LoadingProgress.module.css';

function LoadingProgress({ message }) {
  return (
    <div className={styles.progress} role="status" aria-live="polite">
      <FiActivity aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}

export default LoadingProgress;
