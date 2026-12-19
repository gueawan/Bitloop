import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FolderOriginRect } from '../models/types';
import {
  computeFolderSlotGeometry,
  evaluateFolderFlightFrame,
  FOLDER_CLOSE_SPRING,
  FOLDER_OPEN_SPRING,
  FOLDER_OPEN_STAGGER_MS,
  FOLDER_REDUCED_DURATION_MS,
  FolderSlotGeometry,
  FolderSpringState,
  stepDampedSpring,
} from '../utils/folderMotion';
import { acquireBodyScrollLock } from '../utils/scrollLock';
import {
  triggerFolderCloseFeedback,
  triggerFolderOpenFeedback,
} from '../services/audioHapticService';

export type FolderPopupPhase = 'closed' | 'opening' | 'open' | 'closing';

export interface FolderPopupProps {
  isOpen: boolean;
  onClose: () => void;
  originRect?: FolderOriginRect | null;
  getOriginRect?: () => FolderOriginRect | null;
  onFlightStateChange?: (ejected: boolean) => void;
  closeOnEscape?: boolean;
  soundEnabled?: boolean;
  hapticsEnabled?: boolean;
  ariaLabelledBy?: string;
  ariaLabel?: string;
  testId?: string;
  maxWidthClass?: string;
  zIndexClass?: string;
  children: React.ReactNode;
}

const TOUCHDOWN_PROGRESS_THRESHOLD = 0.06;

