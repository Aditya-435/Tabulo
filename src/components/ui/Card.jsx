import styles from './Card.module.css';

export function Card({ as: Tag = 'section', padding = 'md', interactive = false, className = '', children, ...rest }) {
  return (
    <Tag className={[styles.card, styles[padding], interactive && styles.interactive, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </Tag>
  );
}

export function CardHeader({ title, eyebrow, description, action, titleId, as: H = 'h2' }) {
  return (
    <header className={styles.header}>
      <div className={styles.headText}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <H id={titleId} className={styles.title}>{title}</H>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {action && <div className={styles.action}>{action}</div>}
    </header>
  );
}
