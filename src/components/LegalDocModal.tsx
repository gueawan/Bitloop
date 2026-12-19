import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ExternalLink, FileText, RefreshCw, ShieldCheck } from 'lucide-react';
import { AppLocale } from '../models/types';
import { AppStrings } from '../l10n/strings';
import {
  fetchLegalDocument,
  getBundledLegalMarkdown,
  LegalDocKind,
  LegalDocResult,
  parseSimpleMarkdown,
} from '../services/legalDocsService';
import { acquireBodyScrollLock } from '../utils/scrollLock';
import { triggerTapFeedback } from '../services/audioHapticService';
import { classifyInlineCodeToken } from '../utils/inlineCodeFormat';

interface LegalDocModalProps {
  docKind: LegalDocKind | null;
  locale: AppLocale;
  strings: AppStrings;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  zIndexClass?: string;
  onClose: () => void;
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      const classified = classifyInlineCodeToken(part.slice(1, -1));
      const layoutClass =
        classified.kind === 'short'
          ? 'inline-block whitespace-nowrap align-baseline'
          : 'inline-block max-w-full align-baseline break-all code-chip-wrap';
      return (
        <code
          key={idx}
          className={`font-code mx-0.5 rounded-[6px] border px-1.5 py-0.5 text-[0.86em] font-semibold leading-snug ${layoutClass}`}
          style={{
            backgroundColor: 'var(--app-code-bg)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-accent)',
          }}
        >
          {classified.text}
        </code>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const LegalDocModal: React.FC<LegalDocModalProps> = ({
  docKind,
  locale,
  strings,
  soundEnabled,
  hapticsEnabled,
  zIndexClass = 'z-[45]',
  onClose,
}) => {
  const [doc, setDoc] = useState<LegalDocResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!docKind) return;
    return acquireBodyScrollLock();
  }, [docKind]);

  useEffect(() => {
    if (!docKind) return;
    let cancelled = false;

    // Show immediate bundled copy while silently syncing public GitHub markdown
    setDoc({
      kind: docKind,
      markdown: getBundledLegalMarkdown(docKind, locale),
      source: 'bundled',
      webUrl:
        docKind === 'privacy'
          ? 'https://github.com/gueawan/Bitloop/blob/main/PRIVACY.md'
          : 'https://github.com/gueawan/Bitloop/blob/main/TERMS.md',
    });
    setIsLoading(true);

    void fetchLegalDocument(docKind, locale).then((result) => {
      if (cancelled) return;
      setDoc(result);
      setIsLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [docKind, locale]);

  const blocks = useMemo(
    () => (doc ? parseSimpleMarkdown(doc.markdown) : []),
    [doc]
  );

  if (!docKind || !doc || typeof document === 'undefined') return null;

  const title = docKind === 'privacy' ? strings.legalPrivacyTitle : strings.legalTermsTitle;
  const Icon = docKind === 'privacy' ? ShieldCheck : FileText;

  return createPortal(
    <div
      data-testid="legal-doc-modal"
      data-legal-kind={docKind}
      className={`animate-screen-forward fixed inset-0 ${zIndexClass} flex flex-col overflow-hidden`}
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--app-text)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-doc-title"
    >
      {/* Crisp Sticky Top Header (zero overlapping text) */}
      <header
        className="sticky top-0 z-20 flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
        style={{
          backgroundColor: 'var(--app-bg)',
          borderColor: 'var(--app-border)',
        }}
      >
        <button
          type="button"
          onClick={() => {
            triggerTapFeedback(soundEnabled, hapticsEnabled);
            onClose();
          }}
          data-testid="legal-doc-back-btn"
          className="interactive-card inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 rounded-[12px] border px-3.5 text-sm font-bold whitespace-nowrap"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{strings.back}</span>
        </button>

        <div className="flex min-w-0 items-center justify-end gap-2">
          <Icon
            className="h-4 w-4 shrink-0"
            style={{ color: 'var(--app-accent)' }}
            aria-hidden="true"
          />
          <h1
            id="legal-doc-title"
            className="truncate text-sm font-extrabold tracking-tight sm:text-base"
          >
            {title}
          </h1>
        </div>
      </header>

      {/* Scrollable Legal Reader Body */}
      <main className="pb-safe flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto w-full max-w-2xl px-4 py-6 sm:px-6 sm:py-8">
          {/* Source & GitHub Link Bar */}
          <div
            className="mb-5 flex flex-col gap-2 rounded-[14px] border px-4 py-3 text-xs sm:flex-row sm:items-center sm:justify-between"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text-muted)',
            }}
          >
            <div className="flex min-w-0 items-center gap-2">
              {isLoading ? (
                <>
                  <RefreshCw className="h-3.5 w-3.5 shrink-0 animate-spin" aria-hidden="true" />
                  <span className="leading-snug">{strings.legalLoading}</span>
                </>
              ) : (
                <span className="font-semibold leading-snug">
                  {doc.source === 'github'
                    ? strings.legalSourceGithub
                    : strings.legalSourceBundled}
                  {' · '}
                  {strings.legalLastUpdated}
                </span>
              )}
            </div>

            <a
              href={doc.webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1 self-start font-bold whitespace-nowrap underline-offset-2 hover:underline sm:self-auto"
              style={{ color: 'var(--app-accent)' }}
            >
              <span>{strings.legalOpenGithub}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Rendered Markdown Card */}
          <article
            className="space-y-4 overflow-hidden rounded-[20px] border p-4 sm:p-7"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
            }}
          >
            {blocks.map((block, idx) => {
              if (block.type === 'h1') {
                return (
                  <h2
                    key={idx}
                    className="break-words text-xl font-extrabold tracking-tight sm:text-2xl"
                    style={{ color: 'var(--app-text)' }}
                  >
                    {renderInlineCode(block.text)}
                  </h2>
                );
              }
              if (block.type === 'h2') {
                return (
                  <h3
                    key={idx}
                    className="break-words pt-2 text-base font-bold tracking-tight"
                    style={{ color: 'var(--app-accent)' }}
                  >
                    {renderInlineCode(block.text)}
                  </h3>
                );
              }
              if (block.type === 'h3') {
                return (
                  <h4
                    key={idx}
                    className="break-words pt-1 text-sm font-bold"
                    style={{ color: 'var(--app-text)' }}
                  >
                    {renderInlineCode(block.text)}
                  </h4>
                );
              }
              if (block.type === 'bullet') {
                return (
                  <div key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--app-accent)' }}
                      aria-hidden="true"
                    />
                    <p className="min-w-0 flex-1 break-words" style={{ color: 'var(--app-text)' }}>
                      {renderInlineCode(block.text)}
                    </p>
                  </div>
                );
              }
              if (block.type === 'ordered') {
                return (
                  <div key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <span
                      className="shrink-0 font-bold tabular-nums"
                      style={{ color: 'var(--app-accent)' }}
                    >
                      {block.number}.
                    </span>
                    <p className="min-w-0 flex-1 break-words" style={{ color: 'var(--app-text)' }}>
                      {renderInlineCode(block.text)}
                    </p>
                  </div>
                );
              }
              return (
                <p
                  key={idx}
                  className="break-words text-sm leading-relaxed"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {renderInlineCode(block.text)}
                </p>
              );
            })}
          </article>
        </div>
      </main>
    </div>,
    document.body
  );
};
