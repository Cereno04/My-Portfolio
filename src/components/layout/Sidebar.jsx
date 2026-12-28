import Icon from '../ui/Icon.jsx';
import { navItems } from '../../data/navigation.js';
import { profile } from '../../data/profile.js';

export default function Sidebar({ route, open }) {
  return (
    <aside className={open ? 'side open' : 'side'}>
      <div className="tri" />
      <div className="brand">
        <div className="logo">{profile.initials}</div>
        <div>
          <b>{profile.name}</b>
          <small>SYS://PORTFOLIO</small>
        </div>
      </div>
      <div className="status"><i />AVAILABLE FOR WORK</div>

      <nav>
        {navItems.map(({ id, label, icon }) => (
          <button
            key={id}
            type="button"
            className={id === route ? 'on' : undefined}
            onClick={() => { window.location.hash = id; }}
          >
            <Icon d={icon} />
            {label}
          </button>
        ))}
      </nav>

      <div className="side-foot">
        <a href="#contact"><Icon d="M4 4h16v16H4zM4 8l8 6 8-6" />HIRE ME</a>
      </div>
    </aside>
  );
}
