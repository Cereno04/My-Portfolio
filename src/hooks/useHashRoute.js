import { useEffect, useRef, useState } from 'react';

export default function useHashRoute(routeIds, onChange) {

  // Read the current route from the URL hash.
  const read = () => {
    const hash = window.location.hash
      .replace(/^#\/?/, '')
      .replace(/\/$/, '');

    return routeIds.includes(hash) ? hash : routeIds[0];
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

    // Listen for hash navigation.
    window.addEventListener('hashchange', handle);

    return () => {
      window.removeEventListener('hashchange', handle);
    };

  }, []);

  return route;
}