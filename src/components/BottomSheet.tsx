import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { acquireBodyScrollLock } from '../utils/scrollLock';

export interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  closeOnEscape?: boolean;
  ariaLabelledBy?: string;
  ariaLabel?: string;
  testId?: string;
  maxWidthClass?: string;
  zIndexClass?: string;
  children: React.ReactNode;
}

const EXIT_DURATION_MS = 200;

/**
 * Reusable 60fps GPU-only Slide-Up Bottom Sheet rendered via React Portal into `document.body`.
 * - Escapes any parent stacking context (such as screen wrappers at z-10) so it always layers
 *   cleanly ABOVE the z-30 Floating Pill Bottom Nav.
 * - Slides smoothly upward from the bottom edge on mobile & desktop with gentle settle physics.
 * - Centered cleanly on desktop (default max-w-[560px]).
 * - Locks background page scrolling while mounted and applies overscroll-behavior: contain.
 * - Clips all internal scrollbars cleanly inside rounded top corners (24px).
 * - Zero backdrop-filter blur (solid semi-opaque scrim for 60fps mobile GPUs).
 */
export const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  closeOnEscape = false,
  ariaLabelledBy,
  ariaLabel,
  testId,
  maxWidthClass = 'max-w-[560px]',
  zIndexClass = 'z-40',
  children,
}) => {
  const [rendered, setRendered] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      setIsClosing(false);
      setIsAnimating(true);
      const doneTimer = window.setTimeout(() => {
        setIsAnimating(false);
      }, 300);
      return () => window.clearTimeout(doneTimer);
    }

    if (rendered) {
      setIsClosing(true);
      setIsAnimating(true);
      const unmountTimer = window.setTimeout(() => {
        setRendered(false);
        setIsClosing(false);
        setIsAnimating(false);
      }, EXIT_DURATION_MS);
      return () => window.clearTimeout(unmountTimer);
    }
    return undefined;
  }, [isOpen, rendered]);

  // Lock background page scrolling whenever sheet is visible
  useEffect(() => {
    if (!rendered) return;
    return acquireBodyScrollLock();
  }, [rendered]);

  // Optional Escape handler for locally mounted sheets outside App.tsx's global stack
  useEffect(() => {
    if (!closeOnEscape || !isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [closeOnEscape, isOpen, onClose]);

  if (!rendered || typeof document === 'undefined') return null;

  return createPortal(
    <div
      data-testid={testId}
      data-sheet-state={isClosing ? 'closing' : 'open'}
      className={`fixed inset-0 ${zIndexClass} flex items-end justify-center overflow-hidden sm:px-4 ${
        isClosing ? 'pointer-events-none animate-scrim-out' : 'animate-fade-in'
      }`}
      style={{ backgroundColor: 'var(--app-scrim)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
      aria-label={ariaLabel}
      onClick={isClosing ? undefined : onClose}
    >
      <div
        className={`-mb-4 flex max-h-[calc(88dvh+1rem)] w-full ${maxWidthClass} flex-col overflow-hidden rounded-t-[24px] border border-b-0 pb-4 ${
          isClosing ? 'animate-bottom-sheet-out' : 'animate-bottom-sheet-in'
        }`}
        style={{
          backgroundColor: 'var(--app-surface)',
          borderColor: 'var(--app-border)',
          color: 'var(--app-text)',
          willChange: isAnimating ? 'transform' : 'auto',
          boxShadow: '0 -12px 36px rgba(0, 0, 0, 0.22)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Subtle studio drag-handle pill bar */}
        <div
          className="flex shrink-0 items-center justify-center pt-3 pb-1"
          aria-hidden="true"
        >
          <span
            className="h-1.5 w-10 rounded-full"
            style={{ backgroundColor: 'var(--app-border)' }}
          />
        </div>

        {children}
      </div>
    </div>,
    document.body
  );
};
