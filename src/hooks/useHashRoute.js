
import { useEffect, useRef, useState } from 'react';

/**
 * Custom hash-based router for GitHub Pages.
 *
 * Supports:
 *   #/home
 *   #/about
 *   #/projects
 *   #/contact
 *
 * Also supports existing links:
 *   href="#about"
 *   href="#projects"
 *
 * Keeps the GitHub Pages repository path intact.
 */

export default function useHashRoute(routeIds, onChange) {
  const routeIdsRef = useRef(routeIds);
  routeIdsRef.current = routeIds;

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  // Read the current route from the URL hash.
  const read = () => {
    const hash = window.location.hash
      .replace(/^#\/?/, '')
      .replace(/^\/+|\/+$/g, '');

    return routeIdsRef.current.includes(hash)
      ? hash
      : routeIdsRef.current[0];
  };

  // Initialize the current route.
  const [route, setRoute] = useState(read);

  useEffect(() => {

    // Handle browser navigation and route changes.
    const handle = () => {
      setRoute(read());

      onChangeRef.current?.();

      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    };

    // Handle existing anchor links.
    const handleClick = (e) => {
      if (
        e.button !== 0 ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target;

      if (!(target instanceof Element)) return;

      const link = target.closest('a[href^="#"]');

      if (!link) return;

      // Get the route ID from the link.
      const href = link.getAttribute('href');

      const id = href
        .slice(1)
        .replace(/^\/+|\/+$/g, '');

      // Ignore links that aren't registered routes.
      if (!routeIdsRef.current.includes(id)) return;

      // Prevent normal browser path navigation.
      e.preventDefault();

      // Navigate using the URL hash.
      const nextHash = `#/${id}`;

      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      } else {
        handle();
      }
    };

    // Listen for navigation clicks.
    document.addEventListener('click', handleClick);

    // Listen for URL hash changes.
    window.addEventListener('hashchange', handle);

    // Support browser Back and Forward buttons.
    window.addEventListener('popstate', handle);

    return () => {
      document.removeEventListener('click', handleClick);
      window.removeEventListener('hashchange', handle);
      window.removeEventListener('popstate', handle);
    };

  }, []);

  return route;
}
