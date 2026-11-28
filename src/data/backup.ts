import { dataContent } from '../content/data';
import { idlePhase } from '../lib/pomodoro';
import { normalize } from './normalize';
import { emptyData, starterData } from './seed';
import { commit, getData, readStored } from './store';

export function exportJson(): string {
  return JSON.stringify(readStored() ?? getData(), null, 2);
}

// Wirft einen lesbaren Fehler, wenn die Datei kein Cockpit-Backup ist
export function importJson(text: string) {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error(dataContent.invalidJson);
  }
  commit(normalize(parsed));
}

// Leert die Inhalte, behält aber Design, Layout und Timer-Einstellungen
export function resetData(kind: 'empty' | 'starter') {
  const fresh = kind === 'empty' ? emptyData() : starterData(new Date());
  const { settings } = getData();
  commit({ ...fresh, settings, pomodoro: idlePhase('focus', settings.pomodoro, 0) });
}
