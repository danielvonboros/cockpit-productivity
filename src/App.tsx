import { useAppData } from './data/store';
import { useTheme } from './hooks/useTheme';
import { Dashboard } from './pages/Dashboard';
import { PomodoroEngine } from './sections/pomodoro/PomodoroEngine';

export default function App() {
  const { settings } = useAppData();
  useTheme(settings.theme);

  return (
    <>
      <Dashboard />
      <PomodoroEngine />
    </>
  );
}
