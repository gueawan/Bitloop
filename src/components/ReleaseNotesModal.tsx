import React, { useEffect, useState } from 'react';
import { Check, ExternalLink, Info, Play, RefreshCw, X } from 'lucide-react';
import { GITHUB_CONFIG } from '../config/githubConfig';
import { APP_NAME, AppStrings } from '../l10n/strings';
import { AppLocale } from '../models/types';
import {
  formatReleaseDate,
  isReleaseAutoShowDismissed,
  ReleaseChangeTag,
  ReleaseEntry,
  setReleaseAutoShowDismissed,
} from '../services/releaseNotesService';
import { triggerTapFeedback } from '../services/audioHapticService';
import { classifyInlineCodeToken } from '../utils/inlineCodeFormat';
import { BitloopLogo } from './BitloopLogo';
import { BottomSheet } from './BottomSheet';
import { PullToRefresh } from './PullToRefresh';

interface ReleaseNotesModalProps {
  isOpen: boolean;
  displayVersion: string;
  releases: ReleaseEntry[];
  isSyncing: boolean;
  locale: AppLocale;
  strings: AppStrings;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onPullRefresh?: () => Promise<boolean>;
  onStartLearning: () => void;
  onOpenAbout?: () => void;
  onClose: () => void;
}

const GithubGlyphSvg: React.FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

/**
 * Renders inline `code` segments inside release notes as clean IBM Plex Mono chips.
 */
function renderFormattedInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((segment, index) => {
    if (segment.startsWith('`') && segment.endsWith('`') && segment.length > 2) {
      const classified = classifyInlineCodeToken(segment.slice(1, -1));
      const layoutClass =
        classified.kind === 'short'
          ? 'inline-block whitespace-nowrap align-baseline'
          : 'inline-block max-w-full align-baseline break-all code-chip-wrap';
      return (
        <code
          key={index}
          className={`font-code mx-0.5 rounded-[6px] border px-1.5 py-0.5 text-[11px] font-medium leading-snug ${layoutClass}`}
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
    return <React.Fragment key={index}>{segment}</React.Fragment>;
  });
}

function getTagStyles(tag: ReleaseChangeTag): React.CSSProperties {
  if (tag === 'NEW') {
    return {
      backgroundColor: 'var(--app-accent-soft)',
      borderColor: 'var(--app-accent)',
      color: 'var(--app-accent)',
    };
  }
  if (tag === 'FIX') {
    return {
      backgroundColor: 'var(--app-warning-bg)',
      borderColor: 'var(--app-warning-border)',
      color: 'var(--app-warning)',
    };
  }
  return {
    backgroundColor: 'var(--app-success-bg)',
    borderColor: 'var(--app-success-border)',
    color: 'var(--app-success)',
  };
}

export const ReleaseNotesModal: React.FC<ReleaseNotesModalProps> = ({
  isOpen,
  displayVersion,
  releases,
  isSyncing,
  locale,
  strings,
  soundEnabled,
  hapticsEnabled,
  onPullRefresh,
  onStartLearning,
  onClose,
}) => {
  const latestTag = releases[0]?.version ?? displayVersion;
  const [dontShowAgain, setDontShowAgain] = useState<boolean>(() =>
    isReleaseAutoShowDismissed(latestTag)
  );

  useEffect(() => {
    if (isOpen) {
      setDontShowAgain(isReleaseAutoShowDismissed(latestTag));
    }
  }, [isOpen, latestTag]);

  const handleToggleDontShow = (checked: boolean) => {
    triggerTapFeedback(soundEnabled, hapticsEnabled);
    setDontShowAgain(checked);
    setReleaseAutoShowDismissed(latestTag, checked);
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      testId="release-notes-modal"
      ariaLabelledBy="release-notes-title"
      maxWidthClass="max-w-[580px]"
      zIndexClass="z-40"
    >
      {/* Header: BitloopLogo + Bitloop + Solid Accent Version Pill + Close X */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b px-5 pb-4 pt-2"
        style={{ borderColor: 'var(--app-border)' }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <BitloopLogo size="sm" />
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h2
              id="release-notes-title"
              className="text-lg font-extrabold tracking-tight"
              style={{ color: 'var(--app-text)' }}
            >
              {APP_NAME}
            </h2>
            <span
              data-testid="release-notes-version-badge"
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums"
              style={{
                backgroundColor: 'var(--app-accent)',
                color: 'var(--app-on-accent)',
              }}
            >
              {displayVersion}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            triggerTapFeedback(soundEnabled, hapticsEnabled);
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

      {/* Scrollable Body with Pull-to-Refresh (overscroll-contain + cleanly clipped inside rounded sheet) */}
      <PullToRefresh
        mode="container"
        locale={locale}
        disabled={!onPullRefresh}
        onRefresh={onPullRefresh ?? (async () => false)}
        testId="release-notes-pull-to-refresh"
        className="flex-1 overflow-y-auto overscroll-contain"
        contentClassName="space-y-4 px-5 py-4"
      >
        {/* Top Local Info Card */}
        <div
          className="flex items-start gap-3 rounded-[16px] border p-3.5"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
          }}
        >
          <span
            className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px]"
            style={{
              backgroundColor: 'var(--app-accent-soft)',
              color: 'var(--app-accent)',
            }}
          >
            <Info className="h-4 w-4" aria-hidden="true" />
          </span>
          <p
            className="min-w-0 flex-1 break-words text-xs leading-relaxed sm:text-sm"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {strings.releaseNotesInfoNote}
          </p>
        </div>

        {/* Section Header: "Release Notes" + "CHANGELOG.md" external link */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            <h3
              className="text-sm font-bold tracking-tight"
              style={{ color: 'var(--app-text)' }}
            >
              {strings.releaseNotesTitle}
            </h3>
            {isSyncing && (
              <span
                className="inline-flex items-center gap-1 text-[11px] font-medium"
                style={{ color: 'var(--app-text-muted)' }}
              >
                <RefreshCw className="h-3 w-3 animate-spin" aria-hidden="true" />
                <span>{strings.releaseNotesSyncing}</span>
              </span>
            )}
          </div>

          <a
            href={GITHUB_CONFIG.changelogWebUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="release-notes-changelog-link"
            className="interactive-card inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border px-3 py-1.5 text-xs font-semibold"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-accent)',
            }}
          >
            <span className="font-code">{strings.releaseNotesChangelogLink}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Release Entries */}
        <div className="space-y-4">
          {releases.map((entry, entryIndex) => {
            const isNewest = entryIndex === 0;
            return (
              <article
                key={entry.version}
                className="rounded-[18px] border p-4"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: isNewest ? 'var(--app-accent)' : 'var(--app-border)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-code rounded-[8px] border px-2 py-0.5 text-xs font-bold tabular-nums"
                      style={{
                        backgroundColor: 'var(--app-surface)',
                        borderColor: 'var(--app-border)',
                        color: 'var(--app-text)',
                      }}
                    >
                      {entry.version}
                    </span>

                    {isNewest && (
                      <span
                        data-testid="release-notes-latest-badge"
                        className="rounded-full px-2 py-0.5 text-[10px] font-extrabold tracking-wider uppercase"
                        style={{
                          backgroundColor: 'var(--app-accent)',
                          color: 'var(--app-on-accent)',
                        }}
                      >
                        {strings.releaseNotesLatestBadge}
                      </span>
                    )}
                  </div>

                  <time
                    dateTime={entry.publishedAt}
                    className="text-xs font-medium tabular-nums"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {formatReleaseDate(entry.publishedAt, locale)}
                  </time>
                </div>

                {entry.title && entry.title !== entry.version && (
                  <p
                    className="mt-2 text-sm font-bold"
                    style={{ color: 'var(--app-text)' }}
                  >
                    {entry.title}
                  </p>
                )}

                <div className="mt-3 space-y-2">
                  {entry.changes.map((change, itemIdx) => (
                    <div
                      key={`${entry.version}-${itemIdx}`}
                      className="flex items-start gap-2.5 rounded-[12px] border px-3 py-2.5"
                      style={{
                        backgroundColor: 'var(--app-surface)',
                        borderColor: 'var(--app-border)',
                      }}
                    >
                      <span
                        className="mt-0.5 inline-flex shrink-0 items-center rounded-[6px] border px-1.5 py-0.5 text-[10px] font-extrabold tracking-wider"
                        style={getTagStyles(change.tag)}
                      >
                        {change.tag}
                      </span>
                      <p
                        className="min-w-0 flex-1 break-words text-xs leading-relaxed sm:text-[13px]"
                        style={{ color: 'var(--app-text)' }}
                      >
                        {renderFormattedInlineCode(change.text)}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </PullToRefresh>

      {/* Footer: Don't Show Again Checkbox + Start Learning Primary CTA + GitHub/Info Secondary */}
      <div
        className="pb-safe shrink-0 space-y-3 border-t px-5 pt-3.5"
        style={{
          borderColor: 'var(--app-border)',
          backgroundColor: 'var(--app-surface)',
        }}
      >
        <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 select-none">
          <span
            className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border transition-colors"
            style={{
              backgroundColor: dontShowAgain ? 'var(--app-accent)' : 'var(--app-bg)',
              borderColor: dontShowAgain ? 'var(--app-accent)' : 'var(--app-border)',
              color: 'var(--app-on-accent)',
            }}
          >
            <input
              type="checkbox"
              data-testid="release-notes-dont-show-checkbox"
              checked={dontShowAgain}
              onChange={(e) => handleToggleDontShow(e.target.checked)}
              className="sr-only"
            />
            {dontShowAgain && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
          </span>
          <span
            className="text-xs font-medium"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {strings.releaseNotesDontShowAgain}
          </span>
        </label>

        <div className="flex items-center gap-2.5">
          <a
            href={GITHUB_CONFIG.repoWebUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              triggerTapFeedback(soundEnabled, hapticsEnabled);
            }}
            data-testid="release-notes-info-btn"
            className="interactive-card inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-semibold whitespace-nowrap"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            <GithubGlyphSvg />
            <span>GitHub</span>
          </a>

          <button
            type="button"
            onClick={() => {
              triggerTapFeedback(soundEnabled, hapticsEnabled);
              onStartLearning();
            }}
            data-testid="release-notes-start-btn"
            className="tactile-btn inline-flex min-h-[46px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-bold whitespace-nowrap"
            style={{
              backgroundColor: 'var(--app-accent)',
              borderColor: 'var(--app-accent-depth)',
              color: 'var(--app-on-accent)',
            }}
          >
            <Play className="h-4 w-4 fill-current shrink-0" aria-hidden="true" />
            <span>{strings.releaseNotesStartLearning}</span>
          </button>
        </div>
      </div>
    </BottomSheet>
  );
};
