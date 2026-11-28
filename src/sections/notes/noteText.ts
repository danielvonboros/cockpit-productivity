import type { Note } from '../../types/models';
import { notesContent } from '../../content/notes';

// Die erste nicht leere Zeile ist der Titel
export function noteTitle(note: Note): string {
  return note.body.split('\n').find((line) => line.trim())?.trim() ?? notesContent.emptyTitle;
}

export function noteSnippet(note: Note): string {
  const lines = note.body.split('\n').filter((line) => line.trim());
  return lines.slice(1).join(' · ');
}
