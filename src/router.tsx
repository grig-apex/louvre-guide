import { useCallback, useEffect, useState } from 'react';

// Tiny path-based router. Enough for a handful of screens; avoids pulling in a
// routing library (weight + zero benefit here). SPA reloads are handled by the
// service worker's navigateFallback and netlify.toml redirect.

export function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to === window.location.pathname) {
      window.scrollTo(0, 0);
      return;
    }
    window.history.pushState({}, '', to);
    setPath(to);
    window.scrollTo(0, 0);
  }, []);

  const back = useCallback(() => window.history.back(), []);

  return { path, navigate, back };
}
