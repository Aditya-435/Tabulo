import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useDismiss } from '../../hooks/useClickOutside';
import styles from './Dropdown.module.css';

/**
 * Disclosure-style dropdown. `trigger` is a render fn receiving button props.
 * Arrow keys move between [data-menu-item] elements inside; Escape closes.
 */
export function Dropdown({ trigger, children, align = 'end', width = 280, label }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const panelRef = useRef(null);
  const id = useId();
  const close = useCallback(() => setOpen(false), []);
  useDismiss(ref, close, open);

  useEffect(() => {
    if (open) panelRef.current?.querySelector('[data-menu-item]')?.focus();
  }, [open]);

  const onKeyDown = (e) => {
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const items = [...panelRef.current.querySelectorAll('[data-menu-item]')];
    if (!items.length) return;
    const i = items.indexOf(document.activeElement);
    e.preventDefault();
    const next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
    items[next]?.focus();
  };

  return (
    <div className={styles.root} ref={ref}>
      {trigger({
        'aria-expanded': open,
        'aria-controls': open ? id : undefined,
        onClick: () => setOpen((o) => !o),
      })}
      {open && (
        <div
          id={id}
          ref={panelRef}
          className={[styles.panel, styles[align]].join(' ')}
          style={{ width }}
          onKeyDown={onKeyDown}
          aria-label={label}
          role="group"
        >
          {typeof children === 'function' ? children({ close }) : children}
        </div>
      )}
    </div>
  );
}

export function MenuItem({ icon, children, onClick, tone, as: Tag = 'button', ...rest }) {
  return (
    <Tag type={Tag === 'button' ? 'button' : undefined} data-menu-item className={[styles.item, tone && styles[tone]].filter(Boolean).join(' ')} onClick={onClick} {...rest}>
      {icon && <span aria-hidden="true" className={styles.itemIcon}>{icon}</span>}
      {children}
    </Tag>
  );
}
