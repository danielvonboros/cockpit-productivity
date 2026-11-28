import { hourHandAngle } from '../../lib/dates';
import './analogClock.css';

// 144 Striche: alle 5 Minuten einer, gestuft nach Stunde, halber Stunde, Viertelstunde
const TICKS = Array.from({ length: 144 }, (_, index) => {
  const kind = index % 12 === 0 ? 'hour' : index % 6 === 0 ? 'half' : index % 3 === 0 ? 'quarter' : 'five';
  const inner = { hour: 76, half: 82, quarter: 86, five: 89 }[kind];
  return { angle: index * 2.5, kind, y2: 100 - inner };
});

const NUMERALS = Array.from({ length: 12 }, (_, index) => {
  const hour = index + 1;
  const angle = (hour * 30 * Math.PI) / 180;
  return { hour, x: 100 + 64 * Math.sin(angle), y: 100 - 64 * Math.cos(angle) };
});

// Einzeigeruhr nach dem Vorbild der Botta Uno: ein einziger Zeiger zeigt Stunde und Minute,
// die Skala lässt sich auf 5 Minuten genau ablesen.
export function UnoClock({ date }: { date: Date }) {
  return (
    <svg className="dial" viewBox="0 0 200 200" aria-hidden="true">
      <circle className="dial__case" cx="100" cy="100" r="99" />
      <circle className="dial__face" cx="100" cy="100" r="94" />
      {TICKS.map((tick) => (
        <line key={tick.angle} className={`dial__tick dial__tick--${tick.kind}`} x1="100" y1="7" x2="100" y2={tick.y2} transform={`rotate(${tick.angle} 100 100)`} />
      ))}
      {NUMERALS.map((numeral) => (
        <text key={numeral.hour} className="dial__numeral" x={numeral.x} y={numeral.y}>
          {numeral.hour}
        </text>
      ))}
      <g className="dial__hand dial__hand--uno" transform={`rotate(${hourHandAngle(date)} 100 100)`}>
        <line className="dial__needle" x1="100" y1="100" x2="100" y2="12" />
        <line className="dial__tail" x1="100" y1="100" x2="100" y2="124" />
        <circle cx="100" cy="100" r="4.5" />
      </g>
    </svg>
  );
}
