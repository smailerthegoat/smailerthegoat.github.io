// Browser-side: reorder a grid so a domain's pinned projects come first, in
// their pinned order. `defaultOrder` is the cards as first rendered; the sort is
// stable, so every unpinned card keeps its default position relative to the others.
export function orderCards(grid: HTMLElement, defaultOrder: HTMLElement[], pinned: string[] = []): HTMLElement[] {
  const rank = (card: HTMLElement) => {
    const i = pinned.indexOf(card.dataset.id ?? '');
    return i === -1 ? pinned.length : i;
  };
  const sorted = [...defaultOrder].sort((a, b) => rank(a) - rank(b));
  grid.append(...sorted);
  return sorted;
}

export function readPinned(grid: HTMLElement | null): Record<string, string[]> {
  try {
    return JSON.parse(grid?.dataset.pinned ?? '{}');
  } catch {
    return {};
  }
}
