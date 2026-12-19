import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, RefreshCw, WifiOff } from 'lucide-react';
import { AppLocale } from '../models/types';

export interface PullToRefreshProps {
  /** Async sync callback; resolves `true` if remote data synced, `false` if fallback/local data was kept. */
  onRefresh: () => Promise<boolean>;
  /** `'window'` tracks document scroll (Welcome, Competition); `'container'` tracks this element's own scrollTop (modals). */
  mode?: 'window' | 'container';
  /** Temporarily disables pull detection (e.g. while a nested folder popup is open). */
  disabled?: boolean;
  /** Active UI locale for confirmation toast copy. */
  locale?: AppLocale;
  /** Optional className applied to the outer container. */
  className?: string;
  /** Optional className applied to the translated inner content wrapper. */
  contentClassName?: string;
  /** Optional inline styles applied to the outer container. */
  style?: React.CSSProperties;
  /** Optional test ID on the outer container. */
  testId?: string;
  children: React.ReactNode;
}

const TRIGGER_THRESHOLD_PX = 64;
const MAX_PULL_PX = 94;
const HOLD_OFFSET_PX = 52;
const MIN_SPIN_MS = 360;
const TOAST_DURATION_MS = 2200;

function isReducedMotionActive(): boolean {
  if (typeof document !== 'undefined') {
    if (document.documentElement.getAttribute('data-reduce-motion') === 'true') {
      return true;
    }
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
}

function isInteractiveInput(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  return target.isContentEditable;
}

function hasScrolledAncestor(target: EventTarget | null, boundary: HTMLElement | null): boolean {
  let node = target instanceof HTMLElement ? target : null;
  while (node && node !== boundary && node !== document.body) {
    if (node.scrollTop > 0) {
      const overflowY = window.getComputedStyle(node).overflowY;
      if (overflowY === 'auto' || overflowY === 'scroll') {
        return true;
      }
    }
    node = node.parentElement;
  }
  return false;
}

export const PullToRefresh: React.FC<PullToRefreshProps> = ({
  onRefresh,
  mode = 'window',
  disabled = false,
  locale = 'id',
  className = '',
  contentClassName = '',
  style,
  testId,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const iconWrapRef = useRef<HTMLSpanElement | null>(null);

  const onRefreshRef = useRef(onRefresh);
  onRefreshRef.current = onRefresh;

  const disabledRef = useRef(disabled);
  disabledRef.current = disabled;

  const isRefreshingRef = useRef(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toast, setToast] = useState<{ kind: 'synced' | 'fallback'; text: string } | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const mountedRef = useRef(true);

  const clearTimers = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
  }, []);

  const applyVisualPull = useCallback(
    (px: number, animate: boolean, spinning: boolean) => {
      const content = contentRef.current;
      const indicator = indicatorRef.current;
      const iconWrap = iconWrapRef.current;
      const reduce = isReducedMotionActive();
      const transition =
        animate && !reduce ? 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease' : 'none';

      if (content) {
        content.style.transition = transition;
        if (px > 0) {
          content.style.transform = `translate3d(0, ${px}px, 0)`;
        } else {
          content.style.transform = '';
          if (!animate || reduce) {
            content.style.transition = '';
          }
        }
      }

      if (indicator) {
        indicator.style.transition = transition;
        const progress = Math.min(1, px / TRIGGER_THRESHOLD_PX);
        if (px > 0 || spinning) {
          const indicatorY = Math.max(8, px - 28);
          indicator.style.opacity = String(spinning ? 1 : Math.min(1, progress * 1.15));
          indicator.style.transform = `translate3d(-50%, ${indicatorY}px, 0) scale(${
            spinning ? 1 : 0.78 + progress * 0.22
          })`;
        } else {
          indicator.style.opacity = '0';
          indicator.style.transform = 'translate3d(-50%, -32px, 0) scale(0.75)';
        }
      }

      if (iconWrap && !spinning) {
        const rotation = Math.round((px / TRIGGER_THRESHOLD_PX) * 240);
        iconWrap.style.transform = px > 0 ? `rotate(${rotation}deg)` : '';
      }
    },
    []
  );

  const clearInlineTransformAfterSettle = useCallback(() => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
    }
    resetTimerRef.current = window.setTimeout(() => {
      resetTimerRef.current = null;
      const content = contentRef.current;
      if (content && !isRefreshingRef.current) {
        content.style.transform = '';
        content.style.transition = '';
      }
    }, 220);
  }, []);

  const showToast = useCallback(
    (synced: boolean) => {
      if (!mountedRef.current) return;
      const text = synced
        ? locale === 'en'
          ? 'Content updated'
          : 'Konten diperbarui'
        : locale === 'en'
        ? 'Could not sync, using local data'
        : 'Gagal menyinkronkan, memakai data lokal';
      setToast({ kind: synced ? 'synced' : 'fallback', text });
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        toastTimerRef.current = null;
        if (mountedRef.current) {
          setToast(null);
        }
      }, TOAST_DURATION_MS);
    },
    [locale]
  );

  const runRefreshCycle = useCallback(async () => {
    if (isRefreshingRef.current) return;
    isRefreshingRef.current = true;
    setIsRefreshing(true);
    applyVisualPull(HOLD_OFFSET_PX, true, true);

    const startedAt = Date.now();
    let synced = false;
    try {
      synced = await onRefreshRef.current();
    } catch {
      synced = false;
    }

    const elapsed = Date.now() - startedAt;
    const waitMs = Math.max(0, MIN_SPIN_MS - elapsed);
    if (waitMs > 0) {
      await new Promise((resolve) => window.setTimeout(resolve, waitMs));
    }

    if (!mountedRef.current) return;
    isRefreshingRef.current = false;
    setIsRefreshing(false);
    applyVisualPull(0, true, false);
    clearInlineTransformAfterSettle();
    showToast(synced);
  }, [applyVisualPull, clearInlineTransformAfterSettle, showToast]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearTimers();
    };
  }, [clearTimers]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let armed = false;
    let pulling = false;
    let startX = 0;
    let startY = 0;
    let currentPull = 0;

    const getScrollTop = (): number => {
      if (mode === 'container') {
        return el.scrollTop;
      }
      return Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0
      );
    };

    const onTouchStart = (e: TouchEvent) => {
      if (disabledRef.current || isRefreshingRef.current) return;
      if (e.touches.length !== 1) return;
      if (isInteractiveInput(e.target)) return;
      if (getScrollTop() > 0) return;
      if (hasScrolledAncestor(e.target, el)) return;

      const touch = e.touches[0];
      armed = true;
      pulling = false;
      startX = touch.clientX;
      startY = touch.clientY;
      currentPull = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!armed || isRefreshingRef.current) return;
      if (e.touches.length !== 1) {
        armed = false;
        pulling = false;
        return;
      }

      const touch = e.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!pulling) {
        if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        // Disarm immediately on upward scroll, horizontal swipe, or non-zero scrollTop
        if (dy <= 0 || Math.abs(dx) > Math.abs(dy) * 0.85 || getScrollTop() > 0) {
          armed = false;
          return;
        }
        pulling = true;
      }

      if (dy <= 0) {
        currentPull = 0;
        applyVisualPull(0, false, false);
        return;
      }

      if (e.cancelable) {
        e.preventDefault();
      }

      // Smooth rubber-band damping up to MAX_PULL_PX (trigger at 64px)
      currentPull = Math.min(MAX_PULL_PX, Math.round(MAX_PULL_PX * (1 - Math.exp(-dy / 145))));
      applyVisualPull(currentPull, false, false);
    };

    const finishTouch = () => {
      if (!armed && !pulling) return;
      const shouldTrigger = pulling && currentPull >= TRIGGER_THRESHOLD_PX;
      armed = false;
      pulling = false;
      currentPull = 0;

      if (shouldTrigger) {
        void runRefreshCycle();
      } else {
        applyVisualPull(0, true, false);
        clearInlineTransformAfterSettle();
      }
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', finishTouch, { passive: true });
    el.addEventListener('touchcancel', finishTouch, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', finishTouch);
      el.removeEventListener('touchcancel', finishTouch);
    };
  }, [mode, applyVisualPull, clearInlineTransformAfterSettle, runRefreshCycle]);

  const indicatorPositionClass =
    mode === 'window'
      ? 'pointer-events-none fixed left-1/2 top-[calc(env(safe-area-inset-top,0px)+8px)] z-[35]'
      : 'pointer-events-none sticky left-1/2 top-0 z-30 -mb-10 h-10 w-0 overflow-visible';

  return (
    <div
      ref={containerRef}
      data-testid={testId}
      className={`relative ${className}`}
      style={style}
    >
      {/* Material 3 Circular Pull-to-Refresh Indicator */}
      {mode === 'window' ? (
        <div
          ref={indicatorRef}
          data-testid={testId ? `${testId}-indicator` : 'ptr-indicator'}
          aria-hidden={!isRefreshing}
          className={`${indicatorPositionClass} flex h-10 w-10 items-center justify-center rounded-full border`}
          style={{
            opacity: 0,
            transform: 'translate3d(-50%, -32px, 0) scale(0.75)',
            backgroundColor: 'var(--app-surface-elevated, var(--app-surface))',
            borderColor: 'var(--app-border)',
            color: 'var(--app-accent)',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.16)',
          }}
        >
          <span
            ref={iconWrapRef}
            className={`inline-flex items-center justify-center ${
              isRefreshing ? 'animate-spin' : ''
            }`}
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      ) : (
        <div className="pointer-events-none sticky top-2 z-30 flex h-0 w-full justify-center overflow-visible">
          <div
            ref={indicatorRef}
            data-testid={testId ? `${testId}-indicator` : 'ptr-indicator'}
            aria-hidden={!isRefreshing}
            className="absolute left-1/2 top-0 flex h-10 w-10 items-center justify-center rounded-full border"
            style={{
              opacity: 0,
              transform: 'translate3d(-50%, -32px, 0) scale(0.75)',
              backgroundColor: 'var(--app-surface-elevated, var(--app-surface))',
              borderColor: 'var(--app-border)',
              color: 'var(--app-accent)',
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.16)',
            }}
          >
            <span
              ref={iconWrapRef}
              className={`inline-flex items-center justify-center ${
                isRefreshing ? 'animate-spin' : ''
              }`}
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      )}

      {/* Brief Non-Blocking Sync Confirmation Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          data-testid={testId ? `${testId}-toast` : 'ptr-toast'}
          className={
            mode === 'window'
              ? 'pointer-events-none fixed left-1/2 top-[calc(env(safe-area-inset-top,0px)+14px)] z-[36] -translate-x-1/2'
              : 'pointer-events-none sticky top-2 z-30 flex h-0 w-full justify-center overflow-visible'
          }
        >
          <div
            className="animate-modal-pop inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold whitespace-nowrap"
            style={{
              backgroundColor: 'var(--app-surface-elevated, var(--app-surface))',
              borderColor:
                toast.kind === 'synced' ? 'var(--app-success-border)' : 'var(--app-border)',
              color: 'var(--app-text)',
              boxShadow: '0 6px 18px rgba(0, 0, 0, 0.18)',
            }}
          >
            {toast.kind === 'synced' ? (
              <Check
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: 'var(--app-success)' }}
                aria-hidden="true"
              />
            ) : (
              <WifiOff
                className="h-3.5 w-3.5 shrink-0"
                style={{ color: 'var(--app-warning)' }}
                aria-hidden="true"
              />
            )}
            <span>{toast.text}</span>
          </div>
        </div>
      )}

      {/* GPU-Translated Content Wrapper (inline transform cleared completely when idle) */}
      <div ref={contentRef} className={contentClassName}>
        {children}
      </div>
    </div>
  );
};
