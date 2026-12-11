import type { BookmarkLink } from '../../types/models';
import { bookmarksContent } from '../../content/bookmarks';
import { hostOf } from '../../lib/links';
import { Favicon } from './Favicon';
import { HexShape } from './HexShape';

export function LinkHex({ link }: { link: BookmarkLink }) {
  return (
    <a
      className="hex-node"
      href={link.url}
      target="_blank"
      rel="noreferrer"
      draggable={false}
      title={bookmarksContent.board.linkTitle(link.title, hostOf(link.url))}
    >
      <HexShape />
      <Favicon key={link.url} url={link.url} title={link.title} />
      <span className="hex-node__title">{link.title}</span>
    </a>
  );
}
