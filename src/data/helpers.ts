export const newId = () => crypto.randomUUID();
export const nowIso = () => new Date().toISOString();

export function insertAt<T>(items: T[], item: T, index: number): T[] {
  const next = [...items];
  next.splice(Math.min(Math.max(index, 0), next.length), 0, item);
  return next;
}
