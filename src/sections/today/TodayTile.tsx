import { tasksContent } from '../../content/tasks';
import { todayContent } from '../../content/today';
import { useAppData } from '../../data/store';
import { toLocalDate } from '../../lib/dates';
import { useNow } from '../../hooks/useNow';
import { TickMeter } from '../../components/tickMeter/TickMeter';
import { Tile } from '../../components/tile/Tile';
import { buildBriefing, type Briefing } from './briefing';
import './today.css';

function headline({ open, doneToday }: Briefing): string {
  const { headline: content } = todayContent;
  if (open.length === 0) return doneToday > 0 ? content.allDone(doneToday) : content.nothing;
  return doneToday > 0 ? `${content.open(open.length)} ${content.doneSoFar(doneToday)}` : content.open(open.length);
}

// Tagesübersicht des Assistenten. Zeigt nur an und ändert nichts; abgehakt wird in der Aufgaben-Kachel.
export function TodayTile() {
  const data = useAppData();
  // Minütlich auffrischen, damit die Übersicht nach Mitternacht den neuen Tag zeigt
  const today = toLocalDate(new Date(useNow(60_000)));
  const briefing = buildBriefing(data, today);
  const [next, ...rest] = briefing.open;

  return (
    <Tile label={todayContent.label} meta={briefing.open.length} className="tile--today">
      <p className="today__headline">{headline(briefing)}</p>

      {next && (
        <div className="card today__next">
          <span className="sublabel">{next.isFocus ? todayContent.focus : todayContent.next}</span>
          <span className="today__next-title">{next.title}</span>
          {next.nextStep && <span className="today__detail">{todayContent.nextStep(next.nextStep)}</span>}
        </div>
      )}

      {rest.length > 0 && (
        <ul className="list scroll">
          {rest.map((item) => (
            <li key={item.id} className="card today__item">
              <span className="today__title">{item.title}</span>
              {item.stepsTotal > 0 && (
                <span className="today__detail">
                  <TickMeter value={item.stepsDone} total={item.stepsTotal} />
                  {tasksContent.item.steps(item.stepsDone, item.stepsTotal)}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className="today__pending">{todayContent.pending}</p>
    </Tile>
  );
}
