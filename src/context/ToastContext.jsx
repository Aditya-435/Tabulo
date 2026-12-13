import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { ToastViewport } from '../components/ui/Toast';

const ToastContext = createContext(null);
let id = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Map());

  const dismiss = useCallback((toastId) => {
    setToasts((list) => list.filter((t) => t.id !== toastId));
    clearTimeout(timers.current.get(toastId));
    timers.current.delete(toastId);
  }, []);

  const show = useCallback(
    ({ title, description, variant = 'success', duration = 4000 }) => {
      const toastId = ++id;
      setToasts((list) => [...list.slice(-3), { id: toastId, title, description, variant }]);
      timers.current.set(toastId, setTimeout(() => dismiss(toastId), duration));
      return toastId;
    },
    [dismiss],
  );

  const api = useMemo(
    () => ({
      show,
      dismiss,
      success: (title, description) => show({ title, description, variant: 'success' }),
      error: (title, description) => show({ title, description, variant: 'error', duration: 6000 }),
      info: (title, description) => show({ title, description, variant: 'info' }),
    }),
    [show, dismiss],
  );

  return (
    <ToastContext.Provider value={api}>
      {children}
      <ToastViewport toasts={toasts} onDismiss={dismiss} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
