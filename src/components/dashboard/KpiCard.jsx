import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { formatCurrency } from '../../lib/format';
import { Skeleton } from '../ui/Skeleton';
import styles from './KpiCard.module.css';

const fmt = (v, f) => (f === 'currency' ? formatCurrency(v) : f === 'days' ? `${v} d` : v.toLocaleString('en-US'));

/** KPI tile: label, hero number, trend vs. last period. Trend colour reflects good/bad, not up/down. */
export function KpiCard({ label, value, format, delta, period, goodWhenUp, index }) {
  const up = delta >= 0;
  const good = up === goodWhenUp;
  const Arrow = up ? ArrowUpRight : ArrowDownRight;
  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <h2 className={styles.label}>{label}</h2>
        <span className={styles.index} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <p className={styles.value}>{fmt(value, format)}</p>
      <p className={styles.trend}>
        <span className={[styles.delta, good ? styles.good : styles.bad].join(' ')}>
          <Arrow aria-hidden="true" />
          <span className="sr-only">{up ? 'Up' : 'Down'}</span>
          {Math.abs(delta)}%
        </span>
        <span className={styles.period}>{period}</span>
      </p>
    </article>
  );
}

export function KpiCardSkeleton() {
  return (
    <div className={styles.card}>
      <Skeleton width="45%" height={14} />
      <Skeleton width="70%" height={40} style={{ margin: '16px 0 12px' }} />
      <Skeleton width="40%" height={14} />
    </div>
  );
}
