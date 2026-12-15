type Orderable = { id: string; box: number; createdAt: string };

function compareText(a: string, b: string): number {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

/** Lowest box first, then oldest, then id so the order never varies. */
export function orderForStudy<T extends Orderable>(cards: T[]): T[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      // Timestamps from the database share one format, so text order is time order.
      compareText(a.createdAt, b.createdAt) ||
      compareText(a.id, b.id),
  );
}
