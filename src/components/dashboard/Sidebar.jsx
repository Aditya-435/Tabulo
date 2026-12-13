import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ReceiptText, Settings, PanelLeftClose, PanelLeftOpen, X, LifeBuoy } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { Tooltip } from '../ui/Tooltip';
import { Button } from '../ui/Button';
import styles from './Sidebar.module.css';

const NAV = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/dashboard/invoices', label: 'Invoices', icon: ReceiptText },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile, isMobile }) {
  const isCollapsed = collapsed && !isMobile;
  return (
    <>
      {isMobile && mobileOpen && <div className={styles.scrim} onClick={onCloseMobile} aria-hidden="true" />}
      <aside
        id="app-sidebar"
        className={[styles.sidebar, isCollapsed && styles.collapsed, isMobile && styles.mobile, mobileOpen && styles.open].filter(Boolean).join(' ')}
        aria-label="Sidebar"
        inert={isMobile && !mobileOpen ? '' : undefined}
      >
        <div className={styles.head}>
          <Logo to="/dashboard" compact={isCollapsed} label="Tabulo dashboard" />
          {isMobile && (
            <Button variant="ghost" size="sm" iconOnly iconLeft={<X />} onClick={onCloseMobile}>Close navigation</Button>
          )}
        </div>

        <nav className={styles.nav} aria-label="Dashboard">
          <p className={styles.section}>{isCollapsed ? '—' : 'Workspace'}</p>
          <ul>
            {NAV.map(({ to, label, icon: Icon, end }) => (
              <li key={to}>
                <Tooltip content={label} side="right" disabled={!isCollapsed}>
                  <NavLink
                    to={to}
                    end={end}
                    onClick={isMobile ? onCloseMobile : undefined}
                    className={({ isActive }) => [styles.link, isActive && styles.active].filter(Boolean).join(' ')}
                    aria-label={isCollapsed ? label : undefined}
                  >
                    <Icon aria-hidden="true" className={styles.icon} />
                    {!isCollapsed && <span>{label}</span>}
                  </NavLink>
                </Tooltip>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.foot}>
          {!isCollapsed && (
            <div className={styles.plan}>
              <p className={styles.planLabel}>Studio plan · trial</p>
              <p className={styles.planText}>9 days left</p>
              <div className={styles.planBar}><span style={{ width: '36%' }} /></div>
            </div>
          )}
          <Tooltip content="Help centre" side="right" disabled={!isCollapsed}>
            <NavLink to="/" className={styles.link} aria-label={isCollapsed ? 'Help centre' : undefined}>
              <LifeBuoy aria-hidden="true" className={styles.icon} />
              {!isCollapsed && <span>Help centre</span>}
            </NavLink>
          </Tooltip>
          {!isMobile && (
            <button type="button" className={styles.link} onClick={onToggleCollapse} aria-expanded={!collapsed} aria-controls="app-sidebar">
              {collapsed ? <PanelLeftOpen aria-hidden="true" className={styles.icon} /> : <PanelLeftClose aria-hidden="true" className={styles.icon} />}
              <span className={isCollapsed ? 'sr-only' : undefined}>{collapsed ? 'Expand sidebar' : 'Collapse sidebar'}</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
