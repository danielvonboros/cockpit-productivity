import { useCallback, useEffect, useRef, useState } from 'react';
import type { Note } from '../../types/models';
import { notesContent } from '../../content/notes';
import { toggleNotePin, updateNote } from '../../data/noteActions';
import { formatRelativeStamp } from '../../lib/dates';
import { Icon } from '../../components/icon/Icon';

const SAVE_DELAY_MS = 400;
const content = notesContent.editor;

interface NoteEditorProps {
  note: Note;
  now: number;
  onClose: (body: string) => void;
  onDelete: () => void;
}

// Speichert beim Tippen; noch nicht gespeicherter Text wird beim Schließen, Aushängen und Verlassen des Tabs gesichert
export function NoteEditor({ note, now, onClose, onDelete }: NoteEditorProps) {
  const [body, setBody] = useState(note.body);
  const [saving, setSaving] = useState(false);
  const pending = useRef<string | null>(null);
  const timer = useRef(0);

  const flush = useCallback(() => {
    window.clearTimeout(timer.current);
    if (pending.current === null) return;
    updateNote(note.id, pending.current);
    pending.current = null;
    setSaving(false);
  }, [note.id]);

  useEffect(() => {
    window.addEventListener('pagehide', flush);
    return () => {
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [flush]);

  const change = (value: string) => {
    setBody(value);
    setSaving(true);
    pending.current = value;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(flush, SAVE_DELAY_MS);
  };

  const close = () => {
    flush();
    onClose(body);
  };

  return (
    <div className="note-editor">
      <div className="note-editor__bar">
        <button type="button" className="icon-btn" aria-label={content.back} title={content.backTitle} onClick={close}>
          <Icon name="chevronLeft" size={16} />
        </button>
        <span className="note-editor__stamp mono">
          {saving ? content.saving : content.saved(formatRelativeStamp(note.updatedAt, new Date(now)))}
        </span>
        <button
          type="button"
          className={`icon-btn${note.pinned ? ' is-active' : ''}`}
          aria-pressed={note.pinned}
          aria-label={content.pin}
          title={content.pin}
          onClick={() => toggleNotePin(note.id)}
        >
          <Icon name="pin" size={15} />
        </button>
        <button type="button" className="icon-btn" aria-label={content.delete} title={content.deleteTitle} onClick={onDelete}>
          <Icon name="trash" size={15} />
        </button>
      </div>
      <textarea
        className="note-editor__text"
        value={body}
        onChange={(event) => change(event.target.value)}
        onBlur={flush}
        onKeyDown={(event) => event.key === 'Escape' && close()}
        placeholder={content.placeholder}
        aria-label={content.label}
        autoFocus
      />
    </div>
  );
}
