import type { BookmarkLink, BookmarkNode, Hex, Id } from '../types/models';
import { titleFromUrl } from '../lib/links';
import {
  dissolveFolder, dropNode, moveOutOfFolder, placeLink, removeLink, renameFolder, updateLink,
} from './bookmarkTree';
import { newId } from './helpers';
import { update } from './store';

function updateBookmarks(change: (nodes: BookmarkNode[]) => BookmarkNode[]) {
  update((current) => ({ ...current, bookmarks: change(current.bookmarks) }));
}

export function addBookmarkLink(url: string, title: string, options: { folderId?: Id; at?: Hex } = {}): BookmarkLink {
  const link: BookmarkLink = { kind: 'link', id: newId(), title: title.trim() || titleFromUrl(url), url, pos: { q: 0, r: 0 } };
  updateBookmarks((nodes) => placeLink(nodes, link, options));
  return link;
}

// Ziehen und Ablegen innerhalb eines Behälters; gibt die Id eines gerade entstandenen Ordners zurück
export function dropBookmark(id: Id, folderId: Id | undefined, target: Hex): Id | undefined {
  let created: Id | undefined;
  updateBookmarks((nodes) => {
    const result = dropNode(nodes, id, folderId, target, newId);
    created = result.createdFolderId;
    return result.nodes;
  });
  return created;
}

export function moveBookmarkOut(folderId: Id, linkId: Id) {
  updateBookmarks((nodes) => moveOutOfFolder(nodes, folderId, linkId));
}

export function deleteBookmarkLink(linkId: Id) {
  updateBookmarks((nodes) => removeLink(nodes, linkId));
}

export function dissolveBookmarkFolder(folderId: Id) {
  updateBookmarks((nodes) => dissolveFolder(nodes, folderId));
}

export function updateBookmarkLink(linkId: Id, patch: Pick<BookmarkLink, 'title' | 'url'>) {
  updateBookmarks((nodes) => updateLink(nodes, linkId, patch));
}

export function renameBookmarkFolder(folderId: Id, name: string) {
  if (!name.trim()) return;
  updateBookmarks((nodes) => renameFolder(nodes, folderId, name.trim()));
}

// Rückgängig für Lesezeichen: einen früheren Stand zurücklegen
export function replaceBookmarks(nodes: BookmarkNode[]) {
  updateBookmarks(() => nodes);
}
