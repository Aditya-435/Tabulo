import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { ThemeToggle } from '../brand/ThemeToggle';
import { Button } from '../ui/Button';
import { navLinks } from '../../data/landing';
import { useAuth } from '../../context/AuthContext';
import styles from './Navbar.module.css';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className={[styles.header, scrolled && styles.scrolled, open && styles.open].filter(Boolean).join(' ')}>
      <nav className={`container ${styles.nav}`} aria-label="Main">
        <Logo />
        <ul className={styles.links}>
          {navLinks.map((l) => (
            <li key={l.id}><a href={`#${l.id}`} className={styles.link}>{l.label}</a></li>
          ))}
        </ul>
        <div className={styles.actions}>
          <ThemeToggle />
          {isAuthenticated ? (
            <Button to="/dashboard" variant="primary" iconRight={<ArrowRight />} className={styles.cta}>Dashboard</Button>
          ) : (
            <>
              <Button to="/login" variant="ghost" className={styles.login}>Log in</Button>
              <Button to="/signup" variant="primary" className={styles.cta}>Get Started</Button>
            </>
          )}
          <Button
            variant="ghost"
            iconOnly
            iconLeft={open ? <X /> : <Menu />}
            className={styles.burger}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Close menu' : 'Open menu'}
          </Button>
        </div>
      </nav>

      <div id="mobile-menu" className={styles.mobile} hidden={!open}>
        <ul className="container">
          {navLinks.map((l, i) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={styles.mobileLink} onClick={() => setOpen(false)}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                {l.label}
              </a>
            </li>
          ))}
          <li className={styles.mobileCtas}>
            {isAuthenticated ? (
              <Button to="/dashboard" block size="lg">Go to dashboard</Button>
            ) : (
              <>
                <Button to="/login" variant="secondary" block size="lg">Log in</Button>
                <Button to="/signup" block size="lg">Get Started</Button>
              </>
            )}
          </li>
        </ul>
      </div>
    </header>
  );
}
