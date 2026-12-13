import styles from './SectionHeader.module.css';

/** Editorial section header: numbered eyebrow + serif headline + lede. */
export function SectionHeader({ number, eyebrow, title, lede, id, align = 'split' }) {
  return (
    <header className={[styles.header, styles[align]].join(' ')}>
      <p className={styles.eyebrow}>
        <span className={styles.num}>{number}</span>
        <span className={styles.rule} aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className={styles.title}>{title}</h2>
      {lede && <p className={styles.lede}>{lede}</p>}
    </header>
  );
}
