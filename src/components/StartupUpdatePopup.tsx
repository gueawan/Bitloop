import React from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, CloudDownload, RefreshCw } from 'lucide-react';
import { AppStrings } from '../l10n/strings';

export type StartupUpdatePhase =
  | 'idle'
  | 'checking'
  | 'downloading'
  | 'downloaded'
  | 'no_updates';

interface StartupUpdatePopupProps {
  phase: StartupUpdatePhase;
  downloadPercent: number;
  strings: AppStrings;
}

export const StartupUpdatePopup: React.FC<StartupUpdatePopupProps> = React.memo(
  ({ phase, downloadPercent, strings }) => {
    if (phase === 'idle' || typeof document === 'undefined') return null;

    const isSuccess = phase === 'downloaded' || phase === 'no_updates';
    const message =
      phase === 'checking'
        ? strings.startupCheckingUpdates
        : phase === 'downloading'
        ? strings.startupDownloadingUpdate(downloadPercent)
        : phase === 'downloaded'
        ? strings.startupUpdateDownloaded
        : strings.startupNoUpdates;

    return createPortal(
      <div
        data-testid="startup-update-popup"
        data-phase={phase}
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-0 z-[45] flex justify-center px-4"
        style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}
      >
        <div
          className="animate-sheet-up pointer-events-auto flex w-full max-w-sm flex-col gap-2 rounded-[16px] border px-4 py-3"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: isSuccess ? 'var(--app-success-border)' : 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <div className="flex items-center gap-3">
            {phase === 'checking' && (
              <RefreshCw
                className="h-4 w-4 shrink-0 animate-spin"
                style={{ color: 'var(--app-accent)' }}
                aria-hidden="true"
              />
            )}
            {phase === 'downloading' && (
              <CloudDownload
                className="h-4 w-4 shrink-0"
                style={{ color: 'var(--app-accent)' }}
                aria-hidden="true"
              />
            )}
            {isSuccess && (
              <CheckCircle2
                className="h-4 w-4 shrink-0"
                style={{ color: 'var(--app-success)' }}
                aria-hidden="true"
              />
            )}

            <span className="min-w-0 flex-1 text-xs font-semibold leading-snug sm:text-sm">
              {message}
            </span>
          </div>

          {phase === 'downloading' && (
            <div
              className="h-1.5 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--app-bg)' }}
              role="progressbar"
              aria-valuenow={downloadPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full origin-left rounded-full transition-transform duration-200"
                style={{
                  backgroundColor: 'var(--app-accent)',
                  transform: `scaleX(${Math.max(0.05, Math.min(1, downloadPercent / 100))})`,
                }}
              />
            </div>
          )}
        </div>
      </div>,
      document.body
    );
  }
);

StartupUpdatePopup.displayName = 'StartupUpdatePopup';
