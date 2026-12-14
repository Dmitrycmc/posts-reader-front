export function sortByIdDescending<T extends { id: number }>(items: T[]): T[] {
  return [...items].sort((first, second) => second.id - first.id);
}
