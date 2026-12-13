import { Link } from 'react-router-dom';
import styles from './Logo.module.css';

export function LogoMark({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className={styles.mark}>
      <rect width="32" height="32" rx="6" fill="currentColor" />
      <rect x="7" y="7" width="18" height="18" rx="2" fill="#6AAA64" />
      <path d="M11 12h10M16 12v10" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="square" />
    </svg>
  );
}

export function Logo({ to = '/', compact = false, label = 'Tabulo home' }) {
  return (
    <Link to={to} className={styles.logo} aria-label={label}>
      <LogoMark />
      {!compact && <span className={styles.word}>Tabulo</span>}
    </Link>
  );
}
