import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { BookmarkLink, BookmarkNode, Hex, Id } from '../../types/models';
import { bookmarksContent } from '../../content/bookmarks';
import { commonContent } from '../../content/common';
import { addBookmarkLink, dropBookmark } from '../../data/bookmarkActions';
import { countLinks } from '../../data/bookmarkTree';
import { hexEquals } from '../../lib/hex';
import { useToast } from '../../hooks/useToast';
import { Icon } from '../../components/icon/Icon';
import { HexBoard, type HexBoardHandle } from './HexBoard';
import { useUrlDrop } from './useUrlDrop';
import './bookmarkSpace.css';

const content = bookmarksContent.space;

interface BookmarkSpaceProps {
  nodes: BookmarkNode[];
  onClose: () => void;
  onOpenFolder: (folderId: Id, isNew?: boolean) => void;
  onAdd: () => void;
  onEdit: (link: BookmarkLink) => void;
  onRemove: (node: BookmarkNode) => void;
}

// Die erweiterte Lesezeichen-Kachel: alle Waben, per Ziehen angeordnet
export function BookmarkSpace({ nodes, onClose, onOpenFolder, onAdd, onEdit, onRemove }: BookmarkSpaceProps) {
  const toast = useToast();
  const board = useRef<HexBoardHandle>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const [dropCell, setDropCell] = useState<Hex>();

  useEffect(() => closeButton.current?.focus(), []);

  // Sind die Waben größer als der Bildschirm, öffnet sich der Raum in ihrer Mitte statt oben links
  useLayoutEffect(() => {
    const element = canvas.current;
    if (!element) return;
    element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2;
    element.scrollTop = (element.scrollHeight - element.clientHeight) / 2;
  }, []);

  const drop = useUrlDrop(
    (link, event) => {
      const created = addBookmarkLink(link.url, link.title ?? '', { at: board.current?.hexAt(event.clientX, event.clientY) });
      setDropCell(undefined);
      toast(bookmarksContent.toasts.added(created.title), { tone: 'success' });
    },
    (event) => {
      const cell = board.current?.hexAt(event.clientX, event.clientY);
      if (cell && !(dropCell && hexEquals(cell, dropCell))) setDropCell(cell);
    },
  );

  return createPortal(
    <div className="space-backdrop" onClick={onClose}>
      <div className="space" role="dialog" aria-modal="true" aria-label={bookmarksContent.label} onClick={(event) => event.stopPropagation()}>
        <header className="space__head">
          <h2 className="label">
            {bookmarksContent.label}
            <span className="tile__meta">{countLinks(nodes)}</span>
          </h2>
          <p className="space__hint">{content.hint}</p>
          <button type="button" className="btn btn--primary" aria-label={bookmarksContent.add} onClick={onAdd}>
            <Icon name="plus" size={16} />
            <span className="btn__text">{content.addButton}</span>
          </button>
          <button ref={closeButton} type="button" className="icon-btn" aria-label={commonContent.close} title={content.closeTitle} onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </header>

        <div ref={canvas} className={`space__canvas${drop.isOver ? ' is-drop' : ''}`} {...drop.handlers}>
          <div className="space__center">
            <HexBoard
              ref={board}
              nodes={nodes}
              editable
              canCreateFolders
              highlight={drop.isOver ? dropCell : undefined}
              onOpenFolder={(folder) => onOpenFolder(folder.id)}
              onDrop={(id, target) => {
                const created = dropBookmark(id, undefined, target);
                if (created) onOpenFolder(created, true);
              }}
              onEdit={onEdit}
              onRemove={onRemove}
            />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
