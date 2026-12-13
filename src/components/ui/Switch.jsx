import { useId } from 'react';
import styles from './Switch.module.css';

/** Accessible toggle switch (button with role="switch"). */
export function Switch({ checked, onChange, label, description, id: idProp, disabled }) {
  const autoId = useId();
  const id = idProp || autoId;
  return (
    <div className={styles.row}>
      <div className={styles.text}>
        <label htmlFor={id} className={styles.label}>{label}</label>
        {description && <p id={`${id}-desc`} className={styles.description}>{description}</p>}
      </div>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? `${id}-desc` : undefined}
        disabled={disabled}
        className={styles.switch}
        onClick={() => onChange(!checked)}
      >
        <span className={styles.thumb} aria-hidden="true" />
      </button>
    </div>
  );
}
