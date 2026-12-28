export default function Pills({ items }) {
  return items.map((item) => <span key={item} className="pill">{item}</span>);
}
