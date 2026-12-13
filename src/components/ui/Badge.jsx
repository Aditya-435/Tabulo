import styles from './Badge.module.css';

const STATUS_LABELS = { paid: 'Paid', pending: 'Pending', overdue: 'Overdue', draft: 'Draft' };
const STATUS_TONE = { paid: 'success', pending: 'warning', overdue: 'danger', draft: 'neutral' };

/** Generic badge. `tone`: success | warning | danger | info | neutral | accent */
export function Badge({ tone = 'neutral', dot = false, children, className = '' }) {
  return (
    <span className={[styles.badge, styles[tone], className].filter(Boolean).join(' ')}>
      {dot && <span className={styles.dot} aria-hidden="true" />}
      {children}
    </span>
  );
}

/** Invoice status badge — one source of truth for status colours. Shape + label, never colour alone. */
export function StatusBadge({ status }) {
  return (
    <Badge tone={STATUS_TONE[status] || 'neutral'} dot>
      {STATUS_LABELS[status] || status}
    </Badge>
  );
}
