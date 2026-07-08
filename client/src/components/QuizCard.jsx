import { useState } from 'react';
import { FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './QuizCard.module.css';

function QuizCard({ question, index }) {
  const [selectedOption, setSelectedOption] = useState(null);

  return (
    <article className={styles.card}>
      <h3>
        <span>{index + 1}</span>
        {question.question}
      </h3>
      <div className={styles.optionsList}>
        {question.options.map((option) => {
          const isSelected = selectedOption === option;
          const isCorrect = option === question.correctAnswer;
          const showAsCorrect = selectedOption && isCorrect;
          const showAsIncorrect = isSelected && !isCorrect;

          let optionStyle = styles.option;
          if (showAsCorrect) optionStyle += ` ${styles.correct}`;
          else if (showAsIncorrect) optionStyle += ` ${styles.incorrect}`;
          else if (selectedOption) optionStyle += ` ${styles.disabled}`;

          return (
            <button
              key={option}
              className={optionStyle}
              onClick={() => !selectedOption && setSelectedOption(option)}
              disabled={!!selectedOption}
            >
              <span className={styles.optionText}>{option}</span>
              <AnimatePresence>
                {showAsCorrect && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    <FiCheckCircle className={styles.iconCorrect} aria-label="Correct answer" />
                  </motion.span>
                )}
                {showAsIncorrect && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                    <FiXCircle className={styles.iconIncorrect} aria-label="Incorrect answer" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>
    </article>
  );
}

export default QuizCard;
