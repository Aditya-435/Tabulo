import { passwordStrength } from '../../lib/validation';
import styles from './Auth.module.css';

const TONES = ['empty', 'weak', 'fair', 'good', 'strong'];

export function StrengthMeter({ password }) {
  const { score, label, missing } = passwordStrength(password);
  return (
    <div className={styles.meter}>
      <div className={styles.bars} role="meter" aria-label="Password strength" aria-valuemin={0} aria-valuemax={4} aria-valuenow={score} aria-valuetext={label}>
        {[1, 2, 3, 4].map((i) => (
          <span key={i} className={[styles.bar, i <= score && styles[TONES[score]]].filter(Boolean).join(' ')} />
        ))}
      </div>
      <p className={styles.meterText} aria-live="polite">
        <strong>{password ? label : 'Password strength'}</strong>
        {password && missing.length > 0 && <span> · add {missing.join(', ')}</span>}
      </p>
    </div>
  );
}
