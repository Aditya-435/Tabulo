import { CheckCircle2, Send, BellRing, Eye, AlertTriangle } from 'lucide-react';
import { formatCurrency, timeAgo } from '../../lib/format';
import styles from './ActivityList.module.css';

const META = {
  paid: { icon: CheckCircle2, tone: 'success' },
  sent: { icon: Send, tone: 'neutral' },
  reminder: { icon: BellRing, tone: 'warning' },
  viewed: { icon: Eye, tone: 'info' },
  overdue: { icon: AlertTriangle, tone: 'danger' },
};

export function ActivityList({ items }) {
  return (
    <ol className={styles.list}>
      {items.map((a) => {
        const { icon: Icon, tone } = META[a.type] || META.sent;
        return (
          <li key={a.id} className={styles.item}>
            <span className={`${styles.icon} ${styles[tone]}`}><Icon aria-hidden="true" /></span>
            <div className={styles.text}>
              <p className={styles.title}>{a.text}</p>
              <p className={styles.meta}><span className="mono">{a.ref}</span> · <time dateTime={a.at}>{timeAgo(a.at)}</time></p>
            </div>
            <span className={styles.amount}>{formatCurrency(a.amount)}</span>
          </li>
        );
      })}
    </ol>
  );
}
