import { FiCopy } from 'react-icons/fi';
import styles from './ResultSection.module.css';

function ResultSection({ title, copyText, onToast, children, wide = false }) {
  const headingId = `${title.toLowerCase().replace(/\s+/g, '-')}-heading`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(copyText);
    onToast(`${title} copied.`);
  };

  return (
    <section className={wide ? styles.wideSection : styles.section} aria-labelledby={headingId}>
      <div className={styles.header}>
        <h2 id={headingId}>{title}</h2>
        <button type="button" onClick={handleCopy} aria-label={`Copy ${title}`}>
          <FiCopy aria-hidden="true" />
          Copy
        </button>
      </div>
      {children}
    </section>
  );
}

export default ResultSection;