function isReducedMotionActive(): boolean {
  if (typeof window === 'undefined') return false;
  if (document.documentElement.getAttribute('data-reduce-motion') === 'true') {
    return true;
  }
  return Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Portal-mounted 3D Folder Popup driven by a single continuous GPU-composited
 * damped harmonic spring directly on the real modal card.
 * Zero proxy layer, zero white flash, mid-flight reversible, and zero lingering
 * transform locks once settled.
 */
export const FolderPopup: React.FC<FolderPopupProps> = ({
  isOpen,
  onClose,
  originRect = null,
  getOriginRect,
  onFlightStateChange,
  closeOnEscape = true,
  soundEnabled = true,
  hapticsEnabled = true,
  ariaLabelledBy,
  ariaLabel,
  testId,
  maxWidthClass = 'max-w-[720px]',
  zIndexClass = 'z-40',
  children,
}) => {
  const [phase, setPhase] = useState<FolderPopupPhase>(() =>
    isOpen ? 'opening' : 'closed'
  );

  const scrimRef = useRef<HTMLDivElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const paperRef = useRef<HTMLDivElement | null>(null);

  const savedOriginRef = useRef<FolderOriginRect | null>(originRect);
  const lastGeometryRef = useRef<FolderSlotGeometry>({
    dx: 0,
    dy: 20,
    sx: 0.92,
    sy: 0.92,
    hasOrigin: false,
  });
  const springStateRef = useRef<FolderSpringState>({ value: 0, velocity: 0 });
  const rafIdRef = useRef<number | null>(null);
  const wasOpenRef = useRef(false);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const getOriginRectRef = useRef(getOriginRect);
  const onFlightStateChangeRef = useRef(onFlightStateChange);
  getOriginRectRef.current = getOriginRect;
  onFlightStateChangeRef.current = onFlightStateChange;

  if (isOpen && originRect) {
    savedOriginRef.current = originRect;
  }

  const stopFrameLoop = () => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  };

  // Transition phase synchronously before paint so frame 0 never flashes.
  useLayoutEffect(() => {
    if (isOpen) {
      if (!wasOpenRef.current) {
        const active = document.activeElement;
        previouslyFocusedRef.current =
          active instanceof HTMLElement ? active : null;
        triggerFolderOpenFeedback(soundEnabled, hapticsEnabled);
        onFlightStateChangeRef.current?.(true);
      }
      wasOpenRef.current = true;
      setPhase((prev) => (prev === 'open' ? 'open' : 'opening'));
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerFolderCloseFeedback(soundEnabled, hapticsEnabled);
      setPhase((prev) => (prev === 'closed' ? 'closed' : 'closing'));
    }
  }, [isOpen, soundEnabled, hapticsEnabled]);

  useEffect(() => {
    return () => {
      stopFrameLoop();
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        onFlightStateChangeRef.current?.(false);
      }
    };
  }, []);

  const isMounted = phase !== 'closed';
  useEffect(() => {
    if (!isMounted) return;
    return acquireBodyScrollLock();
  }, [isMounted]);

  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeOnEscape, onClose]);

  useLayoutEffect(() => {
    const panel = panelRef.current;
    const content = contentRef.current;
    const paper = paperRef.current;
    const scrim = scrimRef.current;

    const clearGpuHints = () => {
      if (panel) panel.style.removeProperty('will-change');
      if (content) content.style.removeProperty('will-change');
      if (paper) paper.style.removeProperty('will-change');
      if (scrim) scrim.style.removeProperty('will-change');
    };

    const measureNeutralGeometry = (): FolderSlotGeometry => {
      if (!panel) return lastGeometryRef.current;

      const prevTransform = panel.style.transform;
      if (prevTransform) {
        panel.style.transform = 'none';
      }

      const liveOrigin = getOriginRectRef.current?.() ?? savedOriginRef.current;
      if (liveOrigin) {
        savedOriginRef.current = liveOrigin;
      }
      const panelRect = panel.getBoundingClientRect();

      if (prevTransform) {
        panel.style.transform = prevTransform;
      }

      if (panelRect.width > 0 && panelRect.height > 0) {
        const nextGeom = computeFolderSlotGeometry(liveOrigin, panelRect);
        lastGeometryRef.current = nextGeom;
        return nextGeom;
      }
      return lastGeometryRef.current;
    };

    const applyFrame = (
      progress: number,
      geometry: FolderSlotGeometry,
      direction: 'open' | 'close',
      isCompactViewport: boolean
    ) => {
      const frame = evaluateFolderFlightFrame(
        progress,
        geometry,
        direction,
        isCompactViewport
      );
      if (panel) {
        panel.style.transform = frame.panelTransform;
        panel.style.opacity = frame.panelOpacity.toFixed(3);
      }
      if (paper) {
        paper.style.opacity = frame.paperOpacity.toFixed(3);
      }
      if (content) {
        content.style.opacity = frame.contentOpacity.toFixed(3);
      }
      if (scrim) {
        scrim.style.opacity = frame.scrimOpacity.toFixed(3);
      }
    };

    if (phase === 'open') {
      stopFrameLoop();
      springStateRef.current = { value: 1, velocity: 0 };
      if (panel) {
        panel.style.removeProperty('transform');
        panel.style.opacity = '1';
      }
      if (content) {
        content.style.opacity = '1';
      }
      if (scrim) {
        scrim.style.opacity = '1';
      }
      clearGpuHints();
      return undefined;
    }

    if (phase === 'opening') {
      if (!panel) return undefined;
      let cancelled = false;
      stopFrameLoop();

      const reduced = isReducedMotionActive();
      const finishOpen = () => {
        if (cancelled) return;
        stopFrameLoop();
        springStateRef.current = { value: 1, velocity: 0 };
        panel.style.removeProperty('transform');
        panel.style.opacity = '1';
        if (content) content.style.opacity = '1';
        if (scrim) scrim.style.opacity = '1';
        clearGpuHints();
        setPhase('open');
        if (!panel.contains(document.activeElement)) {
          panel.focus({ preventScroll: true });
        }
      };

      if (reduced) {
        panel.style.removeProperty('transform');
        panel.style.willChange = 'opacity';
        if (scrim) scrim.style.willChange = 'opacity';
        if (paper) paper.style.opacity = '0';
        if (content) content.style.opacity = '1';

        const startAlpha = Math.max(0, Math.min(1, springStateRef.current.value));
        panel.style.opacity = startAlpha.toFixed(3);
        if (scrim) scrim.style.opacity = startAlpha.toFixed(3);

        const startTime = performance.now();
        const stepReduced = (now: number) => {
          if (cancelled) return;
          const t = Math.min(1, (now - startTime) / FOLDER_REDUCED_DURATION_MS);
          const alpha = startAlpha + (1 - startAlpha) * t;
          springStateRef.current = { value: alpha, velocity: 0 };
          panel.style.opacity = alpha.toFixed(3);
          if (scrim) scrim.style.opacity = alpha.toFixed(3);
          if (t >= 1) {
            finishOpen();
            return;
          }
          rafIdRef.current = window.requestAnimationFrame(stepReduced);
        };
        rafIdRef.current = window.requestAnimationFrame(stepReduced);

        return () => {
          cancelled = true;
          stopFrameLoop();
        };
      }

      const geometry = measureNeutralGeometry();
      const isCompact = window.innerWidth < 640;

      panel.style.willChange = 'transform, opacity';
      if (paper) paper.style.willChange = 'opacity';
      if (content) content.style.willChange = 'opacity';
      if (scrim) scrim.style.willChange = 'opacity';

      // Paint initial slot frame synchronously before browser first paint.
      applyFrame(springStateRef.current.value, geometry, 'open', isCompact);

      // Subtle 60ms stagger when starting from closed so the 3D folder flap visibly tilts open
      // right before the paper sheet rises smoothly out of the top pocket.
      const staggerDelayMs = springStateRef.current.value < 0.05 ? FOLDER_OPEN_STAGGER_MS : 0;
      let staggerTimer: number | null = null;
      let lastTime = performance.now();

      const stepOpen = (now: number) => {
        if (cancelled) return;
        const dt = (now - lastTime) / 1000;
        lastTime = now;

        const { state, settled } = stepDampedSpring(
          springStateRef.current,
          1,
          dt,
          FOLDER_OPEN_SPRING
        );
        springStateRef.current = state;

        if (settled) {
          finishOpen();
          return;
        }

        applyFrame(state.value, geometry, 'open', isCompact);
        rafIdRef.current = window.requestAnimationFrame(stepOpen);
      };

      const startSpringLoop = () => {
        if (cancelled) return;
        lastTime = performance.now();
        rafIdRef.current = window.requestAnimationFrame(stepOpen);
      };

      if (staggerDelayMs > 0) {
        staggerTimer = window.setTimeout(() => {
          staggerTimer = null;
          startSpringLoop();
        }, staggerDelayMs);
      } else {
        startSpringLoop();
      }

      return () => {
        cancelled = true;
        if (staggerTimer !== null) {
          window.clearTimeout(staggerTimer);
        }
        stopFrameLoop();
      };
    }

    if (phase === 'closing') {
      if (!panel) {
        springStateRef.current = { value: 0, velocity: 0 };
        onFlightStateChangeRef.current?.(false);
        setPhase('closed');
        return undefined;
      }

      let cancelled = false;
      let touchdownFired = false;
      stopFrameLoop();

      const fireTouchdown = () => {
        if (touchdownFired) return;
        touchdownFired = true;
        onFlightStateChangeRef.current?.(false);
      };

      const finishClose = () => {
        if (cancelled) return;
        stopFrameLoop();
        fireTouchdown();
        springStateRef.current = { value: 0, velocity: 0 };
        clearGpuHints();
        setPhase('closed');

        const prevEl = previouslyFocusedRef.current;
        previouslyFocusedRef.current = null;
        if (prevEl && prevEl.isConnected && document.activeElement === panel) {
          prevEl.focus({ preventScroll: true });
        }
      };

      const reduced = isReducedMotionActive();
      if (reduced) {
        fireTouchdown();
        panel.style.removeProperty('transform');
        panel.style.willChange = 'opacity';
        if (paper) paper.style.opacity = '0';
        if (scrim) scrim.style.willChange = 'opacity';

        const startAlpha = Math.max(0, Math.min(1, springStateRef.current.value));
        const startTime = performance.now();
        const stepReducedClose = (now: number) => {
          if (cancelled) return;
          const t = Math.min(1, (now - startTime) / FOLDER_REDUCED_DURATION_MS);
          const alpha = startAlpha * (1 - t);
          springStateRef.current = { value: alpha, velocity: 0 };
          panel.style.opacity = alpha.toFixed(3);
          if (scrim) scrim.style.opacity = alpha.toFixed(3);
          if (t >= 1) {
            finishClose();
            return;
          }
          rafIdRef.current = window.requestAnimationFrame(stepReducedClose);
        };
        rafIdRef.current = window.requestAnimationFrame(stepReducedClose);

        return () => {
          cancelled = true;
          stopFrameLoop();
        };
      }

      const geometry = measureNeutralGeometry();
      const isCompact = window.innerWidth < 640;

      panel.style.willChange = 'transform, opacity';
      if (paper) paper.style.willChange = 'opacity';
      if (content) content.style.willChange = 'opacity';
      if (scrim) scrim.style.willChange = 'opacity';

      if (springStateRef.current.value <= TOUCHDOWN_PROGRESS_THRESHOLD) {
        fireTouchdown();
      }
      applyFrame(springStateRef.current.value, geometry, 'close', isCompact);

      let lastTime = performance.now();
      const stepClose = (now: number) => {
        if (cancelled) return;
        const dt = (now - lastTime) / 1000;
        lastTime = now;

        const { state, settled } = stepDampedSpring(
          springStateRef.current,
          0,
          dt,
          FOLDER_CLOSE_SPRING
        );
        springStateRef.current = state;

        if (state.value <= TOUCHDOWN_PROGRESS_THRESHOLD) {
          fireTouchdown();
        }

        if (settled) {
          finishClose();
          return;
        }

        applyFrame(state.value, geometry, 'close', isCompact);
        rafIdRef.current = window.requestAnimationFrame(stepClose);
      };

      rafIdRef.current = window.requestAnimationFrame(stepClose);

      return () => {
        cancelled = true;
        stopFrameLoop();
      };
    }

    return undefined;
  }, [phase]);

  if (phase === 'closed' || typeof document === 'undefined') return null;

  const isClosing = phase === 'closing';

  return createPortal(
    <div
      data-testid={testId}
      data-popup-type="folder"
      data-popup-morph="single-element-spring"
      data-popup-state={phase}
      className={`fixed inset-0 ${zIndexClass} flex items-center justify-center overflow-hidden p-3 sm:p-5`}
      style={{
        pointerEvents: isClosing ? 'none' : 'auto',
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
    >
      <div
        ref={scrimRef}
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundColor: 'var(--app-folder-scrim, rgba(10, 12, 14, 0.36))',
        }}
        onClick={isClosing ? undefined : onClose}
      />

      <div
        ref={panelRef}
        tabIndex={-1}
        data-testid="folder-popup-panel"
        className={`relative z-10 flex h-[min(82dvh,640px)] w-full ${maxWidthClass} flex-col overflow-hidden rounded-[24px] border focus:outline-none`}
        style={{
          backgroundColor: 'var(--app-surface)',
          borderColor: 'var(--app-border)',
          color: 'var(--app-text)',
          boxShadow: 'var(--app-folder-shadow, 0 18px 42px rgba(0, 0, 0, 0.24))',
          transformOrigin: 'center center',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          ref={contentRef}
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
        >
          {children}
        </div>

        {phase !== 'open' && (
          <div
            ref={paperRef}
            data-testid="folder-paper-morph-layer"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-[8%]"
            style={{
              borderRadius: 'inherit',
              backgroundColor:
                'color-mix(in srgb, var(--app-accent-depth) 72%, var(--app-surface) 28%)',
              border:
                '1px solid color-mix(in srgb, var(--app-accent) 55%, var(--app-accent-depth) 45%)',
              opacity: 0,
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <span
                className="block h-4 w-[38%] rounded-full"
                style={{
                  backgroundColor:
                    'color-mix(in srgb, var(--app-on-accent) 22%, transparent)',
                }}
              />
              <span
                className="block h-5 w-5 rounded-md"
                style={{
                  backgroundColor:
                    'color-mix(in srgb, var(--app-on-accent) 16%, transparent)',
                }}
              />
            </div>

            <div className="flex flex-1 flex-col justify-center gap-4 py-6">
              <span
                className="block h-12 w-full rounded-[14px]"
                style={{
                  backgroundColor:
                    'color-mix(in srgb, var(--app-on-accent) 13%, transparent)',
                }}
              />
              <div className="grid grid-cols-2 gap-3.5">
                <span
                  className="block h-14 rounded-[14px]"
                  style={{
                    backgroundColor:
                      'color-mix(in srgb, var(--app-on-accent) 11%, transparent)',
                  }}
                />
                <span
                  className="block h-14 rounded-[14px]"
                  style={{
                    backgroundColor:
                      'color-mix(in srgb, var(--app-on-accent) 11%, transparent)',
                  }}
                />
                <span
                  className="block h-14 rounded-[14px]"
                  style={{
                    backgroundColor:
                      'color-mix(in srgb, var(--app-on-accent) 9%, transparent)',
                  }}
                />
                <span
                  className="block h-14 rounded-[14px]"
                  style={{
                    backgroundColor:
                      'color-mix(in srgb, var(--app-on-accent) 9%, transparent)',
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};
