import { FiCheckCircle } from 'react-icons/fi';
import styles from './QuizCard.module.css';

function QuizCard({ question, index }) {
  return (
    <article className={styles.card}>
      <h3>
        <span>{index + 1}</span>
        {question.question}
      </h3>
      <ol type="A">
        {question.options.map((option) => {
          const isCorrect = option === question.correctAnswer;
          return (
            <li key={option} className={isCorrect ? styles.correct : undefined}>
              {option}
              {isCorrect ? <FiCheckCircle aria-label="Correct answer" /> : null}
            </li>
          );
        })}
      </ol>
    </article>
  );
}

export default QuizCard;
