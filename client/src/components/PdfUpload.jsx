import { FiFile, FiTrash2, FiUploadCloud } from 'react-icons/fi';
import styles from './PdfUpload.module.css';
import { formatBytes } from '../utils/formatters.js';

function PdfUpload({ file, maxSizeBytes, onSelect, onRemove, disabled }) {
  const handleChange = (event) => {
    const selectedFile = event.target.files?.[0] || null;
    onSelect(selectedFile);
    event.target.value = '';
  };

  return (
    <div className={styles.wrapper}>
      <label htmlFor="pdf-upload">PDF notes</label>
      <input
        id="pdf-upload"
        type="file"
        accept="application/pdf,.pdf"
        onChange={handleChange}
        disabled={disabled}
        className={styles.input}
      />
      <label className={styles.dropZone} htmlFor="pdf-upload">
        <FiUploadCloud aria-hidden="true" />
        <span>Upload a text-based PDF</span>
        <small>PDF only, up to {formatBytes(maxSizeBytes)}</small>
      </label>

      {file ? (
        <div className={styles.fileMeta}>
          <FiFile aria-hidden="true" />
          <div>
            <strong>{file.name}</strong>
            <span>{formatBytes(file.size)}</span>
          </div>
          <button type="button" onClick={onRemove} disabled={disabled} aria-label="Remove uploaded PDF">
            <FiTrash2 aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

export default PdfUpload;
