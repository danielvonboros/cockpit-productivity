import { useCallback, useImperativeHandle, useMemo, useRef, type Ref, type RefObject } from 'react';
import type { BookmarkFolder, BookmarkLink, BookmarkNode, Hex, Id } from '../../types/models';
import { bookmarksContent } from '../../content/bookmarks';
import { dropOutcome } from '../../data/bookmarkTree';
import { HEX_HEIGHT, HEX_WIDTH, hexEquals, hexKey, pointToHex } from '../../lib/hex';
import { FolderHex } from './FolderHex';
import { HexBadges } from './HexBadges';
import { HexOutline } from './HexShape';
import { LinkHex } from './LinkHex';
import { cellStyle, computeHexLayout, fitScale } from './hexLayout';
import { useHexDrag } from './useHexDrag';
import './hexBoard.css';

const content = bookmarksContent.board;

export interface HexBoardHandle {
  // Feld unter einem Punkt auf dem Bildschirm, für Links, die von außen hereingezogen werden
  hexAt: (clientX: number, clientY: number) => Hex;
}

interface HexBoardProps {
  nodes: BookmarkNode[];
  // Anordnen per Ziehen, freie Felder sichtbar, Knöpfe zum Bearbeiten und Entfernen
  editable?: boolean;
  // Nur oberste Ebene: Link auf Link ergibt einen Ordner
  canCreateFolders?: boolean;
  // Wie weit das sichtbare Raster über das äußerste Lesezeichen hinausreicht
  ghostRings?: number;
  // Auf diese Fläche einpassen (Vorschau in der Kachel)
  fit?: { width: number; height: number };
  // Feld unter einem Link, der gerade von außen hereingezogen wird
  highlight?: Hex;
  outsideRef?: RefObject<HTMLElement | null>;
  onOpenFolder?: (folder: BookmarkFolder) => void;
  onDrop?: (id: Id, target: Hex) => void;
  onDropOutside?: (id: Id) => void;
  onEdit?: (link: BookmarkLink) => void;
  onRemove?: (node: BookmarkNode) => void;
  ref?: Ref<HexBoardHandle>;
}

// Lesezeichen und Ordner auf einem Wabenraster, zentriert um ihre Gruppe
export function HexBoard({
  nodes, editable = false, canCreateFolders = false, ghostRings = 2, fit, highlight, outsideRef,
  onOpenFolder, onDrop, onDropOutside, onEdit, onRemove, ref,
}: HexBoardProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const layout = useMemo(() => computeHexLayout(nodes.map((node) => node.pos), editable, ghostRings), [nodes, editable, ghostRings]);
  const scale = fitScale(layout, fit);
  const place = (cell: Hex) => cellStyle(cell, layout);

  const hexAt = useCallback(
    (clientX: number, clientY: number) => {
      const rect = innerRef.current?.getBoundingClientRect();
      if (!rect) return { q: 0, r: 0 };
      return pointToHex((clientX - rect.left) / scale + layout.minX, (clientY - rect.top) / scale + layout.minY);
    },
    [layout, scale],
  );
  useImperativeHandle(ref, () => ({ hexAt }), [hexAt]);

  const { active, startDrag, onClickCapture } = useHexDrag({ editable, hexAt, outsideRef, onDrop, onDropOutside });
  const target = active ? active.target : highlight;
  const hit = target ? nodes.find((node) => node.id !== active?.id && hexEquals(node.pos, target)) : undefined;
  const outcome = active?.target ? dropOutcome(nodes, active.id, active.target, canCreateFolders) : undefined;
  const atOrigin = Boolean(active?.target && hexEquals(active.target, active.origin));

  const hitClass = (node: BookmarkNode) => {
    if (hit?.id !== node.id) return '';
    if (!active) return node.kind === 'folder' ? ' is-into' : '';
    return { move: '', swap: ' is-swap', folder: ' is-merge', into: ' is-into' }[outcome ?? 'move'];
  };

  // Kleiner Hinweis am Zeiger: was das Loslassen hier bewirkt
  const hint = (() => {
    if (!active) return undefined;
    if (active.outside) {
      const origin = place(active.origin);
      return {
        text: content.takeOut,
        style: { left: origin.left + HEX_WIDTH / 2 + active.dx / scale, top: origin.top + HEX_HEIGHT + active.dy / scale },
      };
    }
    if (!active.target || !outcome || atOrigin) return undefined;
    const cell = place(active.target);
    return { text: content.dropHints[outcome], style: { left: cell.left + HEX_WIDTH / 2, top: cell.top + HEX_HEIGHT - 2 } };
  })();

  return (
    <div
      className={`hex-board${editable ? ' is-editable' : ''}${active ? ' is-dragging' : ''}`}
      style={{ width: layout.width * scale, height: layout.height * scale }}
      onClickCapture={onClickCapture}
    >
      <div
        ref={innerRef}
        className="hex-board__inner"
        style={{ width: layout.width, height: layout.height, transform: scale === 1 ? undefined : `scale(${scale})` }}
      >
        {layout.ghosts.map((cell) => (
          <HexOutline key={hexKey(cell)} style={place(cell)} />
        ))}
        {active && <HexOutline style={place(active.origin)} className="is-origin" />}
        {target && !hit && !atOrigin && <HexOutline style={place(target)} className="is-target" />}

        {nodes.map((node) => {
          const isDragged = active?.id === node.id;
          return (
            <div
              key={node.id}
              className={`hex-slot${isDragged ? ' is-dragged' : ''}${hitClass(node)}`}
              style={{
                ...place(node.pos),
                transform: isDragged ? `translate(${active.dx / scale}px, ${active.dy / scale}px)` : undefined,
              }}
              onPointerDown={(event) => startDrag(event, node)}
            >
              {node.kind === 'link' ? <LinkHex link={node} /> : <FolderHex folder={node} onOpen={() => onOpenFolder?.(node)} />}
              {editable && <HexBadges node={node} onEdit={onEdit} onRemove={onRemove} />}
            </div>
          );
        })}

        {hint && (
          <span className="hex-hint" style={hint.style}>
            {hint.text}
          </span>
        )}
      </div>
    </div>
  );
}
