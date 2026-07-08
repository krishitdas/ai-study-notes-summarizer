import { motion } from 'framer-motion';
import styles from './BackgroundPaths.module.css';

function FloatingPaths({ position }) {
  const paths = Array.from({ length: 36 }, (_, i) => {
    const isOdd = i % 2 === 0;
    const width = 0.5 + (i % 4) * 0.375; // 0.5px to ~1.6px
    const baseOpacity = 0.05 + (i % 6) * 0.034; // 0.05 to ~0.22
    
    // Deterministic duration between 18 and 28 seconds
    const duration = 18 + (i % 11);
    
    // Staggered start delay
    const delay = (i % 10) * -1.5; // Negative delay to start immediately at different points

    // Generate flowing paths sweeping across horizontally
    const startY = 5 + (i * 2.5); // Spread from top to bottom
    const endY = startY + (isOdd ? -10 : 10);
    const cp1y = startY + (isOdd ? -25 : 25) + (i % 5);
    const cp2y = endY + (isOdd ? 25 : -25) - (i % 5);
    
    const d = `M-10,${startY} C30,${cp1y} 70,${cp2y} 110,${endY}`;

    return (
      <motion.path
        key={i}
        d={d}
        fill="transparent"
        stroke="#ffffff"
        strokeWidth={width}
        initial={{ pathLength: 0.1, pathOffset: 0, opacity: 0 }}
        animate={{
          pathLength: [0.1, 0.6, 0.1],
          pathOffset: [0, 0.5, 1],
          opacity: [0, baseOpacity, baseOpacity, 0]
        }}
        transition={{
          duration,
          delay,
          repeat: Infinity,
          ease: "linear",
          times: [0, 0.3, 0.7, 1]
        }}
      />
    );
  });

  return (
    <div className={`${styles.pathsContainer} ${position === -1 ? styles.mirrored : ''}`}>
      <svg
        className={styles.svg}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {paths}
      </svg>
    </div>
  );
}

export default function BackgroundPaths() {
  return (
    <div className={styles.background} aria-hidden="true">
      <FloatingPaths position={1} />
      <FloatingPaths position={-1} />
    </div>
  );
}
