import { useLayoutEffect, useState } from 'react';

// Aktuelle Zeit in ms, aufgefrischt auf ganzen Vielfachen von `intervalMs`, damit eine Uhr genau zur Sekunde springt.
// Layout-Effekt: Läuft das Ticken wieder an, wird die veraltete Zeit noch vor dem Zeichnen ersetzt.
export function useNow(intervalMs = 1000, active = true): number {
  const [now, setNow] = useState(() => Date.now());

  useLayoutEffect(() => {
    if (!active) return;
    let timer = 0;
    const tick = () => {
      const time = Date.now();
      setNow(time);
      timer = window.setTimeout(tick, intervalMs - (time % intervalMs) + 4);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [intervalMs, active]);

  return now;
}
