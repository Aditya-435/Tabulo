import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';
import styles from './Toast.module.css';

const ICONS = { success: CheckCircle2, error: AlertTriangle, info: Info };

export function ToastViewport({ toasts, onDismiss }) {
  return (
    <div className={styles.viewport} aria-live="polite" aria-relevant="additions" role="region" aria-label="Notifications">
      {toasts.map((t) => {
        const Icon = ICONS[t.variant] || Info;
        return (
          <div key={t.id} className={[styles.toast, styles[t.variant]].join(' ')} role={t.variant === 'error' ? 'alert' : 'status'}>
            <Icon className={styles.icon} aria-hidden="true" />
            <div className={styles.text}>
              <p className={styles.title}>{t.title}</p>
              {t.description && <p className={styles.description}>{t.description}</p>}
            </div>
            <button type="button" className={styles.close} onClick={() => onDismiss(t.id)} aria-label="Dismiss notification">
              <X aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
