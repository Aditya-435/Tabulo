import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from '../components/dashboard/Sidebar';
import { Topbar } from '../components/dashboard/Topbar';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { storage } from '../lib/storage';
import styles from './DashboardLayout.module.css';

const TITLES = { '/dashboard': 'Overview', '/dashboard/invoices': 'Invoices', '/dashboard/settings': 'Settings' };

export function DashboardLayout() {
  const isMobile = useMediaQuery('(max-width: 900px)');
  const [collapsed, setCollapsed] = useState(() => storage.get('tabulo:sidebar-collapsed', false));
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const title = TITLES[pathname.replace(/\/$/, '')] || 'Dashboard';

  useEffect(() => { document.title = `${title} · Tabulo`; }, [title]);
  useEffect(() => { setMobileOpen(false); }, [pathname, isMobile]);
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const toggleCollapse = () => {
    setCollapsed((c) => {
      storage.set('tabulo:sidebar-collapsed', !c);
      return !c;
    });
  };

  return (
    <div className={styles.shell}>
      <a href="#main" className="skip-link">Skip to content</a>
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={toggleCollapse}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        isMobile={isMobile}
      />
      <div className={styles.main}>
        <Topbar title={title} isMobile={isMobile} menuOpen={mobileOpen} onOpenMenu={() => setMobileOpen(true)} />
        <main id="main" className={styles.content} tabIndex={-1}>
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
