/** The paper color of one cut-out letter; stacked lines start on different colors. */
export function scrapClass(row: number, index: number): string {
  return `scrap-${(row * 2 + index * 3) % 5}`;
}
