/**
 * Tracks the pointer inside a card and exposes its position as CSS custom
 * properties, so a spotlight can be painted without re-rendering React.
 */
export function useSpotlight() {
  function onPointerMove(event) {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return { onPointerMove };
}
