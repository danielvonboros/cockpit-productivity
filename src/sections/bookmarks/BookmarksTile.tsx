import { useEffect, useRef, useState } from 'react';
import type { BookmarkNode, Id } from '../../types/models';
import { bookmarksContent } from '../../content/bookmarks';
import { commonContent } from '../../content/common';
import { addBookmarkLink, deleteBookmarkLink, dissolveBookmarkFolder, replaceBookmarks } from '../../data/bookmarkActions';
import { countLinks, findFolder } from '../../data/bookmarkTree';
import { getData, useAppData } from '../../data/store';
import { normalizeUrl } from '../../lib/links';
import { useToast } from '../../hooks/useToast';
import { Icon } from '../../components/icon/Icon';
import { Tile } from '../../components/tile/Tile';
import { BookmarkSheet, type SheetState } from './BookmarkSheet';
import { BookmarkSpace } from './BookmarkSpace';
import { FolderView } from './FolderView';
import { HexBoard } from './HexBoard';
import { useElementSize } from './useElementSize';
import { useUrlDrop } from './useUrlDrop';
import './bookmarksTile.css';

const isTextField = (target: EventTarget | null) =>
  target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));

// Die Kachel zeigt die Waben eingepasst als Vorschau; ein Klick öffnet den Lesezeichen-Raum zum Anordnen.
// Ordner öffnen sich über beidem.
export function BookmarksTile() {
  const data = useAppData();
  const toast = useToast();
  const preview = useRef<HTMLDivElement>(null);
  const previewSize = useElementSize(preview);
  const [spaceOpen, setSpaceOpen] = useState(false);
  const [openFolder, setOpenFolder] = useState<{ id: Id; isNew: boolean } | null>(null);
  const [sheet, setSheet] = useState<SheetState | null>(null);

  const nodes = data.bookmarks;
  const folder = findFolder(nodes, openFolder?.id);
  const count = countLinks(nodes);

  // Escape schließt nur die oberste Ebene
  useEffect(() => {
    if (!spaceOpen && !folder && !sheet) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (sheet) setSheet(null);
      else if (folder) setOpenFolder(null);
      else setSpaceOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [spaceOpen, folder, sheet]);

  // ⌘V mit einer Adresse in der Zwischenablage legt sie im offenen Raum oder Ordner an
  useEffect(() => {
    if ((!spaceOpen && !folder) || sheet) return;
    const onPaste = (event: ClipboardEvent) => {
      if (isTextField(event.target)) return;
      const url = normalizeUrl(event.clipboardData?.getData('text/plain') ?? '');
      if (!url) return;
      event.preventDefault();
      const created = addBookmarkLink(url, '', { folderId: folder?.id });
      toast(bookmarksContent.toasts.pasted(created.title), { tone: 'success' });
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, [spaceOpen, folder, sheet, toast]);

  const tileDrop = useUrlDrop((link) => {
    const created = addBookmarkLink(link.url, link.title ?? '');
    toast(bookmarksContent.toasts.added(created.title), { tone: 'success' });
  });

  const remove = (node: BookmarkNode) => {
    const before = getData().bookmarks;
    if (node.kind === 'link') deleteBookmarkLink(node.id);
    else dissolveBookmarkFolder(node.id);
    toast(node.kind === 'link' ? bookmarksContent.toasts.removed(node.title) : bookmarksContent.toasts.dissolved(node.name), {
      action: { label: commonContent.undo, run: () => replaceBookmarks(before) },
    });
  };

  return (
    <>
      <Tile
        label={bookmarksContent.label}
        meta={count}
        className="tile--bookmarks"
        actions={
          <>
            <button type="button" className="icon-btn" aria-label={bookmarksContent.add} title={bookmarksContent.addTitle} onClick={() => setSheet({ mode: 'add' })}>
              <Icon name="plus" size={16} />
            </button>
            <button type="button" className="icon-btn" aria-label={bookmarksContent.openSpace} title={bookmarksContent.openSpaceTitle} onClick={() => setSpaceOpen(true)}>
              <Icon name="expand" size={15} />
            </button>
          </>
        }
      >
        <div
          ref={preview}
          className={`bm-preview${tileDrop.isOver ? ' is-drop' : ''}`}
          onClick={(event) => {
            // Nur der leere Hintergrund öffnet den Raum; Links und Ordner tun ihr Eigenes
            if (!(event.target as Element).closest('.hex-node')) setSpaceOpen(true);
          }}
          {...tileDrop.handlers}
        >
          {nodes.length > 0 ? (
            <HexBoard nodes={nodes} fit={previewSize} onOpenFolder={(item) => setOpenFolder({ id: item.id, isNew: false })} />
          ) : (
            <p className="empty">{bookmarksContent.empty}</p>
          )}
          <span className="bm-preview__hint">{tileDrop.isOver ? bookmarksContent.dropHint : bookmarksContent.previewHint}</span>
        </div>
      </Tile>

      {spaceOpen && (
        <BookmarkSpace
          nodes={nodes}
          onClose={() => setSpaceOpen(false)}
          onOpenFolder={(id, isNew = false) => setOpenFolder({ id, isNew })}
          onAdd={() => setSheet({ mode: 'add' })}
          onEdit={(link) => setSheet({ mode: 'edit', link })}
          onRemove={remove}
        />
      )}
      {folder && (
        <FolderView
          folder={folder}
          isNew={openFolder?.isNew ?? false}
          onClose={() => setOpenFolder(null)}
          onAdd={() => setSheet({ mode: 'add', folderId: folder.id, folderName: folder.name })}
          onEdit={(link) => setSheet({ mode: 'edit', link })}
          onRemove={remove}
        />
      )}
      {sheet && <BookmarkSheet state={sheet} onClose={() => setSheet(null)} />}
    </>
  );
}
