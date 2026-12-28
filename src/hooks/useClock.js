import { useEffect, useState } from 'react';

const format = (timeZone) =>
  new Date().toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' });

export default function useClock(timeZone, interval = 30000) {
  const [time, setTime] = useState(() => format(timeZone));

  useEffect(() => {
    const id = setInterval(() => setTime(format(timeZone)), interval);
    return () => clearInterval(id);
  }, [timeZone, interval]);

  return time;
}
