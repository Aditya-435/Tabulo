import styles from './PageHeader.module.css';

export function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className={styles.header}>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </header>
  );
}
