import { useState } from 'react';
import Sidebar from './components/layout/Sidebar.jsx';
import Header from './components/layout/Header.jsx';
import useHashRoute from './hooks/useHashRoute.js';
import { pages } from './pages/index.js';

const routeIds = Object.keys(pages);

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const route = useHashRoute(routeIds, () => setMenuOpen(false));

  return (
    <>
      <Sidebar route={route} open={menuOpen} />
      <div className={menuOpen ? 'scrim on' : 'scrim'} onClick={() => setMenuOpen(false)} />

      <div className="main">
        <Header onToggleMenu={() => setMenuOpen((open) => !open)} />

        {/* All pages stay mounted so filters and form text survive navigation */}
        {Object.entries(pages).map(([id, Page]) => (
          <section key={id} id={id} className={id === route ? 'view on' : 'view'}>
            <Page active={id === route} />
          </section>
        ))}
      </div>
    </>
  );
}