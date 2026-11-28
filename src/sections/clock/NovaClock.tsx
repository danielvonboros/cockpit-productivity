import { hourHandAngle } from '../../lib/dates';
import './analogClock.css';

const HOURS = Array.from({ length: 12 }, (_, hour) => hour);

// Einzeigeruhr nach dem Vorbild der Botta Nova: schwarzes Blatt, zwölf feine Striche,
// die Zeit zeigt ein kurzer grüner Zeiger am Rand. Der Zeiger braucht 12 Stunden für eine Umdrehung.
export function NovaClock({ date }: { date: Date }) {
  return (
    <svg className="dial" viewBox="0 0 200 200" aria-hidden="true">
      <circle className="dial__case" cx="100" cy="100" r="99" />
      <circle className="dial__face" cx="100" cy="100" r="94" />
      {HOURS.map((hour) =>
        // Bei 3 und 9 steht statt des Strichs die Ziffer
        hour === 3 || hour === 9 ? (
          <text key={hour} className="dial__numeral dial__numeral--dim" x={hour === 3 ? 180 : 20} y="100">
            {hour}
          </text>
        ) : (
          <line key={hour} className="dial__tick dial__tick--dim" x1="100" y1="8" x2="100" y2="31" transform={`rotate(${hour * 30} 100 100)`} />
        ),
      )}
      <circle className="dial__disc" cx="100" cy="100" r="67" />
      <line className="dial__hand dial__hand--nova" x1="100" y1="9" x2="100" y2="30" transform={`rotate(${hourHandAngle(date)} 100 100)`} />
    </svg>
  );
}
