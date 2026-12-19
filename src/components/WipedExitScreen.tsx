import React from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import { AppStrings } from '../l10n/strings';
import { BitloopLogo } from './BitloopLogo';

interface WipedExitScreenProps {
  strings: AppStrings;
  onReopen: () => void;
}

export const WipedExitScreen: React.FC<WipedExitScreenProps> = ({
  strings,
  onReopen,
}) => {
  return (
    <div
      data-testid="wiped-exit-screen"
      className="flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-10"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--app-text)' }}
    >
      <div
        className="animate-modal-pop flex w-full max-w-md flex-col items-center rounded-[24px] border p-7 text-center"
        style={{
          backgroundColor: 'var(--app-surface)',
          borderColor: 'var(--app-border)',
        }}
      >
        <BitloopLogo size="md" />

        <span
          className="mt-5 flex h-12 w-12 items-center justify-center rounded-full border"
          style={{
            backgroundColor: 'var(--app-success-bg)',
            borderColor: 'var(--app-success-border)',
            color: 'var(--app-success)',
          }}
        >
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>

        <h1 className="mt-4 text-xl font-extrabold tracking-tight">
          {strings.wipedScreenTitle}
        </h1>
        <p
          className="mt-2 text-sm leading-relaxed"
          style={{ color: 'var(--app-text-muted)' }}
        >
          {strings.wipedScreenBody}
        </p>

        <button
          type="button"
          onClick={onReopen}
          data-testid="wiped-reopen-btn"
          className="tactile-btn mt-6 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-5 text-sm font-bold"
          style={{
            backgroundColor: 'var(--app-accent)',
            borderColor: 'var(--app-accent-depth)',
            color: 'var(--app-on-accent)',
          }}
        >
          <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{strings.wipedReopenBtn}</span>
        </button>
      </div>
    </div>
  );
};
