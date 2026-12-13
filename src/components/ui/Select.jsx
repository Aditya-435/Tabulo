import { forwardRef, useId } from 'react';
import { FieldShell } from './Input';
import styles from './Field.module.css';

export const Select = forwardRef(function Select(
  { label, hint, error, hideLabel, options = [], placeholder, id: idProp, className, size, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp || autoId;
  return (
    <FieldShell {...{ id, label, hint, error, hideLabel, className, size }}>
      <div className={styles.control}>
        <select
          ref={ref}
          id={id}
          className={styles.select}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </FieldShell>
  );
});
