// Props that make a clickable card behave like a toggle button for keyboard and
// screen-reader users. Returns nothing for cards that are display-only.
export function selectable(onSelect, selected) {
  if (!onSelect) return {};
  return {
    role: 'button',
    tabIndex: 0,
    'aria-pressed': !!selected,
    onClick: onSelect,
    onKeyDown: (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); // stop Space from scrolling the page
      if (!e.repeat) onSelect();
    },
  };
}
