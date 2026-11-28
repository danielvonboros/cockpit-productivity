import { useRef } from 'react';
import { createPortal } from 'react-dom';
import type { BookmarkFolder, BookmarkLink, BookmarkNode } from '../../types/models';
import { bookmarksContent } from '../../content/bookmarks';
import { addBookmarkLink, dropBookmark, moveBookmarkOut, renameBookmarkFolder } from '../../data/bookmarkActions';
import { useToast } from '../../hooks/useToast';
import { Icon } from '../../components/icon/Icon';
import { HexBoard, type HexBoardHandle } from './HexBoard';
import { useUrlDrop } from './useUrlDrop';
import './folderView.css';

const content = bookmarksContent.folder;

interface FolderViewProps {
  folder: BookmarkFolder;
  // Gerade entstanden, weil ein Lesezeichen auf ein anderes gezogen wurde: gleich benennen
  isNew: boolean;
  onClose: () => void;
  onAdd: () => void;
  onEdit: (link: BookmarkLink) => void;
  onRemove: (node: BookmarkNode) => void;
}

// Ein geöffneter Ordner wie auf dem iPhone; über den Rand ziehen nimmt ein Lesezeichen heraus
export function FolderView({ folder, isNew, onClose, onAdd, onEdit, onRemove }: FolderViewProps) {
  const toast = useToast();
  const panel = useRef<HTMLDivElement>(null);
  const board = useRef<HexBoardHandle>(null);

  const drop = useUrlDrop((link, event) => {
    const created = addBookmarkLink(link.url, link.title ?? '', { folderId: folder.id, at: board.current?.hexAt(event.clientX, event.clientY) });
    toast(bookmarksContent.toasts.addedToFolder(created.title, folder.name), { tone: 'success' });
  });

  return createPortal(
    <div className="folder-backdrop" onClick={onClose}>
      <div
        ref={panel}
        className={`folder${drop.isOver ? ' is-drop' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={content.label(folder.name)}
        onClick={(event) => event.stopPropagation()}
        {...drop.handlers}
      >
        <header className="folder__head">
          <input
            key={folder.id}
            className="folder__name"
            defaultValue={folder.name}
            aria-label={content.nameLabel}
            autoFocus={isNew}
            onFocus={(event) => isNew && event.currentTarget.select()}
            onBlur={(event) => renameBookmarkFolder(folder.id, event.target.value)}
            onKeyDown={(event) => event.key === 'Enter' && event.currentTarget.blur()}
          />
          <span className="folder__count">{content.count(folder.items.length)}</span>
          <button type="button" className="icon-btn" aria-label={content.add} title={content.addTitle} onClick={onAdd}>
            <Icon name="plus" size={16} />
          </button>
          <button type="button" className="icon-btn" aria-label={content.close} title={content.closeTitle} onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        </header>

        <div className="folder__body">
          <HexBoard
            ref={board}
            nodes={folder.items}
            editable
            ghostRings={1}
            outsideRef={panel}
            onDrop={(id, target) => dropBookmark(id, folder.id, target)}
            onDropOutside={(id) => {
              const last = folder.items.length === 1;
              moveBookmarkOut(folder.id, id);
              toast(last ? bookmarksContent.toasts.folderGone : bookmarksContent.toasts.takenOut);
              onClose();
            }}
            onEdit={onEdit}
            onRemove={onRemove}
          />
        </div>
        <p className="folder__hint">{content.hint}</p>
      </div>
    </div>,
    document.body,
  );
}
