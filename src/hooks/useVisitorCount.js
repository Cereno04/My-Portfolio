import { useEffect, useState } from 'react';

// Replace MYCODE with your GoatCounter site code
const URL = 'https://MYCODE.goatcounter.com/counter/TOTAL.json';

export default function useVisitorCount() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    fetch(URL)
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => setCount(data.count))
      .catch(() => setCount(null)); // stay hidden if blocked or not set up
  }, []);

  return count;
}