import { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

/**
 * Button — variants: primary | secondary | ghost | danger | ink
 * sizes: sm | md | lg. Pass `to` for a router link or `href` for an anchor.
 */
export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', loading = false, disabled = false, block = false,
    iconLeft, iconRight, iconOnly = false, to, href, className = '', children, type = 'button', ...rest },
  ref,
) {
  const cls = [
    styles.button, styles[variant], styles[size],
    block && styles.block, iconOnly && styles.iconOnly, loading && styles.loading, className,
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {loading && <span className={styles.spinner} aria-hidden="true" />}
      {iconLeft && <span className={styles.icon} aria-hidden="true">{iconLeft}</span>}
      {children != null && <span className={iconOnly ? 'sr-only' : styles.label}>{children}</span>}
      {iconRight && <span className={styles.icon} aria-hidden="true">{iconRight}</span>}
    </>
  );

  if (to) return <Link ref={ref} to={to} className={cls} {...rest}>{content}</Link>;
  if (href) return <a ref={ref} href={href} className={cls} {...rest}>{content}</a>;

  return (
    <button
      ref={ref}
      type={type}
      className={cls}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
});
