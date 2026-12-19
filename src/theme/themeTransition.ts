import { ThemePreset, applyThemePresetToDocument } from './presets';

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (updateCallback: () => void) => ViewTransitionLike;
};

let fallbackTimerId: number | null = null;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Applies a theme preset with a smooth circular View Transitions reveal expanding
 * from the clicked preset tile coordinates (or a lightweight 260ms CSS fallback).
 * Respects `prefers-reduced-motion: reduce`.
 */
export function transitionThemePreset(
  preset: ThemePreset,
  commitReactState: () => void,
  origin?: { x: number; y: number }
): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    commitReactState();
    return;
  }

  const applyNow = () => {
    applyThemePresetToDocument(preset);
    commitReactState();
  };

  if (prefersReducedMotion()) {
    applyNow();
    return;
  }

  const doc = document as DocumentWithViewTransition;
  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? window.innerHeight / 2;

  if (typeof doc.startViewTransition === 'function') {
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    try {
      const transition = doc.startViewTransition(() => {
        applyNow();
      });

      void transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 380,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // Graceful no-op if transition is interrupted
        });
      return;
    } catch {
      // Fall through to lightweight CSS fallback
    }
  }

  // Fallback for browsers without View Transitions API (260ms ease-out)
  const root = document.documentElement;
  root.classList.add('theme-transitioning');
  applyNow();

  if (fallbackTimerId !== null) {
    window.clearTimeout(fallbackTimerId);
  }
  fallbackTimerId = window.setTimeout(() => {
    root.classList.remove('theme-transitioning');
    fallbackTimerId = null;
  }, 280);
}
