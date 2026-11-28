import { useEffect, useRef, useState, type MouseEvent, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';
import type { BookmarkNode, Hex, Id } from '../../types/models';
import { hexEquals } from '../../lib/hex';

const DRAG_THRESHOLD = 6;

export interface HexDragState {
  id: Id;
  origin: Hex;
  startX: number;
  startY: number;
  dx: number;
  dy: number;
  moved: boolean;
  outside: boolean;
  target?: Hex;
}

interface HexDragOptions {
  editable: boolean;
  hexAt: (clientX: number, clientY: number) => Hex;
  // Wer beim Ziehen dieses Element verlässt, nimmt das Lesezeichen heraus (Ordner-Ansicht)
  outsideRef?: RefObject<HTMLElement | null>;
  onDrop?: (id: Id, target: Hex) => void;
  onDropOutside?: (id: Id) => void;
}

// Ziehen von Lesezeichen mit Maus oder Finger: merkt sich Start, Versatz und das Feld unter dem Zeiger
export function useHexDrag({ editable, hexAt, outsideRef, onDrop, onDropOutside }: HexDragOptions) {
  const [drag, setDrag] = useState<HexDragState | null>(null);
  // Die Fenster-Listener lesen den neuesten Stand von hier statt aus einer veralteten Closure
  const dragRef = useRef<HexDragState | null>(null);
  const suppressClick = useRef(false);

  const dragging = drag !== null;
  useEffect(() => {
    if (!dragging) return;

    const move = (event: PointerEvent) => {
      const current = dragRef.current;
      if (!current) return;
      const dx = event.clientX - current.startX;
      const dy = event.clientY - current.startY;
      const moved = current.moved || Math.hypot(dx, dy) > DRAG_THRESHOLD;
      if (!moved) return;
      const box = outsideRef?.current?.getBoundingClientRect();
      const outside = box
        ? event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom
        : false;
      const next = { ...current, dx, dy, moved, outside, target: outside ? undefined : hexAt(event.clientX, event.clientY) };
      dragRef.current = next;
      setDrag(next);
    };

    const end = (event: PointerEvent) => {
      const current = dragRef.current;
      dragRef.current = null;
      setDrag(null);
      if (!current?.moved || event.type === 'pointercancel') return;
      // Der Klick, der auf das Ziehen folgt, darf den Link nicht öffnen
      suppressClick.current = true;
      window.setTimeout(() => {
        suppressClick.current = false;
      }, 0);
      if (current.outside) onDropOutside?.(current.id);
      else if (current.target && !hexEquals(current.target, current.origin)) onDrop?.(current.id, current.target);
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', end);
      window.removeEventListener('pointercancel', end);
    };
  }, [dragging, hexAt, outsideRef, onDrop, onDropOutside]);

  const startDrag = (event: ReactPointerEvent, node: BookmarkNode) => {
    if (!editable || event.button !== 0 || (event.target as Element).closest('.hex-badge')) return;
    // Mit der Maus beim Ziehen keinen Text markieren; Klicks kommen trotzdem durch
    if (event.pointerType === 'mouse') event.preventDefault();
    const next: HexDragState = {
      id: node.id, origin: node.pos, startX: event.clientX, startY: event.clientY, dx: 0, dy: 0, moved: false, outside: false,
    };
    dragRef.current = next;
    setDrag(next);
  };

  const onClickCapture = (event: MouseEvent) => {
    if (!suppressClick.current) return;
    event.preventDefault();
    event.stopPropagation();
  };

  // Erst nach einer echten Bewegung gilt es als Ziehen
  return { active: drag?.moved ? drag : null, startDrag, onClickCapture };
}
