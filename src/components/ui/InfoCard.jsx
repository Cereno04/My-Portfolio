import Pills from './Pills.jsx';

/** Card with an optional small label, title, text and tags. */
export default function InfoCard({ label, title, text, tags, dark, children }) {
  return (
    <div className={dark ? 'card dark' : 'card'}>
      {label && <span className="mono">{label}</span>}
      {title && <h3>{title}</h3>}
      {text && <p>{text}</p>}
      {tags && <Pills items={tags} />}
      {children}
    </div>
  );
}
