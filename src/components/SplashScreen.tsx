import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { APP_NAME, APP_VERSION } from '../l10n/strings';
import { acquireBodyScrollLock } from '../utils/scrollLock';
import { BitloopLogo } from './BitloopLogo';

interface SplashScreenProps {
  loadingLabel: string;
  progress: number;
  isReady: boolean;
  displayVersion?: string;
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = React.memo(
  ({ loadingLabel, progress, isReady, displayVersion = APP_VERSION, onComplete }) => {
    const [exiting, setExiting] = useState(false);

    useEffect(() => {
      if (!isReady) return;
      const startExit = window.setTimeout(() => setExiting(true), 80);
      const finish = window.setTimeout(() => onComplete(), 260);
      return () => {
        window.clearTimeout(startExit);
        window.clearTimeout(finish);
      };
    }, [isReady, onComplete]);

    useEffect(() => {
      return acquireBodyScrollLock();
    }, []);

    if (typeof document === 'undefined') return null;

    const clampedProgress = Math.max(8, Math.min(100, Math.round(progress)));

    return createPortal(
      <div
        data-testid="splash-screen"
        className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-6 transition-opacity duration-200"
        style={{
          backgroundColor: 'var(--app-bg)',
          color: 'var(--app-text)',
          opacity: exiting ? 0 : 1,
        }}
        role="status"
        aria-live="polite"
        aria-label={`${APP_NAME} ${displayVersion}`}
      >
        <div className="animate-splash-logo flex w-full max-w-xs flex-col items-center text-center">
          <BitloopLogo size="lg" />

          <div className="mt-5 flex items-baseline justify-center gap-2.5">
            <span className="text-3xl font-extrabold tracking-tight">
              {APP_NAME}
            </span>
            <span
              className="rounded-[8px] border px-2 py-0.5 text-xs font-bold tabular-nums"
              style={{
                backgroundColor: 'var(--app-accent-soft)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-accent)',
              }}
            >
              {displayVersion}
            </span>
          </div>

          <div
            className="mt-6 h-2 w-full overflow-hidden rounded-full border"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
            }}
            role="progressbar"
            aria-valuenow={clampedProgress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full origin-left rounded-full transition-transform duration-200 ease-out"
              style={{
                backgroundColor: 'var(--app-accent)',
                transform: `scaleX(${clampedProgress / 100})`,
              }}
            />
          </div>

          <p
            data-testid="splash-status-label"
            className="mt-3 text-xs font-medium"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {loadingLabel}
          </p>
        </div>
      </div>,
      document.body
    );
  }
);

SplashScreen.displayName = 'SplashScreen';
