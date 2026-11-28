import { commonContent } from '../../content/common';
import { dashboardContent } from '../../content/dashboard';
import { Icon } from '../icon/Icon';
import { Logo } from '../logo/Logo';
import './topbar.css';

interface TopbarProps {
  focusMode: boolean;
  onToggleFocusMode: () => void;
  onOpenSettings: () => void;
}

export function Topbar({ focusMode, onToggleFocusMode, onOpenSettings }: TopbarProps) {
  return (
    <header className="topbar">
      <div className="brand">
        <Logo />
        <span className="label">{commonContent.appName}</span>
      </div>
      <div className="topbar__actions">
        <button type="button" className={`btn btn--pill${focusMode ? ' is-active' : ''}`} aria-pressed={focusMode} onClick={onToggleFocusMode}>
          <Icon name="scan" size={16} />
          <span className="btn__text">{focusMode ? dashboardContent.focusModeEnd : dashboardContent.focusMode}</span>
        </button>
        <button type="button" className="icon-btn" aria-label={dashboardContent.settings} title={dashboardContent.settings} onClick={onOpenSettings}>
          <Icon name="sliders" size={18} />
        </button>
      </div>
    </header>
  );
}
