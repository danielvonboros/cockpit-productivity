import type { BookmarkLink, BookmarkNode } from '../../types/models';
import { bookmarksContent } from '../../content/bookmarks';
import { Icon } from '../../components/icon/Icon';

const content = bookmarksContent.board;

interface HexBadgesProps {
  node: BookmarkNode;
  onEdit?: (link: BookmarkLink) => void;
  onRemove?: (node: BookmarkNode) => void;
}

// Kleine Knöpfe an einer Wabe: entfernen und, bei Links, bearbeiten
export function HexBadges({ node, onEdit, onRemove }: HexBadgesProps) {
  return (
    <span className="hex-badges">
      <button
        type="button"
        className="hex-badge hex-badge--remove"
        aria-label={node.kind === 'link' ? content.removeLink(node.title) : content.dissolveFolder(node.name)}
        title={node.kind === 'link' ? content.removeLinkTitle : content.dissolveFolderTitle}
        onClick={() => onRemove?.(node)}
      >
        <Icon name="close" size={11} />
      </button>
      {node.kind === 'link' && (
        <button
          type="button"
          className="hex-badge hex-badge--edit"
          aria-label={content.editLink(node.title)}
          title={content.editLinkTitle}
          onClick={() => onEdit?.(node)}
        >
          <Icon name="pencil" size={11} />
        </button>
      )}
    </span>
  );
}
