import { forwardRef, useId } from 'react';
import { AlertCircle } from 'lucide-react';
import styles from './Field.module.css';

/** Shared label / hint / error wrapper so every form control is labelled and announced. */
export function FieldShell({ id, label, hint, error, optional, hideLabel, className = '', size, children }) {
  return (
    <div className={[styles.field, error && styles.invalid, size === 'sm' && styles.sm, className].filter(Boolean).join(' ')}>
      {label && (
        <div className={[styles.labelRow, hideLabel && 'sr-only'].filter(Boolean).join(' ')}>
          <label htmlFor={id} className={styles.label}>{label}</label>
          {optional && <span className={styles.optional}>Optional</span>}
        </div>
      )}
      {children}
      {error ? (
        <p id={`${id}-error`} className={styles.error} role="alert">
          <AlertCircle aria-hidden="true" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className={styles.hint}>{hint}</p>
      ) : null}
    </div>
  );
}

export const Input = forwardRef(function Input(
  { label, hint, error, optional, hideLabel, icon, trailing, id: idProp, className, size, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp || autoId;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <FieldShell {...{ id, label, hint, error, optional, hideLabel, className, size }}>
      <div className={[styles.control, icon && styles.hasIcon, trailing && styles.hasTrailing].filter(Boolean).join(' ')}>
        {icon && <span className={styles.leadingIcon} aria-hidden="true">{icon}</span>}
        <input
          ref={ref}
          id={id}
          className={styles.input}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...rest}
        />
        {trailing && <span className={styles.trailing}>{trailing}</span>}
      </div>
    </FieldShell>
  );
});
