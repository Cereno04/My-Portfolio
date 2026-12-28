export default function SectionHeading({ eyebrow, title }) {
  return (
    <div className="sec-h">
      <span className="mono">{eyebrow}</span>
      <h2>{title}</h2>
    </div>
  );
}
