import styles from './Skeleton.module.css';

export function Skeleton({ width = '100%', height = 16, radius, className = '', style }) {
  return (
    <span
      className={[styles.skeleton, className].join(' ')}
      style={{ width, height, borderRadius: radius, ...style }}
      aria-hidden="true"
    />
  );
}

/** Wraps skeleton content with a live-region label for assistive tech. */
export function SkeletonGroup({ label = 'Loading', children, className = '' }) {
  return (
    <div className={className} role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">{label}…</span>
      {children}
    </div>
  );
}
