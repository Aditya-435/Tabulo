import { Outlet, useLocation } from 'react-router-dom';
import { Logo } from '../components/brand/Logo';
import { ThemeToggle } from '../components/brand/ThemeToggle';
import { TileWord } from '../components/brand/TileWord';
import styles from './AuthLayout.module.css';

export function AuthLayout() {
  const { pathname } = useLocation();
  return (
    <div className={styles.shell}>
      <a href="#main" className="skip-link">Skip to form</a>
      <aside className={styles.poster} aria-hidden="true">
        <div className={styles.posterGrid} />
        <p className={styles.posterTop}><span>“The Ledger”</span><span>Vol. 26</span></p>
        <div className={styles.posterWords}>
          <TileWord text="SEND" tones={['accent', 'accent', 'accent', 'accent']} size="lg" />
          <TileWord text=" IT" tones={['space', 'accent', 'accent']} size="lg" />
          <TileWord text="GET" tones={['paper', 'paper', 'paper']} size="lg" />
          <TileWord text="PAID" tones={['lime', 'lime', 'lime', 'lime']} size="lg" />
        </div>
        <blockquote className={styles.quote}>
          “Our average days-to-pay dropped from 38 to 11 in the first quarter.”
          <span>— Maya Okonkwo, Northfold Studio</span>
        </blockquote>
      </aside>
      <div className={styles.formSide}>
        <header className={styles.top}>
          <Logo />
          <ThemeToggle />
        </header>
        <main id="main" className={styles.main}>
          <div key={pathname} className={`page-enter ${styles.formWrap}`}>
            <Outlet />
          </div>
        </main>
        <p className={styles.legal}>© 2026 Tabulo · Mock authentication — data stays in your browser.</p>
      </div>
    </div>
  );
}
