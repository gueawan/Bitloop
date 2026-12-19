import React, { useEffect, useState } from 'react';
import { BookOpen, X } from 'lucide-react';
import { AppLocale, CheatSheet, CodeFontSize } from '../models/types';
import { getStrings, pickText } from '../l10n/strings';
import { LiveHtmlPreview } from './LiveHtmlPreview';
import { BottomSheet } from './BottomSheet';

interface CheatSheetModalProps {
  isOpen: boolean;
  cheatSheet: CheatSheet | null;
  locale: AppLocale;
  codeFontSize: CodeFontSize;
  onClose: () => void;
}

export const CheatSheetModal: React.FC<CheatSheetModalProps> = ({
  isOpen,
  cheatSheet,
  locale,
  onClose,
}) => {
  const [displayedSheet, setDisplayedSheet] = useState<CheatSheet | null>(cheatSheet);

  useEffect(() => {
    if (cheatSheet) {
      setDisplayedSheet(cheatSheet);
    }
  }, [cheatSheet]);

  const activeSheet = cheatSheet ?? displayedSheet;
  const strings = getStrings(locale);

  return (
    <BottomSheet
      isOpen={isOpen && activeSheet !== null}
      onClose={onClose}
      testId="cheat-sheet-modal"
      ariaLabelledBy="cheat-sheet-title"
      maxWidthClass="max-w-[580px]"
      zIndexClass="z-[45]"
    >
      {activeSheet && (
        <>
          <div
            className="flex shrink-0 items-center justify-between gap-3 border-b px-5 pb-4 pt-2"
            style={{ borderColor: 'var(--app-border)' }}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
                style={{
                  backgroundColor: 'var(--app-accent-soft)',
                  color: 'var(--app-accent)',
                }}
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2
                id="cheat-sheet-title"
                className="truncate text-base font-bold"
                style={{ color: 'var(--app-text)' }}
              >
                {pickText(activeSheet.title, locale)}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={strings.close}
              className="interactive-card flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border cursor-pointer"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-text)',
              }}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5">
            <div className="space-y-3">
              {activeSheet.rules.map((rule, idx) => (
                <div
                  key={idx}
                  className="rounded-[14px] border p-4"
                  style={{
                    backgroundColor: 'var(--app-bg)',
                    borderColor: 'var(--app-border)',
                  }}
                >
                  <h3
                    className="text-sm font-semibold"
                    style={{ color: 'var(--app-text)' }}
                  >
                    {pickText(rule.title, locale)}
                  </h3>
                  <p
                    className="mt-1 text-sm leading-relaxed"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {pickText(rule.description, locale)}
                  </p>
                  <pre
                    className="font-code mt-3 overflow-x-auto rounded-[10px] border px-3.5 py-2.5 leading-relaxed"
                    style={{
                      fontSize: 'var(--code-font-size, 15px)',
                      backgroundColor: 'var(--app-code-bg)',
                      borderColor: 'var(--app-border)',
                      color: 'var(--app-text)',
                    }}
                  >
                    <code>{rule.syntax}</code>
                  </pre>
                </div>
              ))}
            </div>

            <div
              className="rounded-[14px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <p
                className="text-xs font-semibold"
                style={{ color: 'var(--app-accent)' }}
              >
                {pickText(activeSheet.exampleTitle, locale)}
              </p>
              <pre
                className="font-code mt-2.5 overflow-x-auto rounded-[10px] border px-3.5 py-3 leading-relaxed"
                style={{
                  fontSize: 'var(--code-font-size, 15px)',
                  backgroundColor: 'var(--app-code-bg)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <code>{activeSheet.exampleCode}</code>
              </pre>
              {activeSheet.livePreviewHtml && (
                <div className="mt-3">
                  <LiveHtmlPreview
                    html={activeSheet.livePreviewHtml}
                    label={strings.livePreviewLabel}
                    height={112}
                  />
                </div>
              )}
            </div>
          </div>

          <div
            className="pb-safe shrink-0 border-t px-5 pt-4"
            style={{ borderColor: 'var(--app-border)' }}
          >
            <button
              type="button"
              onClick={onClose}
              className="tactile-btn flex min-h-[48px] w-full items-center justify-center rounded-[14px] border px-4 text-sm font-bold cursor-pointer"
              style={{
                backgroundColor: 'var(--app-accent)',
                color: 'var(--app-on-accent)',
                borderColor: 'var(--app-accent-depth)',
              }}
            >
              {strings.close}
            </button>
          </div>
        </>
      )}
    </BottomSheet>
  );
};
