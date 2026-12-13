import { useCallback, useEffect, useRef, useState } from 'react';

/** Runs an async loader and exposes { status, data, error, reload } for UI states. */
export function useAsync(loader, deps = []) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null });
  const reqId = useRef(0);

  const run = useCallback(() => {
    const id = ++reqId.current;
    setState((s) => ({ ...s, status: 'loading', error: null }));
    loader()
      .then((data) => id === reqId.current && setState({ status: 'success', data, error: null }))
      .catch((error) => id === reqId.current && setState({ status: 'error', data: null, error }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    run();
  }, [run]);

  const setData = useCallback((updater) => {
    setState((s) => ({ ...s, data: typeof updater === 'function' ? updater(s.data) : updater }));
  }, []);

  return { ...state, reload: run, setData };
}
