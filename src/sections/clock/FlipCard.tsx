import { useState } from 'react';

// Eine Klappe der Flip-Uhr. Ändert sich der Wert, klappt die obere Hälfte mit dem alten Wert herunter
// und die untere Hälfte mit dem neuen Wert auf.
export function FlipCard({ value }: { value: string }) {
  // Was auf der unteren, noch nicht umgeklappten Hälfte steht
  const [shown, setShown] = useState(value);
  const flipping = shown !== value;

  return (
    <span className="flip-card">
      <span className="flip-card__half flip-card__half--top">
        <span className="flip-card__digits">{value}</span>
      </span>
      <span className="flip-card__half flip-card__half--bottom">
        <span className="flip-card__digits">{shown}</span>
      </span>
      {flipping && (
        <>
          <span key={`${value}-top`} className="flip-card__half flip-card__half--top flip-card__flap flip-card__flap--top">
            <span className="flip-card__digits">{shown}</span>
          </span>
          <span
            key={`${value}-bottom`}
            className="flip-card__half flip-card__half--bottom flip-card__flap flip-card__flap--bottom"
            onAnimationEnd={() => setShown(value)}
          >
            <span className="flip-card__digits">{value}</span>
          </span>
        </>
      )}
    </span>
  );
}
