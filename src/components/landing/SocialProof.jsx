import { logos, stats } from '../../data/landing';
import styles from './SocialProof.module.css';

export function SocialProof() {
  return (
    <section className={styles.section} aria-labelledby="proof-title">
      <div className="container">
        <h2 id="proof-title" className={styles.caption}>Trusted by 14,800 studios, agencies &amp; independents</h2>
        <ul className={styles.logos}>
          {logos.map((l) => (
            <li key={l.name} className={`${styles.logo} ${styles[l.style]}`}>{l.name}</li>
          ))}
        </ul>
        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label} className={styles.stat}>
              <dt className={styles.label}>{s.label}</dt>
              <dd className={styles.value}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
