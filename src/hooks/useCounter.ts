import { useEffect, useState } from 'react';

export function useCounter(target: number, duration = 1200, shouldStart = true) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let start = 0;
    const increment = Math.max(1, Math.floor((target / duration) * 16));

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(start);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [duration, shouldStart, target]);

  return value;
}
