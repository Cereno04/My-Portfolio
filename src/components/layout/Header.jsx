import Icon from '../ui/Icon.jsx';
import useClock from '../../hooks/useClock.js';
import useVisitorCount from '../../hooks/useVisitorCount.js';
import { profile } from '../../data/profile.js';

export default function Header({ onToggleMenu }) {
  const time = useClock(profile.timeZone);
  const visitors = useVisitorCount();

  return (
    <header className="top">
      <div className="tri" />
      <div className="top-in">
        <button type="button" className="burger" aria-label="Menu" onClick={onToggleMenu}>
          <Icon d="M3 6h18M3 12h18M3 18h18" />
        </button>
        <div className="hello">
          <h2>HELLO, <span>VISITOR</span></h2>
          <small>SYS://MARLON.CEREÑO</small>
        </div>
        <div className="chip hide"><span>{time}</span><em>CEBU</em><small>PHT</small></div>
        <div className="chip y hide"><span>4+</span><em>Months</em><small>BUILDING</small></div>
        {visitors !== null && (
          <div className="chip hide"><span>{visitors}</span><em>Visits</em><small>TOTAL</small></div>
        )}
        <a className="cta-top" href="#contact">Let's talk</a>
      </div>
    </header>
  );
}