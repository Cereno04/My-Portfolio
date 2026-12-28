export default function CtaBanner({ title, text, action }) {
  return (
    <div className="card dark about-cta">
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <a className="btn p" href="#contact">{action}</a>
    </div>
  );
}
