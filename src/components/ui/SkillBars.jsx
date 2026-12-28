import { useEffect, useState } from 'react';

const plain = { all: 'unset' };

export default function SkillBars({ title, items, active }) {
  const [filled, setFilled] = useState(false);

  // Replay the fill animation each time the page is opened
  useEffect(() => {
    if (!active) return undefined;
    const timer = setTimeout(() => setFilled(true), 80);
    return () => {
      clearTimeout(timer);
      setFilled(false);
    };
  }, [active]);

  return (
    <div className="card">
      <span className="mono">{title}</span>
      {items.map(([name, level]) => (
        <div key={name} className="bar">
          <div>
            <span style={plain}>{name}</span>
            <span style={{ ...plain, color: '#6b7490' }}>{level}%</span>
          </div>
          <span><i style={{ width: filled ? `${level}%` : 0 }} /></span>
        </div>
      ))}
    </div>
  );
}
