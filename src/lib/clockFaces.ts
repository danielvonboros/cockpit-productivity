import type { ClockFace } from '../types/models';

export const CLOCK_FACES: ClockFace[] = ['flip', 'nova', 'uno'];

export function isClockFace(value: unknown): value is ClockFace {
  return CLOCK_FACES.includes(value as ClockFace);
}
