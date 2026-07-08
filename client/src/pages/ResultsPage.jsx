import { FiArrowLeft, FiDownload, FiFileText } from 'react-icons/fi';
import { motion } from 'framer-motion';
import ResultSection from '../components/ResultSection.jsx';
import QuizCard from '../components/QuizCard.jsx';
import styles from './ResultsPage.module.css';
import { buildFullResultText, exportResultAsPdf, exportResultAsTxt } from '../utils/exporters.js';

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

function ResultsPage({ result, onBack, onToast }) {
  const handleCopyAll = async () => {
    await navigator.clipboard.writeText(buildFullResultText(result));
    onToast('Study guide copied.');
  };

  const handleTxtExport = () => {
    exportResultAsTxt(result);
    onToast('TXT export downloaded.');
  };

  const handlePdfExport = async () => {
    await exportResultAsPdf(result);
    onToast('PDF export downloaded.');
  };

  return (
    <main className={styles.page}>
      <motion.header 
        className={styles.header}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <button type="button" className={styles.backButton} onClick={onBack}>
          <FiArrowLeft aria-hidden="true" />
          New Summary
        </button>
        <div>
          <p className={styles.kicker}>Study guide</p>
          <h1>{result.title}</h1>
        </div>
        <div className={styles.exportActions} aria-label="Export actions">
          <button type="button" onClick={handleCopyAll}>
            <FiFileText aria-hidden="true" />
            Copy All
          </button>
          <button type="button" onClick={handleTxtExport}>
            <FiDownload aria-hidden="true" />
            TXT
          </button>
          <button type="button" onClick={handlePdfExport}>
            <FiDownload aria-hidden="true" />
            PDF
          </button>
        </div>
      </motion.header>

      <motion.div 
        className={styles.grid}
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={itemVariants}>
          <ResultSection title="Summary" onToast={onToast} copyText={result.summary}>
            <p className={styles.summary}>{result.summary}</p>
          </ResultSection>
        </motion.div>

        <motion.div variants={itemVariants}>
          <ResultSection title="Key Points" onToast={onToast} copyText={result.keyPoints.join('\n')}>
            <ul className={styles.list}>
              {result.keyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </ResultSection>
        </motion.div>

        <motion.div variants={itemVariants}>
          <ResultSection
            title="Important Terms"
            onToast={onToast}
            copyText={result.importantTerms.map((item) => `${item.term}: ${item.definition}`).join('\n')}
          >
            <div className={styles.terms}>
              {result.importantTerms.map((item) => (
                <article key={item.term} className={styles.term}>
                  <h3>{item.term}</h3>
                  <p>{item.definition}</p>
                </article>
              ))}
            </div>
          </ResultSection>
        </motion.div>

        <motion.div variants={itemVariants} className={styles.wideGridItem}>
          <ResultSection
            title="Quiz"
            onToast={onToast}
            copyText={result.quiz
              .map(
                (item, index) =>
                  `${index + 1}. ${item.question}\n${item.options
                    .map((option) => `- ${option}`)
                    .join('\n')}\nAnswer: ${item.correctAnswer}`,
              )
              .join('\n\n')}
            wide
          >
            <div className={styles.quizGrid}>
              {result.quiz.map((item, index) => (
                <QuizCard key={item.question} question={item} index={index} />
              ))}
            </div>
          </ResultSection>
        </motion.div>
      </motion.div>
    </main>
  );
}

export default ResultsPage;
