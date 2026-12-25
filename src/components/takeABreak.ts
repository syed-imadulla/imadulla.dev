const EVENT = 'take-a-break';

/** Opens the game over the current page, from anywhere on the site. */
export const takeABreak = () => window.dispatchEvent(new Event(EVENT));

export function onTakeABreak(open: () => void) {
  window.addEventListener(EVENT, open);
  return () => window.removeEventListener(EVENT, open);
}
