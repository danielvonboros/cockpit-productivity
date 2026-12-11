import type { BookmarkFolder } from '../../types/models';
import { bookmarksContent } from '../../content/bookmarks';
import { Favicon } from './Favicon';
import { HexShape } from './HexShape';

// Ordner als Wabe mit bis zu vier kleinen Icons seines Inhalts
export function FolderHex({ folder, onOpen }: { folder: BookmarkFolder; onOpen: () => void }) {
  return (
    <button
      type="button"
      className="hex-node hex-node--folder"
      aria-label={bookmarksContent.board.folderLabel(folder.name, folder.items.length)}
      onClick={onOpen}
    >
      <HexShape />
      <span className="hex-folder__preview">
        {folder.items.slice(0, 4).map((item) => (
          <Favicon key={item.id + item.url} url={item.url} title={item.title} size="sm" />
        ))}
      </span>
      <span className="hex-node__title">{folder.name}</span>
    </button>
  );
}
