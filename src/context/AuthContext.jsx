import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { storage } from '../lib/storage';

const AuthContext = createContext(null);
const SESSION_KEY = 'tabulo:session';
const USERS_KEY = 'tabulo:users';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => storage.get(SESSION_KEY, null));

  const persist = useCallback((next) => {
    setUser(next);
    if (next) storage.set(SESSION_KEY, next);
    else storage.remove(SESSION_KEY);
  }, []);

  /** Mock sign-up: stores the account locally and starts a session. */
  const signup = useCallback(
    async ({ name, email, password }) => {
      await new Promise((r) => setTimeout(r, 700));
      const users = storage.get(USERS_KEY, []);
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        const err = new Error('An account with this email already exists.');
        err.field = 'email';
        throw err;
      }
      // NOTE: a real app would never store passwords client-side. This is mock-only.
      storage.set(USERS_KEY, [...users, { name, email, password }]);
      const session = { name, email, avatar: null, createdAt: new Date().toISOString() };
      persist(session);
      return session;
    },
    [persist],
  );

  /** Mock login: checks against locally registered users, otherwise accepts any valid credentials. */
  const login = useCallback(
    async ({ email, password }) => {
      await new Promise((r) => setTimeout(r, 700));
      const users = storage.get(USERS_KEY, []);
      const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (existing && existing.password !== password) {
        const err = new Error('That password doesn’t match this account.');
        err.field = 'password';
        throw err;
      }
      const name = existing?.name ?? email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      const session = { name, email, avatar: null, createdAt: new Date().toISOString() };
      persist(session);
      return session;
    },
    [persist],
  );

  const logout = useCallback(() => persist(null), [persist]);

  const updateProfile = useCallback(
    (patch) => {
      const next = { ...user, ...patch };
      persist(next);
      return next;
    },
    [user, persist],
  );

  const value = useMemo(
    () => ({ user, isAuthenticated: !!user, login, signup, logout, updateProfile }),
    [user, login, signup, logout, updateProfile],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
