import React from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { AppStrings } from '../l10n/strings';
import { BottomSheet } from './BottomSheet';

interface WipeDataConfirmModalProps {
  isOpen: boolean;
  strings: AppStrings;
  onCancel: () => void;
  onConfirmWipe: () => void;
}

export const WipeDataConfirmModal: React.FC<WipeDataConfirmModalProps> = ({
  isOpen,
  strings,
  onCancel,
  onConfirmWipe,
}) => {
  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onCancel}
      testId="wipe-data-confirm-modal"
      ariaLabelledBy="wipe-data-confirm-title"
      maxWidthClass="max-w-[480px]"
      zIndexClass="z-50"
    >
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b px-5 pb-4 pt-2"
        style={{ borderColor: 'var(--app-border)' }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border"
            style={{
              backgroundColor: 'var(--app-error-bg)',
              borderColor: 'var(--app-error-border)',
              color: 'var(--app-error)',
            }}
          >
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2
            id="wipe-data-confirm-title"
            className="truncate text-base font-extrabold"
            style={{ color: 'var(--app-error)' }}
          >
            {strings.wipeDataDialogTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={onCancel}
          aria-label={strings.close}
          className="interactive-card flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="pb-safe flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5">
        <p
          className="rounded-[14px] border p-4 text-sm leading-relaxed"
          style={{
            backgroundColor: 'var(--app-error-bg)',
            borderColor: 'var(--app-error-border)',
            color: 'var(--app-text)',
          }}
        >
          {strings.wipeDataDialogBody}
        </p>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={onCancel}
            data-testid="wipe-data-cancel-btn"
            className="interactive-card flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-[14px] border px-4 text-sm font-bold"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            {strings.cancel}
          </button>

          <button
            type="button"
            onClick={onConfirmWipe}
            data-testid="wipe-data-confirm-btn"
            className="tactile-btn flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-extrabold"
            style={{
              backgroundColor: 'var(--app-error)',
              borderColor: 'var(--app-error-border)',
              color: 'var(--app-on-error)',
            }}
          >
            <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{strings.wipeDataConfirmBtn}</span>
          </button>
        </div>
      </div>
    </BottomSheet>
  );
};
