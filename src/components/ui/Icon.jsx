export default function Icon({ d, children, style }) {
  return (
    <svg viewBox="0 0 24 24" style={style} aria-hidden="true">
      {d ? <path d={d} /> : children}
    </svg>
  );
}
