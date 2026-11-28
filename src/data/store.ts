import { useSyncExternalStore } from 'react';
import type { AppData } from '../types/models';
import { normalize } from './normalize';
import { starterData } from './seed';

// Speichert vorerst alles im localStorage dieses Browsers. Für Login und Sync wird später nur dieses
// Modul gegen einen API-Client getauscht; die Oberfläche nutzt nur `useAppData()` und die Actions.
// Ein neuer Tab ist meist mehrfach offen: Jede Änderung baut auf dem zuletzt gespeicherten Stand auf.
const STORAGE_KEY = 'cockpit:data';

export function readStored(): AppData | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalize(JSON.parse(raw)) : undefined;
  } catch {
    // Speicher nicht lesbar oder gesperrt
    return undefined;
  }
}

function persist(next: AppData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Speicher voll oder gesperrt: im Arbeitsspeicher weiterarbeiten
  }
}

let data: AppData = readStored() ?? starterData(new Date());
persist(data);

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function commit(next: AppData) {
  data = next;
  persist(next);
  emit();
}

// Wendet eine Änderung auf den zuletzt gespeicherten Stand an, damit Änderungen aus einem anderen Tab nie überschrieben werden
export function update(mutate: (current: AppData) => AppData) {
  const current = readStored() ?? data;
  const next = mutate(current);
  if (next !== current) commit(next);
}

window.addEventListener('storage', (event) => {
  if (event.key !== null && event.key !== STORAGE_KEY) return;
  const fresh = readStored();
  if (!fresh) return;
  data = fresh;
  emit();
});

export function useAppData(): AppData {
  return useSyncExternalStore(subscribe, () => data);
}

export function getData(): AppData {
  return data;
}
