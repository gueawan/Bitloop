/**
 * Reference-counted body scroll lock for stacked modals, bottom sheets, and folder popups.
 * Measures actual viewport width delta after locking so it works seamlessly with
 * `scrollbar-gutter: stable` (0px delta -> 0px extra padding) AND fallback browsers
 * without `scrollbar-gutter` (exact scrollbar width compensation -> 0px horizontal shift).
 */
let activeLocks = 0;
let savedBodyOverflow = '';
let savedHtmlOverflow = '';
let savedBodyPaddingRight = '';

export function acquireBodyScrollLock(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return () => {};
  }

  if (activeLocks === 0) {
    const html = document.documentElement;
    const body = document.body;

    savedHtmlOverflow = html.style.overflow;
    savedBodyOverflow = body.style.overflow;
    savedBodyPaddingRight = body.style.paddingRight;

    const widthBefore = html.clientWidth;
    const computedBodyPadRight =
      parseFloat(window.getComputedStyle(body).paddingRight) || 0;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';

    const widthAfter = html.clientWidth;
    const delta = widthAfter - widthBefore;
    if (delta > 0) {
      body.style.paddingRight = `${computedBodyPadRight + delta}px`;
    }
  }

  activeLocks += 1;
  let released = false;

  return () => {
    if (released) return;
    released = true;
    activeLocks = Math.max(0, activeLocks - 1);
    if (activeLocks === 0 && typeof document !== 'undefined') {
      document.documentElement.style.overflow = savedHtmlOverflow;
      document.body.style.overflow = savedBodyOverflow;
      document.body.style.paddingRight = savedBodyPaddingRight;
    }
  };
}
