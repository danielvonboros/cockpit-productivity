// Läuft ohne Zusatzpaket: `yarn test` (Node führt TypeScript direkt aus)
import assert from 'node:assert/strict';
import test from 'node:test';
import { buildBriefing } from './briefing.ts';

const task = (id: string, extra: object = {}) => ({
  id,
  title: `Aufgabe ${id}`,
  list: 'today',
  done: false,
  steps: [],
  createdAt: '',
  updatedAt: '',
  ...extra,
});

const data = (tasks: object[], extra: object = {}) =>
  ({ tasks, stats: {}, ...extra }) as unknown as Parameters<typeof buildBriefing>[0];

test('zeigt nur offene Aufgaben von heute', () => {
  const briefing = buildBriefing(data([task('a'), task('b', { done: true }), task('c', { list: 'later' })]), '2026-11-28');
  assert.deepEqual(briefing.open.map((item) => item.id), ['a']);
});

test('der Fokus steht vorne, der Rest behält seine Reihenfolge', () => {
  const briefing = buildBriefing(data([task('a'), task('b'), task('c')], { focusTaskId: 'c' }), '2026-11-28');
  assert.deepEqual(briefing.open.map((item) => item.id), ['c', 'a', 'b']);
  assert.equal(briefing.open[0].isFocus, true);
});

test('zählt Schritte und nennt den nächsten offenen', () => {
  const steps = [
    { id: '1', title: 'Erster', done: true },
    { id: '2', title: 'Zweiter', done: false },
  ];
  const [item] = buildBriefing(data([task('a', { steps })]), '2026-11-28').open;
  assert.deepEqual([item.stepsDone, item.stepsTotal, item.nextStep], [1, 2, 'Zweiter']);
});

test('erledigte Aufgaben kommen aus der Statistik des Tages', () => {
  const stats = { '2026-11-28': { tasksDone: 3, focusMinutes: 0, sessions: 0 } };
  assert.equal(buildBriefing(data([], { stats }), '2026-11-28').doneToday, 3);
  assert.equal(buildBriefing(data([], { stats }), '2026-11-29').doneToday, 0);
});
