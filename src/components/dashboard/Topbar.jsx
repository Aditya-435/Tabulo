import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Menu, Search, Settings, LogOut, User, CheckCheck } from 'lucide-react';
import { Button } from '../ui/Button';
import { Dropdown, MenuItem } from '../ui/Dropdown';
import { Avatar } from '../ui/Avatar';
import { ThemeToggle } from '../brand/ThemeToggle';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { notifications as seed } from '../../data/dashboard';
import { timeAgo } from '../../lib/format';
import styles from './Topbar.module.css';

export function Topbar({ title, onOpenMenu, isMobile, menuOpen }) {
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [items, setItems] = useState(seed);
  const unread = items.filter((n) => n.unread).length;

  const onSearch = (e) => {
    e.preventDefault();
    navigate(`/dashboard/invoices${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`);
  };

  const onLogout = () => {
    logout();
    toast.info('Signed out', 'See you next time.');
    navigate('/login', { replace: true });
  };

  return (
    <header className={styles.bar}>
      {isMobile && (
        <Button variant="ghost" iconOnly iconLeft={<Menu />} onClick={onOpenMenu} aria-expanded={menuOpen} aria-controls="app-sidebar">
          Open navigation
        </Button>
      )}
      <p className={styles.crumb} aria-hidden="true"><span>Workspace /</span> {title}</p>

      <form role="search" className={styles.search} onSubmit={onSearch}>
        <label htmlFor="global-search" className="sr-only">Search invoices and clients</label>
        <Search aria-hidden="true" className={styles.searchIcon} />
        <input
          id="global-search"
          type="search"
          placeholder="Search invoices, clients…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className={styles.searchInput}
        />
        <kbd className={styles.kbd} aria-hidden="true">↵</kbd>
      </form>

      <div className={styles.actions}>
        <ThemeToggle />
        <Dropdown
          label="Notifications"
          width={340}
          trigger={(props) => (
            <Button variant="ghost" iconOnly iconLeft={<Bell />} className={styles.bell} {...props}>
              {`Notifications${unread ? `, ${unread} unread` : ''}`}
            </Button>
          )}
        >
          <div className={styles.notifHead}>
            <h2 className={styles.notifTitle}>Notifications</h2>
            {unread > 0 && (
              <button type="button" data-menu-item className={styles.markAll} onClick={() => setItems((l) => l.map((n) => ({ ...n, unread: false })))}>
                <CheckCheck aria-hidden="true" /> Mark all read
              </button>
            )}
          </div>
          <ul className={styles.notifList}>
            {items.map((n) => (
              <li key={n.id}>
                <button type="button" data-menu-item className={[styles.notif, n.unread && styles.unread].filter(Boolean).join(' ')}
                  onClick={() => setItems((l) => l.map((x) => (x.id === n.id ? { ...x, unread: false } : x)))}>
                  <span className={styles.notifDot} aria-hidden="true" />
                  <span className={styles.notifText}>
                    <strong>{n.title}{n.unread && <span className="sr-only"> (unread)</span>}</strong>
                    <span>{n.body}</span>
                    <time dateTime={n.at}>{timeAgo(n.at)}</time>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Dropdown>
        {unread > 0 && <span className={styles.badge} aria-hidden="true">{unread}</span>}

        <Dropdown
          label="Account"
          width={240}
          trigger={(props) => (
            <button type="button" className={styles.profile} aria-label={`Account menu for ${user?.name}`} {...props}>
              <Avatar name={user?.name} src={user?.avatar} size={32} />
            </button>
          )}
        >
          {({ close }) => (
            <>
              <div className={styles.who}>
                <p className={styles.whoName}>{user?.name}</p>
                <p className={styles.whoMail}>{user?.email}</p>
              </div>
              <MenuItem icon={<User />} onClick={() => { close(); navigate('/dashboard/settings'); }}>Profile</MenuItem>
              <MenuItem icon={<Settings />} onClick={() => { close(); navigate('/dashboard/settings'); }}>Settings</MenuItem>
              <div className={styles.sep} />
              <MenuItem icon={<LogOut />} tone="danger" onClick={onLogout}>Log out</MenuItem>
            </>
          )}
        </Dropdown>
      </div>
    </header>
  );
}
