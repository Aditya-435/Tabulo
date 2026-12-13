import { ArrowRight, PlayCircle, Check } from 'lucide-react';
import { Button } from '../ui/Button';
import { TileWord } from '../brand/TileWord';
import { ProductVisual } from './ProductVisual';
import styles from './Hero.module.css';

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.grid} aria-hidden="true" />
      <div className={`container ${styles.inner}`}>
        <p className={styles.kicker}>
          <span className={styles.issue}>Nº 01</span>
          Invoicing &amp; cash-flow for independent studios
        </p>

        <h1 id="hero-title" className={styles.title}>
          <span className={styles.line}>Get paid</span>
          <TileWord
            text="ON TIME"
            tones={['accent', 'ink', 'paper', 'accent', 'lime', 'ink', 'accent']}
            size="lg"
            animate
            delay={150}
            className={styles.tiles}
          />
          <span className={`${styles.line} ${styles.italic}`}>for the work you love.</span>
        </h1>

        <div className={styles.split}>
          <div className={styles.copy}>
            <p className={styles.lede}>
              Tabulo turns invoicing into a forty-second job. Beautiful invoices, polite automatic
              reminders and a cash-flow view that finally makes sense — so you can stop chasing money
              and get back to the work.
            </p>
            <div className={styles.ctas}>
              <Button to="/signup" size="lg" iconRight={<ArrowRight />}>Start free</Button>
              <Button href="#how-it-works" size="lg" variant="secondary" iconLeft={<PlayCircle />}>See how it works</Button>
            </div>
            <ul className={styles.assurances}>
              {['Free for up to 5 clients', 'No card required', 'Set up in 3 minutes'].map((t) => (
                <li key={t}><Check aria-hidden="true" />{t}</li>
              ))}
            </ul>
          </div>
          <ProductVisual />
        </div>
      </div>
    </section>
  );
}
