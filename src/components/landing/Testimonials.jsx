import { testimonials } from '../../data/landing';
import { Avatar } from '../ui/Avatar';
import { SectionHeader } from './SectionHeader';
import styles from './Testimonials.module.css';

export function Testimonials() {
  const [lead, ...rest] = testimonials;
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeader id="testimonials-title" number="03" eyebrow="Testimonials" title={<>Fewer Fridays spent <em>chasing.</em></>} />
        <div className={styles.layout}>
          <figure className={styles.lead}>
            <span className={styles.mark} aria-hidden="true">“</span>
            <blockquote className={styles.leadQuote}>{lead.quote}</blockquote>
            <figcaption className={styles.person}>
              <Avatar name={lead.name} size={44} />
              <span><strong>{lead.name}</strong><span>{lead.role}</span></span>
            </figcaption>
          </figure>
          <div className={styles.side}>
            {rest.map((t) => (
              <figure key={t.name} className={styles.card}>
                <blockquote className={styles.quote}>“{t.quote}”</blockquote>
                <figcaption className={styles.person}>
                  <Avatar name={t.name} size={36} />
                  <span><strong>{t.name}</strong><span>{t.role}</span></span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
