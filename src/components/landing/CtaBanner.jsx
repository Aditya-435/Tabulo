import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { TileWord } from '../brand/TileWord';
import styles from './CtaBanner.module.css';

export function CtaBanner() {
  return (
    <section className={styles.section} aria-labelledby="cta-title">
      <div className="container">
        <div className={styles.banner}>
          <div className={styles.gridBg} aria-hidden="true" />
          <div className={styles.copy}>
            <p className={styles.eyebrow}>Your next invoice</p>
            <h2 id="cta-title" className={styles.title}>
              Send it in forty seconds.<br /><em>Get paid in days, not months.</em>
            </h2>
            <div className={styles.ctas}>
              <Button to="/signup" size="lg" iconRight={<ArrowRight />}>Create a free account</Button>
              <Button href="#pricing" size="lg" variant="ghost" className={styles.ghost}>Compare plans</Button>
            </div>
          </div>
          <div className={styles.tiles} aria-hidden="true">
            <TileWord text="SENT" tones={['ghost', 'ghost', 'ghost', 'ghost']} size="md" />
            <TileWord text="SEEN" tones={['paper', 'lime', 'lime', 'paper']} size="md" />
            <TileWord text="PAID" tones={['accent', 'accent', 'accent', 'accent']} size="md" />
          </div>
        </div>
      </div>
    </section>
  );
}
