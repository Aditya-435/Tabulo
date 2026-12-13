import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '../../data/landing';
import { SectionHeader } from './SectionHeader';
import styles from './FAQ.module.css';

function AccordionItem({ q, a, open, onToggle, index }) {
  const id = useId();
  return (
    <div className={[styles.item, open && styles.open].filter(Boolean).join(' ')}>
      <h3 className={styles.heading}>
        <button type="button" className={styles.trigger} aria-expanded={open} aria-controls={`${id}-panel`} id={`${id}-btn`} onClick={onToggle}>
          <span className={styles.num}>{String(index + 1).padStart(2, '0')}</span>
          <span className={styles.q}>{q}</span>
          <span className={styles.icon} aria-hidden="true"><Plus /></span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} className={styles.panel} inert={open ? undefined : ''}>
        <div className={styles.panelInner}>
          <p className={styles.a}>{a}</p>
        </div>
      </div>
    </div>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={`container ${styles.layout}`}>
        <SectionHeader id="faq-title" number="05" eyebrow="FAQ" align="stack" title={<>Questions, <em>answered.</em></>}
          lede="Can’t find what you’re looking for? Our support team replies within four working hours." />
        <div className={styles.list}>
          {faqs.map((f, i) => (
            <AccordionItem key={f.q} {...f} index={i} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}
