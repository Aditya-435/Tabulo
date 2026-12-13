import { RotateCcw, WifiOff } from 'lucide-react';
import { Button } from './Button';
import styles from './StateViews.module.css';

/** Empty state: editorial tile mark + message + action. */
export function EmptyState({ title, description, action, mark = '0', compact = false }) {
  return (
    <div className={[styles.state, compact && styles.compact].filter(Boolean).join(' ')}>
      <div className={styles.tiles} aria-hidden="true">
        {String(mark).split('').map((c, i) => <span key={i} className={styles.tile}>{c}</span>)}
      </div>
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {action && <div className={styles.actions}>{action}</div>}
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', description, onRetry, compact = false }) {
  return (
    <div className={[styles.state, styles.error, compact && styles.compact].filter(Boolean).join(' ')} role="alert">
      <div className={styles.errIcon} aria-hidden="true"><WifiOff /></div>
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.description}>{description}</p>}
      {onRetry && (
        <div className={styles.actions}>
          <Button variant="secondary" iconLeft={<RotateCcw />} onClick={onRetry}>Try again</Button>
        </div>
      )}
    </div>
  );
}
