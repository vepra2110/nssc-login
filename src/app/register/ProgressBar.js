// ProgressBar.js
import styles from './ProgressBar.module.css';

export default function ProgressBar({ step }) {
  const totalSteps = 4;
  const progress = ((step - 1) / (totalSteps - 1)) * 100;

  const stepLabels = ['1', '2', '3', '4'];

  return (
    <div className={styles.progressBarContainer}>
        <svg viewBox="0 0 120 20" className={styles.progressBar}>
        {/* Background line */}
        <rect x="6" y="6" width="100" height="1" rx="1" fill="#444" />
        {/* Progress line */}
        <rect x="6" y="6" width={progress} height="1" rx="1" fill="#00d8ff" />

        {stepLabels.map((label, i) => {
            const cx = (i / (totalSteps - 1)) * 100;
            return (
            <g key={i}>
                {/* Circle */}
                <circle
                cx={cx + 6}
                cy="6.5"
                r="2"
                fill={i + 1 <= step ? '#00d8ff' : '#888'}
                />
                {/* Label text */}
                <text
                x={cx + 6}
                y="17"
                textAnchor="middle"
                fontSize="3"
                fill="#ccc"
                fontFamily="sans-serif"
                >
                {label}
                </text>
            </g>
            );
        })}
        </svg>
    </div>
  );
}
