import { commonContent } from '../../content/common';
import { clockContent } from '../../content/clock';
import { timeContent } from '../../content/time';
import { dayStats } from '../../data/stats';
import { useAppData } from '../../data/store';
import { clockParts, formatMinutes, greeting, isoWeek, toLocalDate } from '../../lib/dates';
import { useNow } from '../../hooks/useNow';
import { Tile } from '../../components/tile/Tile';
import { FocusCard } from './FocusCard';
import { StatCard } from './StatCard';
import './clock.css';

export function ClockTile() {
  const data = useAppData();
  const now = useNow(1000);
  const date = new Date(now);
  const { hours, minutes, seconds } = clockParts(date);
  const stats = dayStats(data, toLocalDate(date));
  const openToday = data.tasks.filter((task) => task.list === 'today' && !task.done);
  const name = data.settings.name.trim();
  const weekday = date.toLocaleDateString(commonContent.locale, { weekday: 'long' });
  const day = date.toLocaleDateString(commonContent.locale, { day: 'numeric', month: 'long' });

  return (
    <Tile label={`${weekday} · ${day}`} meta={<span className="mono">{timeContent.week(isoWeek(date))}</span>} className="tile--clock">
      <div className="clock">
        <div className="clock__main">
          <time className="clock__time" dateTime={date.toISOString()}>
            {hours}
            <span className="clock__colon">:</span>
            {minutes}
            {data.settings.showSeconds && <span className="clock__sec">{seconds}</span>}
          </time>
          <p className="clock__greeting">
            {greeting(date)}
            {name ? `, ${name}` : ''}.
          </p>
        </div>

        <div className="clock__side">
          <FocusCard data={data} openToday={openToday} />
          <div className="stat-row">
            <StatCard icon="list" label={clockContent.stats.openToday} value={openToday.length} />
            <StatCard icon="check" label={clockContent.stats.doneToday} value={stats.tasksDone} />
            <StatCard icon="timer" label={clockContent.stats.focusToday} value={formatMinutes(stats.focusMinutes)} />
          </div>
        </div>
      </div>
    </Tile>
  );
}
