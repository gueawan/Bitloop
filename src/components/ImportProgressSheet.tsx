import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, FileJson, Upload, X, XCircle } from 'lucide-react';
import { AppStrings } from '../l10n/strings';
import { UserProgress } from '../models/types';
import { validateProgressBackup } from '../utils/lessonEngine';
import {
  triggerIncorrectFeedback,
  triggerRewardRedeemFeedback,
  triggerTapFeedback,
} from '../services/audioHapticService';
import { BottomSheet } from './BottomSheet';

interface ImportProgressSheetProps {
  isOpen: boolean;
  strings: AppStrings;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onImportProgress: (nextProgress: UserProgress) => void;
  onClose: () => void;
}

export const ImportProgressSheet: React.FC<ImportProgressSheetProps> = ({
  isOpen,
  strings,
  soundEnabled,
  hapticsEnabled,
  onImportProgress,
  onClose,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [notice, setNotice] = useState<{ kind: 'success' | 'error'; text: string } | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) {
      setNotice(null);
    }
  }, [isOpen]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result ?? '')) as unknown;
        const result = validateProgressBackup(parsed);
        if (!result.valid || !result.progress) {
          triggerIncorrectFeedback(soundEnabled, hapticsEnabled);
          setNotice({ kind: 'error', text: strings.importErrorInvalid });
          return;
        }
        onImportProgress(result.progress);
        triggerRewardRedeemFeedback(soundEnabled, hapticsEnabled);
        setNotice({ kind: 'success', text: strings.importSuccess });
      } catch {
        triggerIncorrectFeedback(soundEnabled, hapticsEnabled);
        setNotice({ kind: 'error', text: strings.importErrorInvalid });
      }
    };
    reader.onerror = () => {
      triggerIncorrectFeedback(soundEnabled, hapticsEnabled);
      setNotice({ kind: 'error', text: strings.importErrorInvalid });
    };
    reader.readAsText(file);
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={() => {
        setNotice(null);
        onClose();
      }}
      testId="import-progress-sheet"
      ariaLabelledBy="import-progress-sheet-title"
      maxWidthClass="max-w-[520px]"
      zIndexClass="z-40"
    >
      {/* Header */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b px-5 pb-4 pt-2"
        style={{ borderColor: 'var(--app-border)' }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
            style={{
              backgroundColor: 'var(--app-accent-soft)',
              color: 'var(--app-accent)',
            }}
          >
            <Upload className="h-5 w-5" aria-hidden="true" />
          </span>
          <h2
            id="import-progress-sheet-title"
            className="truncate text-base font-bold sm:text-lg"
            style={{ color: 'var(--app-text)' }}
          >
            {strings.importSheetTitle}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            triggerTapFeedback(soundEnabled, hapticsEnabled);
            setNotice(null);
            onClose();
          }}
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

      {/* Body */}
      <div className="pb-safe flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5">
        <p className="text-sm leading-relaxed" style={{ color: 'var(--app-text-muted)' }}>
          {strings.importSheetDesc}
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={handleFileChange}
          className="hidden"
          aria-label={strings.importProgress}
        />

        <button
          type="button"
          onClick={() => {
            triggerTapFeedback(soundEnabled, hapticsEnabled);
            fileInputRef.current?.click();
          }}
          data-testid="import-sheet-pick-btn"
          className="interactive-card flex w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-[18px] border-2 border-dashed px-5 py-7 text-center"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-accent)',
            color: 'var(--app-text)',
          }}
        >
          <span
            className="flex h-12 w-12 items-center justify-center rounded-[14px]"
            style={{
              backgroundColor: 'var(--app-accent-soft)',
              color: 'var(--app-accent)',
            }}
          >
            <FileJson className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="text-sm font-bold">{strings.importSheetPickFile}</span>
          <span className="font-code max-w-full break-words text-[11px]" style={{ color: 'var(--app-text-muted)' }}>
            {strings.importSheetFileHint}
          </span>
        </button>

        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="animate-combo-pop flex items-start gap-2.5 rounded-[12px] border px-3.5 py-3 text-xs font-semibold"
            style={{
              backgroundColor:
                notice.kind === 'success' ? 'var(--app-success-bg)' : 'var(--app-error-bg)',
              borderColor:
                notice.kind === 'success'
                  ? 'var(--app-success-border)'
                  : 'var(--app-error-border)',
              color:
                notice.kind === 'success' ? 'var(--app-success)' : 'var(--app-error)',
            }}
          >
            {notice.kind === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span className="min-w-0 flex-1 break-words">{notice.text}</span>
          </div>
        )}
      </div>
    </BottomSheet>
  );
};
