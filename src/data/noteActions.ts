import type { Id, Note } from '../types/models';
import { insertAt, newId, nowIso } from './helpers';
import { getData, update } from './store';

export function addNote(body = ''): Id {
  const stamp = nowIso();
  const note: Note = { id: newId(), body, pinned: false, createdAt: stamp, updatedAt: stamp };
  update((current) => ({ ...current, notes: [note, ...current.notes] }));
  return note.id;
}

export function updateNote(noteId: Id, body: string) {
  update((current) => ({
    ...current,
    notes: current.notes.map((note) => (note.id === noteId ? { ...note, body, updatedAt: nowIso() } : note)),
  }));
}

export function toggleNotePin(noteId: Id) {
  update((current) => ({
    ...current,
    notes: current.notes.map((note) => (note.id === noteId ? { ...note, pinned: !note.pinned } : note)),
  }));
}

export interface RemovedNote {
  note: Note;
  index: number;
}

export function deleteNote(noteId: Id): RemovedNote | undefined {
  const notes = getData().notes;
  const index = notes.findIndex((note) => note.id === noteId);
  if (index < 0) return undefined;
  const note = notes[index];
  update((current) => ({ ...current, notes: current.notes.filter((item) => item.id !== noteId) }));
  return { note, index };
}

export function restoreNote({ note, index }: RemovedNote) {
  update((current) =>
    current.notes.some((item) => item.id === note.id) ? current : { ...current, notes: insertAt(current.notes, note, index) },
  );
}
