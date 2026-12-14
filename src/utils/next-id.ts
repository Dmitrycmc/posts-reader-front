// An id not used by any of the items: one above the largest.
export function nextId(items: { id: number }[]): number {
  return items.reduce((largest, item) => Math.max(largest, item.id), 0) + 1;
}
