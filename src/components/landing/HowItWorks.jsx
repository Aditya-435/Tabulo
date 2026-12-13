import { steps } from '../../data/landing';
import { SectionHeader } from './SectionHeader';
import styles from './HowItWorks.module.css';

export function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section} aria-labelledby="how-title">
      <div className="container">
        <SectionHeader
          id="how-title"
          number="02"
          eyebrow="How it works"
          title={<>From first invoice to paid, <em>in four steps.</em></>}
          lede="Most studios send their first invoice within three minutes of signing up."
        />
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.title} className={styles.step}>
              <span className={styles.num} aria-hidden="true">{i + 1}</span>
              <div>
                <p className={styles.label}>Step {i + 1} of {steps.length}</p>
                <h3 className={styles.title}>{s.title}</h3>
                <p className={styles.body}>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
