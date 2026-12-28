import Pills from './Pills.jsx';

export default function ProjectCard({ name, category, role, description, tags, badge, live, code }) {
  return (
    <div className="card proj">
      <div className="thumb">
        {badge && <span className="badge">{badge}</span>}
        {`// ${name.split(' ')[0].toUpperCase()}`}
      </div>
      <span className="mono">{category} · {role}</span>
      <h3>{name}</h3>
      <p>{description}</p>
      <Pills items={tags} />
      <div className="links">
        {live && <a href={live} target="_blank" rel="noopener noreferrer">LIVE ↗</a>}
        {code && <a href={code}>CODE ↗</a>}
      </div>
    </div>
  );
}
