import { useState } from 'react';
import { createPortal } from 'react-dom';
import type { BookmarkLink, Id } from '../../types/models';
import { bookmarksContent } from '../../content/bookmarks';
import { commonContent } from '../../content/common';
import { addBookmarkLink, updateBookmarkLink } from '../../data/bookmarkActions';
import { normalizeUrl, titleFromUrl } from '../../lib/links';
import './bookmarkSheet.css';

const content = bookmarksContent.sheet;

export type SheetState = { mode: 'add'; folderId?: Id; folderName?: string } | { mode: 'edit'; link: BookmarkLink };

// Kleiner Dialog: Lesezeichen per Adresse anlegen oder ein vorhandenes bearbeiten
export function BookmarkSheet({ state, onClose }: { state: SheetState; onClose: () => void }) {
  const editing = state.mode === 'edit' ? state.link : undefined;
  const [url, setUrl] = useState(editing?.url ?? '');
  const [title, setTitle] = useState(editing?.title ?? '');
  const [error, setError] = useState('');

  const folderName = state.mode === 'add' ? state.folderName : undefined;
  const heading = editing ? content.editHeading : folderName ? content.addToFolderHeading(folderName) : content.addHeading;

  return createPortal(
    <div className="sheet-backdrop" onClick={onClose}>
      <form
        className="sheet"
        aria-label={heading}
        onClick={(event) => event.stopPropagation()}
        onSubmit={(event) => {
          event.preventDefault();
          const normalized = normalizeUrl(url);
          if (!normalized) {
            setError(content.invalidUrl);
            return;
          }
          if (editing) updateBookmarkLink(editing.id, { url: normalized, title: title.trim() || titleFromUrl(normalized) });
          else addBookmarkLink(normalized, title, { folderId: state.mode === 'add' ? state.folderId : undefined });
          onClose();
        }}
      >
        <h2 className="label">{heading}</h2>
        <input
          className="field"
          value={url}
          onChange={(event) => {
            setUrl(event.target.value);
            setError('');
          }}
          placeholder={content.urlPlaceholder}
          aria-label={content.urlLabel}
          aria-invalid={Boolean(error)}
          autoFocus
        />
        <input
          className="field"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder={content.namePlaceholder}
          aria-label={content.nameLabel}
        />
        {error && <p className="form-error">{error}</p>}
        {!editing && <p className="hint">{content.hint}</p>}
        <div className="sheet__actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            {commonContent.cancel}
          </button>
          <button type="submit" className="btn btn--primary">
            {commonContent.save}
          </button>
        </div>
      </form>
    </div>,
    document.body,
  );
}
