import Pills from './Pills.jsx';

export default function Timeline({ items }) {
  return (
    <div className="tl">
      {items.map(({ when, title, place, points, tags }) => (
        <div key={title} className="item card">
          <span className="when">{when}</span>
          <h3>{title}</h3>
          <p>{place}</p>
          <ul>
            {points.map((point, i) => <li key={i}>{point}</li>)}
          </ul>
          {tags && <Pills items={tags} />}
        </div>
      ))}
    </div>
  );
}
