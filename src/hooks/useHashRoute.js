import { useEffect, useRef, useState } from 'react';

/** Tiny path router: returns the current page id (falls back to the first one). */
export default function useHashRoute(routeIds, onChange) {
  const toPath = (id) => (id === routeIds[0] ? '/' : `/${id}`);

  const read = () => {
    // turn old links like /#about into /about
    const hash = window.location.hash.slice(1);
    if (routeIds.includes(hash)) {
      window.history.replaceState(null, '', toPath(hash));
    }
    const id = window.location.pathname.replace(/^\/|\/$/g, '');
    return routeIds.includes(id) ? id : routeIds[0];
  };

  const [route, setRoute] = useState(read);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    const handle = () => {
      setRoute(read());
      onChangeRef.current?.();
      window.scrollTo({ top: 0 });
    };

    // catch clicks on your existing <a href="#about"> links
    const handleClick = (e) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest('a[href^="#"]');
      const id = link?.getAttribute('href').slice(1);
      if (!routeIds.includes(id)) return;
      e.preventDefault();
      window.history.pushState(null, '', toPath(id));
      handle();
    };

    document.addEventListener('click', handleClick);
    window.addEventListener('popstate', handle);   // Back / Forward
    window.addEventListener('hashchange', handle); // hash set by code
    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('popstate', handle);
      window.removeEventListener('hashchange', handle);
    };
  }, []);

  return route;
}