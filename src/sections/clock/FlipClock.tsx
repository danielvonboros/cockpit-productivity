import { clockParts } from '../../lib/dates';
import { FlipCard } from './FlipCard';
import './flipClock.css';

// Flip-Uhr mit Stunden und Minuten, ohne Sekunden
export function FlipClock({ date }: { date: Date }) {
  const { hours, minutes } = clockParts(date);

  return (
    <span className="flip-clock" aria-hidden="true">
      <FlipCard value={hours} />
      <FlipCard value={minutes} />
    </span>
  );
}
