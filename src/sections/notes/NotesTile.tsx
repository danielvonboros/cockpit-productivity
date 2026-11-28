import { useState } from 'react';
import type { Id } from '../../types/models';
import { commonContent } from '../../content/common';
import { notesContent } from '../../content/notes';
import { addNote, deleteNote, restoreNote } from '../../data/noteActions';
import { useAppData } from '../../data/store';
import { formatRelativeStamp } from '../../lib/dates';
import { useNow } from '../../hooks/useNow';
import { useToast } from '../../hooks/useToast';
import { Icon } from '../../components/icon/Icon';
import { Tile } from '../../components/tile/Tile';
import { NoteEditor } from './NoteEditor';
import { noteSnippet, noteTitle } from './noteText';
import './notes.css';

// Ab so vielen Notizen erscheint das Suchfeld
const SEARCH_FROM = 5;

export function NotesTile() {
  const data = useAppData();
  const toast = useToast();
  const now = useNow(60_000);
  const [openId, setOpenId] = useState<Id | null>(null);
  const [query, setQuery] = useState('');
  const [capture, setCapture] = useState('');

  const openNote = data.notes.find((note) => note.id === openId);

  const remove = (noteId: Id, silent = false) => {
    const removed = deleteNote(noteId);
    setOpenId(null);
    if (removed && !silent) {
      toast(notesContent.deletedToast, { action: { label: commonContent.undo, run: () => restoreNote(removed) } });
    }
  };

  if (openNote) {
    return (
      <Tile label={notesContent.label} className="tile--notes">
        <NoteEditor
          key={openNote.id}
          note={openNote}
          now={now}
          // Eine leer gebliebene Notiz verschwindet beim Schließen wieder
          onClose={(body) => (body.trim() ? setOpenId(null) : remove(openNote.id, true))}
          onDelete={() => remove(openNote.id)}
        />
      </Tile>
    );
  }

  const needle = query.trim().toLowerCase();
  const notes = [...data.notes]
    .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt.localeCompare(a.updatedAt))
    .filter((note) => !needle || note.body.toLowerCase().includes(needle));

  return (
    <Tile
      label={notesContent.label}
      meta={data.notes.length}
      className="tile--notes"
      actions={
        <button type="button" className="icon-btn" aria-label={notesContent.newNote} title={notesContent.newNote} onClick={() => setOpenId(addNote())}>
          <Icon name="plus" size={16} />
        </button>
      }
    >
      {data.notes.length >= SEARCH_FROM && (
        <label className="search">
          <Icon name="search" size={15} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={notesContent.searchPlaceholder} />
        </label>
      )}

      <ul className="list scroll">
        {notes.map((note) => (
          <li key={note.id}>
            <button type="button" className="card note-card" onClick={() => setOpenId(note.id)}>
              <span className="note-card__title">
                {note.pinned && <Icon name="pin" size={13} />}
                <span>{noteTitle(note)}</span>
              </span>
              {noteSnippet(note) && <span className="note-card__snippet">{noteSnippet(note)}</span>}
              <span className="note-card__stamp mono">{formatRelativeStamp(note.updatedAt, new Date(now))}</span>
            </button>
          </li>
        ))}
        {notes.length === 0 && <li className="empty">{needle ? notesContent.nothingFound : notesContent.empty}</li>}
      </ul>

      <form
        className="add-row"
        onSubmit={(event) => {
          event.preventDefault();
          if (!capture.trim()) return;
          addNote(capture.trim());
          setCapture('');
          toast(notesContent.capture.toast);
        }}
      >
        <input
          className="add-row__input"
          value={capture}
          onChange={(event) => setCapture(event.target.value)}
          placeholder={notesContent.capture.placeholder}
          aria-label={notesContent.capture.label}
        />
        <button type="submit" className="icon-btn icon-btn--strong" aria-label={notesContent.capture.submit}>
          <Icon name="plus" size={16} />
        </button>
      </form>
    </Tile>
  );
}
