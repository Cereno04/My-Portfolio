import Icon from './Icon.jsx';
import Pills from './Pills.jsx';

export default function IconCard({ icon, title, text, tags }) {
  return (
    <div className="card">
      <div className="ic"><Icon d={icon} /></div>
      <h3>{title}</h3>
      <p>{text}</p>
      {tags && <Pills items={tags} />}
    </div>
  );
}
