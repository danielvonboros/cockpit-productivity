import './tickMeter.css';

interface TickMeterProps {
  value: number;
  total: number;
  // Mehr Einheiten als das werden auf `max` Balken umgerechnet
  max?: number;
  tone?: 'default' | 'accent' | 'danger';
}

// Reihe dünner Balken, z. B. ||||||░░ für 6 von 8
export function TickMeter({ value, total, max = 10, tone = 'default' }: TickMeterProps) {
  const bars = Math.max(1, Math.min(total, max));
  const filled = total > 0 ? Math.round((Math.min(value, total) / total) * bars) : 0;
  return (
    <span className={`ticks ticks--${tone}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, index) => (
        <i key={index} className={index < filled ? 'on' : undefined} />
      ))}
    </span>
  );
}
