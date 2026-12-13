import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { footerLinks } from '../../data/landing';
import { Logo } from '../brand/Logo';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { useToast } from '../../context/ToastContext';
import { validators } from '../../lib/validation';
import styles from './Footer.module.css';

function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  const submit = async (e) => {
    e.preventDefault();
    const msg = validators.email(email);
    setError(msg);
    if (msg) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setEmail('');
    toast.success('You’re subscribed', 'The Ledger arrives on the first Tuesday of each month.');
  };

  return (
    <form className={styles.newsletter} onSubmit={submit} noValidate>
      <h2 className={styles.nlTitle}>The Ledger</h2>
      <p className={styles.nlText}>One thoughtful email a month on pricing, cash-flow and running a studio.</p>
      <div className={styles.nlRow}>
        <Input
          label="Email address"
          hideLabel
          type="email"
          name="newsletter-email"
          autoComplete="email"
          placeholder="you@studio.com"
          value={email}
          error={error}
          onChange={(e) => { setEmail(e.target.value); if (error) setError(validators.email(e.target.value)); }}
          className={styles.nlInput}
        />
        <Button type="submit" variant="primary" loading={loading} iconRight={<ArrowRight />}>Subscribe</Button>
      </div>
    </form>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Logo />
            <p className={styles.tagline}>Invoicing and cash-flow for independent studios. Made with care in small batches.</p>
          </div>
          <nav className={styles.cols} aria-label="Footer">
            {footerLinks.map((col) => (
              <div key={col.title}>
                <h2 className={styles.colTitle}>{col.title}</h2>
                <ul>
                  {col.links.map((l) => (
                    <li key={l}><a href="#top" className={styles.link}>{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <Newsletter />
        </div>
        <div className={styles.wordmark} aria-hidden="true">Tabulo</div>
        <div className={styles.bottom}>
          <p>© 2026 Tabulo Ltd. A fictional product for a design assessment.</p>
          <ul className={styles.legal}>
            <li><a href="#top" className={styles.link}>Privacy</a></li>
            <li><a href="#top" className={styles.link}>Terms</a></li>
            <li><a href="#top" className={styles.link}>Cookies</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
