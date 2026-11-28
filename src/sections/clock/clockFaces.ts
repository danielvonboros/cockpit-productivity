import type { ComponentType } from 'react';
import type { ClockFace } from '../../types/models';
import { FlipClock } from './FlipClock';
import { NovaClock } from './NovaClock';
import { UnoClock } from './UnoClock';

// Welcher Baustein hinter welchem Zifferblatt steckt
export const CLOCK_FACE_COMPONENTS: Record<ClockFace, ComponentType<{ date: Date }>> = {
  flip: FlipClock,
  nova: NovaClock,
  uno: UnoClock,
};
