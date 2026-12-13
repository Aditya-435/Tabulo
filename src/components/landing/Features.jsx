import { FileText, BellRing, CreditCard, LineChart, Repeat, Users } from 'lucide-react';
import { features } from '../../data/landing';
import { SectionHeader } from './SectionHeader';
import styles from './Features.module.css';

const ICONS = { FileText, BellRing, CreditCard, LineChart, Repeat, Users };

export function Features() {
  return (
    <section id="features" className={styles.section} aria-labelledby="features-title">
      <div className="container">
        <SectionHeader
          id="features-title"
          number="01"
          eyebrow="Features"
          title={<>Everything between <em>“sent”</em> and “paid.”</>}
          lede="Six tools that replace the spreadsheet, the reminder emails and the end-of-month panic."
        />
        <ul className={styles.grid}>
          {features.map((f, i) => {
            const Icon = ICONS[f.icon];
            return (
              <li key={f.title} className={styles.cell}>
                <div className={styles.top}>
                  <span className={styles.icon}><Icon aria-hidden="true" /></span>
                  <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className={styles.title}>{f.title}</h3>
                <p className={styles.body}>{f.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
