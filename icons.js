// Minimal hand-drawn icon set (stroke style, 20x20 viewBox) — no external icon library needed.
function svg(paths, extra = '') {
  return `<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" ${extra}>${paths}</svg>`;
}

export const icons = {
  check: svg('<path d="M4 10.5l4 4 8-9"/>'),
  x: svg('<path d="M5 5l10 10M15 5L5 15"/>'),
  lock: svg('<rect x="4.5" y="9" width="11" height="8" rx="1.5"/><path d="M6.5 9V6.5a3.5 3.5 0 0 1 7 0V9"/>'),
  play: svg('<path d="M6.5 4.5l9 5.5-9 5.5z"/>'),
  trophy: svg('<path d="M6 4h8v4a4 4 0 0 1-8 0V4z"/><path d="M6 5H3.5A1.5 1.5 0 0 0 3.5 8H6M14 5h2.5a1.5 1.5 0 0 1 0 3H14M8.5 12v2.5M10 16.5h-3M10 16.5h3M10 16.5v-2"/>'),
  message: svg('<path d="M3 4.5h14v9H8l-3.5 3v-3H3z"/>'),
  logout: svg('<path d="M8 4H4.5A1.5 1.5 0 0 0 3 5.5v9A1.5 1.5 0 0 0 4.5 16H8M13 13l4-4-4-4M17 9H7"/>'),
  share: svg('<circle cx="15" cy="4.5" r="2"/><circle cx="5" cy="10" r="2"/><circle cx="15" cy="15.5" r="2"/><path d="M6.8 9l6.4-3.5M6.8 11l6.4 3.5"/>'),
  copy: svg('<rect x="7.5" y="7.5" width="9" height="9" rx="1.5"/><path d="M4.5 12.5h-1a1.5 1.5 0 0 1-1.5-1.5v-7A1.5 1.5 0 0 1 3.5 2.5h7A1.5 1.5 0 0 1 12 4v1"/>'),
  send: svg('<path d="M17 3L3 9.5l6 2.5 2 6L17 3z"/><path d="M9 12l4-5"/>'),
  sparkles: svg('<path d="M10 3l1.2 3.8L15 8l-3.8 1.2L10 13l-1.2-3.8L5 8l3.8-1.2z"/><path d="M15.5 13l.6 1.9L18 15.5l-1.9.6-.6 1.9-.6-1.9-1.9-.6 1.9-.6z"/>'),
  volume: svg('<path d="M3 7.5h3l4.5-3.5v12L6 12.5H3z"/><path d="M13.5 7a4 4 0 0 1 0 6"/><path d="M16 5a7 7 0 0 1 0 10"/>'),
  volumeOff: svg('<path d="M3 7.5h3l4.5-3.5v12L6 12.5H3z"/><path d="M14 7.5l4 5M18 7.5l-4 5"/>'),
};
