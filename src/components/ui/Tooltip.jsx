import { cloneElement, useId, useState } from 'react';
import styles from './Tooltip.module.css';

/** Shows on hover and keyboard focus; dismissible with Escape (WCAG 1.4.13). */
export function Tooltip({ content, side = 'top', children, disabled = false }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  if (disabled) return children;
  return (
    <span
      className={styles.wrap}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      {cloneElement(children, { 'aria-describedby': id })}
      <span id={id} role="tooltip" className={[styles.tip, styles[side], open && styles.open].filter(Boolean).join(' ')}>
        {content}
      </span>
    </span>
  );
}
