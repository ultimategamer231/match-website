export const ALL = "All";

/** Items in one category, or every item for "All". Order is kept. */
export function filterByCategory<T extends { category: string }>(items: T[], category: string): T[] {
  return category === ALL ? items : items.filter((i) => i.category === category);
}

/** Sentence announced to screen readers after filtering. */
export function filterStatus(count: number, category: string, noun: [string, string]): string {
  const word = count === 1 ? noun[0] : noun[1];
  return category === ALL ? `Showing all ${count} ${word}.` : `Showing ${count} ${word} in ${category}.`;
}
