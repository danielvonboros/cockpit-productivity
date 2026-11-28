import type { PomodoroMode } from '../../types/models';
import { pomodoroContent } from '../../content/pomodoro';
import { pomodoroSetMode } from '../../data/pomodoroActions';
import { dayStats } from '../../data/stats';
import { useAppData } from '../../data/store';
import { formatCountdown, formatMinutes, toLocalDate } from '../../lib/dates';
import { remainingMs } from '../../lib/pomodoro';
import { useNow } from '../../hooks/useNow';
import { Segmented } from '../../components/segmented/Segmented';
import { TickMeter } from '../../components/tickMeter/TickMeter';
import { Tile } from '../../components/tile/Tile';
import { ControlPad } from './ControlPad';
import { Ruler } from './Ruler';
import './pomodoro.css';

const MODES: PomodoroMode[] = ['focus', 'short', 'long'];
const MODE_OPTIONS = MODES.map((mode) => ({ value: mode, label: pomodoroContent.modeTabs[mode] }));

export function PomodoroTile() {
  const data = useAppData();
  const timer = data.pomodoro;
  const settings = data.settings.pomodoro;
  const running = timer.status === 'running';
  const now = useNow(250, running);
  const left = remainingMs(timer, now);
  const today = dayStats(data, toLocalDate(new Date(now)));
  const totalMin = timer.sessionMs / 60_000;

  return (
    <Tile
      label={pomodoroContent.label}
      meta={
        <span className={`signal signal--${timer.status}${running ? ' is-live' : ''}`}>
          <span className="dot" />
          {pomodoroContent.status[timer.status]}
        </span>
      }
      className={`tile--pomodoro is-${timer.mode}`}
    >
      <Segmented label={pomodoroContent.phase} value={timer.mode} options={MODE_OPTIONS} onChange={pomodoroSetMode} size="sm" />

      <div className="pomo">
        <div className="pomo__gauge">
          <Ruler totalMin={totalMin} leftMin={left / 60_000} />
          <div className="pomo__readout">
            <span className="pomo__big" aria-live="off">
              {formatCountdown(left)}
            </span>
            <span className="pomo__caption">{pomodoroContent.remaining}</span>
            <span className="pomo__divider" />
            <span className="pomo__mid">
              {Math.round(totalMin)}
              <span className="unit">{pomodoroContent.unit}</span>
            </span>
            <span className="pomo__caption">{pomodoroContent.goal(pomodoroContent.modes[timer.mode])}</span>
          </div>
        </div>
        <ControlPad running={running} />
      </div>

      <div className="mini-row">
        <div className="mini-card">
          <span className="mini-card__label">{pomodoroContent.round}</span>
          <span className="mini-card__value">
            <TickMeter value={timer.cycleDone} total={settings.longEvery} tone="accent" />
            {Math.min(timer.cycleDone, settings.longEvery)}/{settings.longEvery}
          </span>
        </div>
        <div className="mini-card">
          <span className="mini-card__label">{pomodoroContent.today}</span>
          <span className="mini-card__value">{pomodoroContent.todaySummary(today.sessions, formatMinutes(today.focusMinutes))}</span>
        </div>
      </div>
    </Tile>
  );
}
