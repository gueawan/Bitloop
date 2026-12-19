import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AppStrings } from '../l10n/strings';
import { triggerTourStepFeedback } from '../services/audioHapticService';
import { acquireBodyScrollLock } from '../utils/scrollLock';

export interface SpotlightTourStep {
  targetId: string;
  title: string;
  description: string;
}

interface SpotlightTourProps {
  isOpen: boolean;
  steps: SpotlightTourStep[];
  strings: AppStrings;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

interface HighlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
  isPill?: boolean;
}

interface TooltipCoords {
  top: number;
  left: number;
  width: number;
}

const PAD = 8;
const VIEWPORT_MARGIN = 16;
const GAP = 14;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const SpotlightTour: React.FC<SpotlightTourProps> = ({
  isOpen,
  steps,
  strings,
  soundEnabled,
  hapticsEnabled,
  onComplete,
  onSkip,
}) => {
  const [stepIndex, setStepIndex] = useState(0);
  const [highlightRect, setHighlightRect] = useState<HighlightRect | null>(null);
  const [tooltipCoords, setTooltipCoords] = useState<TooltipCoords>({
    top: 80,
    left: 16,
    width: 340,
  });
  const [transitionsEnabled, setTransitionsEnabled] = useState(false);
  const transitionsEnabledRef = useRef(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Reset to step 0 and disable glide until initial measurement completes
  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
      setTransitionsEnabled(false);
      transitionsEnabledRef.current = false;
    }
  }, [isOpen]);

  // Lock background page scroll while modal tour is open
  useEffect(() => {
    if (!isOpen) return;
    return acquireBodyScrollLock();
  }, [isOpen]);

  const currentStep = steps[stepIndex];
  const isLastStep = stepIndex >= steps.length - 1;

  const measureAndPosition = useCallback(() => {
    if (!isOpen || !currentStep) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const targetEl = document.querySelector<HTMLElement>(
      `[data-tour-id="${currentStep.targetId}"]`
    );

    const bottomNavEl =
      document.querySelector<HTMLElement>('[data-testid="bottom-nav-pill"]') ??
      document.querySelector<HTMLElement>('[data-testid="bottom-nav-bar"]');
    const isTargetingBottomNav =
      targetEl !== null &&
      bottomNavEl !== null &&
      (targetEl === bottomNavEl || bottomNavEl.contains(targetEl));

    // Safe bottom ceiling above Floating Pill Bottom Nav for regular page content targets
    const bottomNavTop =
      !isTargetingBottomNav && bottomNavEl
        ? Math.min(vh, Math.round(bottomNavEl.getBoundingClientRect().top) - 10)
        : vh - 8;
    const safeBottomLimit = Math.max(180, bottomNavTop);

    let rect: HighlightRect | null = null;
    if (targetEl) {
      const r = targetEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const clampedLeft = Math.max(6, Math.min(vw - 12, r.left - PAD));
        const clampedTop = Math.max(6, Math.min(safeBottomLimit - 32, r.top - PAD));
        const maxW = Math.max(24, vw - clampedLeft - 6);
        const maxBottom = isTargetingBottomNav ? vh - 4 : safeBottomLimit;
        const maxH = Math.max(28, maxBottom - clampedTop);
        rect = {
          top: Math.round(clampedTop),
          left: Math.round(clampedLeft),
          width: Math.round(Math.min(maxW, r.width + PAD * 2)),
          height: Math.round(Math.min(maxH, r.height + PAD * 2)),
          isPill: isTargetingBottomNav,
        };
      }
    }
    setHighlightRect(rect);

    const cardWidth = Math.min(360, vw - VIEWPORT_MARGIN * 2);
    const measuredHeight = cardRef.current?.offsetHeight || 208;
    const tooltipBottomCeiling = isTargetingBottomNav
      ? Math.max(VIEWPORT_MARGIN + measuredHeight, (rect?.top ?? vh) - GAP)
      : safeBottomLimit - 6;

    // Narrow mobile fallback: clean centered sheet clamped safely above Bottom Nav
    if (vw < 640 || !rect) {
      const left = Math.max(VIEWPORT_MARGIN, Math.round((vw - cardWidth) / 2));
      const targetCenterY = rect ? rect.top + rect.height / 2 : vh * 0.3;
      const placeAtTop = isTargetingBottomNav || (rect !== null && targetCenterY > safeBottomLimit * 0.52);
      const top = placeAtTop
        ? VIEWPORT_MARGIN
        : Math.max(VIEWPORT_MARGIN, tooltipBottomCeiling - measuredHeight);
      setTooltipCoords({ top: Math.round(top), left: Math.round(left), width: cardWidth });
      return;
    }

    // Desktop / tablet smart placement: prefer below (if above safeBottomLimit), else flip above
    const spaceBelow = tooltipBottomCeiling - (rect.top + rect.height + GAP);
    const spaceAbove = rect.top - GAP;

    let top: number;
    if (!isTargetingBottomNav && spaceBelow >= measuredHeight) {
      top = rect.top + rect.height + GAP;
    } else if (spaceAbove >= measuredHeight + VIEWPORT_MARGIN) {
      top = rect.top - GAP - measuredHeight;
    } else {
      top = Math.max(
        VIEWPORT_MARGIN,
        Math.min(tooltipBottomCeiling - measuredHeight, rect.top + rect.height + GAP)
      );
    }

    const centeredLeft = rect.left + rect.width / 2 - cardWidth / 2;
    const left = Math.max(
      VIEWPORT_MARGIN,
      Math.min(vw - cardWidth - VIEWPORT_MARGIN, Math.round(centeredLeft))
    );

    setTooltipCoords({
      top: Math.round(top),
      left: Math.round(left),
      width: cardWidth,
    });
  }, [isOpen, currentStep]);

  // Scroll target smoothly into safe middle viewport when step changes, and settle-measure across frames
  useEffect(() => {
    if (!isOpen || !currentStep) return;
    const targetEl = document.querySelector<HTMLElement>(
      `[data-tour-id="${currentStep.targetId}"]`
    );
    const bottomNavEl =
      document.querySelector<HTMLElement>('[data-testid="bottom-nav-pill"]') ??
      document.querySelector<HTMLElement>('[data-testid="bottom-nav-bar"]');
    const isTargetingBottomNav =
      targetEl !== null &&
      bottomNavEl !== null &&
      (targetEl === bottomNavEl || bottomNavEl.contains(targetEl));
    const reduced = prefersReducedMotion();

    if (targetEl && !isTargetingBottomNav) {
      const r = targetEl.getBoundingClientRect();
      const safeBottom = bottomNavEl
        ? bottomNavEl.getBoundingClientRect().top - 24
        : window.innerHeight - 140;
      const needsScroll = r.top < 72 || r.bottom > safeBottom;
      if (needsScroll) {
        targetEl.scrollIntoView({
          behavior: reduced ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    }

    let rafId = 0;
    let settleTimer = 0;
    let enableTimer = 0;

    rafId = window.requestAnimationFrame(() => {
      measureAndPosition();
      if (!transitionsEnabledRef.current && !reduced) {
        enableTimer = window.setTimeout(() => {
          transitionsEnabledRef.current = true;
          setTransitionsEnabled(true);
        }, 40);
      }
    });

    // Re-sync after smooth scrolling settles
    settleTimer = window.setTimeout(() => {
      measureAndPosition();
    }, 340);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.clearTimeout(enableTimer);
    };
  }, [isOpen, currentStep, stepIndex, measureAndPosition]);

  // Re-measure on resize/scroll (passive + rAF-coalesced so scroll never janks)
  useLayoutEffect(() => {
    if (!isOpen) return;
    measureAndPosition();
    let rafPending: number | null = null;
    const scheduleMeasure = () => {
      if (rafPending !== null) return;
      rafPending = window.requestAnimationFrame(() => {
        rafPending = null;
        measureAndPosition();
      });
    };
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    window.addEventListener('scroll', scheduleMeasure, { capture: true, passive: true });
    return () => {
      window.removeEventListener('resize', scheduleMeasure);
      window.removeEventListener('scroll', scheduleMeasure, true);
      if (rafPending !== null) {
        window.cancelAnimationFrame(rafPending);
      }
    };
  }, [isOpen, stepIndex, measureAndPosition]);

  const handleNext = useCallback(() => {
    triggerTourStepFeedback(soundEnabled, hapticsEnabled);
    if (isLastStep) {
      onComplete();
    } else {
      setStepIndex((idx) => Math.min(steps.length - 1, idx + 1));
    }
  }, [isLastStep, onComplete, steps.length, soundEnabled, hapticsEnabled]);

  const handleBack = useCallback(() => {
    if (stepIndex <= 0) return;
    triggerTourStepFeedback(soundEnabled, hapticsEnabled);
    setStepIndex((idx) => Math.max(0, idx - 1));
  }, [stepIndex, soundEnabled, hapticsEnabled]);

  const handleSkip = useCallback(() => {
    triggerTourStepFeedback(soundEnabled, hapticsEnabled);
    onSkip();
  }, [onSkip, soundEnabled, hapticsEnabled]);

  // Keyboard navigation: Escape closes, ArrowRight/Enter advances, ArrowLeft goes back
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleSkip();
      } else if (
        event.key === 'ArrowRight' ||
        (event.key === 'Enter' && !(event.target instanceof HTMLButtonElement))
      ) {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handleBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleSkip, handleNext, handleBack]);

  if (!isOpen || !currentStep || typeof document === 'undefined') return null;

  const smoothGlide = transitionsEnabled && !prefersReducedMotion();

  return createPortal(
    <div
      data-testid="spotlight-tour"
      className="animate-fade-in fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spotlight-tour-title"
      aria-describedby="spotlight-tour-desc"
    >
      {/* Clickable transparent scrim backdrop (actual darkening comes from the morphing spotlight ring) */}
      <div
        className="fixed inset-0"
        aria-hidden="true"
        onClick={handleSkip}
        style={{
          backgroundColor: highlightRect ? 'transparent' : 'rgba(8, 6, 8, 0.72)',
        }}
      />

      {/* Fluid GPU-morphing spotlight cutout & accent ring (zero backdrop-filter blur) */}
      {highlightRect && (
        <div
          data-testid="spotlight-tour-ring"
          aria-hidden="true"
          className={`pointer-events-none fixed left-0 top-0 border-2 ${
            highlightRect.isPill ? 'rounded-full' : 'rounded-[16px]'
          }`}
          style={{
            transform: `translate3d(${highlightRect.left}px, ${highlightRect.top}px, 0)`,
            width: `${highlightRect.width}px`,
            height: `${highlightRect.height}px`,
            borderColor: 'var(--app-accent)',
            boxShadow: '0 0 0 9999px rgba(8, 6, 8, 0.72)',
            transition: smoothGlide
              ? 'transform 320ms cubic-bezier(0.34, 1.18, 0.64, 1), width 320ms cubic-bezier(0.34, 1.18, 0.64, 1), height 320ms cubic-bezier(0.34, 1.18, 0.64, 1)'
              : 'none',
            willChange: smoothGlide ? 'transform, width, height' : 'auto',
          }}
        />
      )}

      {/* Smooth-gliding Floating Tonal Tooltip Card */}
      <div
        ref={cardRef}
        data-testid="spotlight-tour-card"
        className="fixed left-0 top-0 z-10 max-h-[calc(100dvh-32px)] overflow-y-auto overscroll-contain rounded-[18px] border p-5"
        style={{
          transform: `translate3d(${tooltipCoords.left}px, ${tooltipCoords.top}px, 0)`,
          width: `${tooltipCoords.width}px`,
          backgroundColor: 'var(--app-surface)',
          borderColor: 'var(--app-border)',
          color: 'var(--app-text)',
          boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
          transition: smoothGlide
            ? 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'none',
          willChange: smoothGlide ? 'transform' : 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            data-testid="spotlight-tour-counter"
            className="text-xs font-bold tabular-nums"
            style={{ color: 'var(--app-accent)' }}
          >
            {stepIndex + 1}/{steps.length}
          </span>
          <div className="flex items-center gap-1" aria-hidden="true">
            {steps.map((s, idx) => (
              <span
                key={s.targetId}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: idx === stepIndex ? 16 : 6,
                  backgroundColor:
                    idx === stepIndex ? 'var(--app-accent)' : 'var(--app-border)',
                }}
              />
            ))}
          </div>
        </div>

        {/* Subtle content crossfade/scale when stepping */}
        <div key={stepIndex} className="animate-tour-content-in">
          <h2
            id="spotlight-tour-title"
            className="mt-2.5 break-words text-base font-bold leading-snug"
            style={{ color: 'var(--app-text)' }}
          >
            {currentStep.title}
          </h2>

          <p
            id="spotlight-tour-desc"
            className="mt-1.5 break-words text-sm leading-relaxed"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {currentStep.description}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleSkip}
            data-testid="tour-skip-btn"
            className="min-h-[44px] cursor-pointer rounded-[12px] px-2.5 text-sm font-semibold whitespace-nowrap"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {strings.tourSkip}
          </button>

          <div className="flex items-center gap-2">
            {stepIndex > 0 && (
              <button
                type="button"
                onClick={handleBack}
                data-testid="tour-back-btn"
                className="interactive-card min-h-[44px] cursor-pointer rounded-full border px-4 text-sm font-semibold whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--app-surface-elevated)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                {strings.tourBack}
              </button>
            )}

            <button
              type="button"
              onClick={handleNext}
              data-testid="tour-next-btn"
              className="tactile-btn min-h-[44px] cursor-pointer rounded-full border px-5 text-sm font-bold whitespace-nowrap"
              style={{
                backgroundColor: 'var(--app-accent)',
                borderColor: 'var(--app-accent-depth)',
                color: 'var(--app-on-accent)',
              }}
            >
              {isLastStep ? strings.tourFinish : strings.tourNext}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
