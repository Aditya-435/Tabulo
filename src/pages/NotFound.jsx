import { useEffect } from 'react';
import { ArrowLeft, LayoutDashboard } from 'lucide-react';
import { TileWord } from '../components/brand/TileWord';
import { Logo } from '../components/brand/Logo';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import styles from './NotFound.module.css';

export default function NotFound() {
  const { isAuthenticated } = useAuth();
  useEffect(() => { document.title = 'Page not found · Tabulo'; }, []);
  return (
    <div className={styles.page}>
      <header className={styles.top}><Logo /></header>
      <main className={`${styles.main} page-enter`}>
        <p className="eyebrow">Error 404 · Page not found</p>
        <h1 className={styles.title}>
          <TileWord text="404" tones={['accent', 'ink', 'accent']} size="xl" animate />
          <span className={styles.line}>This page went <em>unpaid.</em></span>
        </h1>
        <p className={styles.text}>The link might be broken, or the page may have moved. Nothing’s overdue on your end — let’s get you back.</p>
        <div className={styles.ctas}>
          <Button to="/" variant="secondary" iconLeft={<ArrowLeft />} size="lg">Back to home</Button>
          {isAuthenticated && <Button to="/dashboard" iconLeft={<LayoutDashboard />} size="lg">Open dashboard</Button>}
        </div>
      </main>
      <div className={styles.receipt} aria-hidden="true">
        <span>ITEM</span><span>STATUS</span>
        <span>/requested-page</span><span>NOT FOUND</span>
        <span>TOTAL</span><span>$0.00</span>
      </div>
    </div>
  );
}
