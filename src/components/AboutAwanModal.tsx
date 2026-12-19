import React from 'react';
import { ExternalLink, Globe, X } from 'lucide-react';
import { APP_NAME, APP_VERSION, AppStrings, pickText } from '../l10n/strings';
import { AppLocale } from '../models/types';
import { AboutConfig } from '../services/aboutService';
import { LegalDocKind } from '../services/legalDocsService';
import { BitloopLogo } from './BitloopLogo';
import { BottomSheet } from './BottomSheet';
import { PullToRefresh } from './PullToRefresh';

interface AboutAwanModalProps {
  isOpen: boolean;
  displayVersion?: string;
  locale: AppLocale;
  aboutConfig: AboutConfig;
  strings: AppStrings;
  onPullRefresh?: () => Promise<boolean>;
  onOpenLegalDoc?: (kind: LegalDocKind) => void;
  onClose: () => void;
}

const GithubMarkSvg: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
  </svg>
);

const TikTokMarkSvg: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
  </svg>
);

const InstagramMarkSvg: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

const YouTubeMarkSvg: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.92 4.78 12 4.78 12 4.78s-5.92 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95C2 8.92 2 12 2 12s0 3.08.42 4.81a2.75 2.75 0 0 0 1.94 1.95c1.72.46 7.64.46 7.64.46s5.92 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95C22 15.08 22 12 22 12s0-3.08-.42-4.81ZM10 15.1V8.9L15.2 12 10 15.1Z" />
  </svg>
);

const XMarkSvg: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </svg>
);

const LinkedInMarkSvg: React.FC = () => (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
  </svg>
);

function renderSocialIcon(platform: string): React.ReactNode {
  switch (platform.toLowerCase()) {
    case 'github':
      return <GithubMarkSvg />;
    case 'tiktok':
      return <TikTokMarkSvg />;
    case 'instagram':
      return <InstagramMarkSvg />;
    case 'youtube':
      return <YouTubeMarkSvg />;
    case 'x':
    case 'twitter':
      return <XMarkSvg />;
    case 'linkedin':
      return <LinkedInMarkSvg />;
    case 'website':
    default:
      return <Globe className="h-5 w-5" aria-hidden="true" />;
  }
}

export const AboutAwanModal: React.FC<AboutAwanModalProps> = React.memo(
  ({
    isOpen,
    displayVersion = APP_VERSION,
    locale,
    aboutConfig,
    strings,
    onPullRefresh,
    onOpenLegalDoc,
    onClose,
  }) => {
    const subtitleText =
      locale === 'en'
        ? `Created by ${aboutConfig.creatorName}`
        : `Dibuat oleh ${aboutConfig.creatorName}`;
    const connectLabel =
      locale === 'en'
        ? `Connect with ${aboutConfig.creatorName}`
        : `Terhubung dengan ${aboutConfig.creatorName}`;

    return (
      <BottomSheet
        isOpen={isOpen}
        onClose={onClose}
        testId="about-awan-modal"
        ariaLabelledBy="about-awan-title"
        maxWidthClass="max-w-[540px]"
        zIndexClass="z-40"
      >
        {/* Header */}
        <div
          className="flex shrink-0 items-center justify-between gap-3 border-b px-5 pb-4 pt-2"
          style={{ borderColor: 'var(--app-border)' }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <BitloopLogo size="sm" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2
                  id="about-awan-title"
                  className="truncate text-base font-extrabold tracking-tight"
                  style={{ color: 'var(--app-text)' }}
                >
                  {APP_NAME} {displayVersion}
                </h2>
              </div>
              <p
                className="truncate text-xs font-medium"
                style={{ color: 'var(--app-text-muted)' }}
              >
                {subtitleText}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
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

        {/* Scrollable Body with Pull-to-Refresh */}
        <PullToRefresh
          mode="container"
          locale={locale}
          disabled={!onPullRefresh}
          onRefresh={onPullRefresh ?? (async () => false)}
          testId="about-pull-to-refresh"
          className="pb-safe flex-1 overflow-y-auto overscroll-contain"
          contentClassName="space-y-5 px-5 py-5"
        >
          {/* Creator Message (synced from about.json or bundled fallback) */}
          <div
            className="rounded-[16px] border p-4"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-border)',
            }}
          >
            <p
              data-testid="about-bio-text"
              className="break-words text-sm leading-relaxed"
              style={{ color: 'var(--app-text)' }}
            >
              {pickText(aboutConfig.bio, locale)}
            </p>
            <p
              data-testid="about-subtext"
              className="mt-3 break-words border-t pt-2.5 text-xs font-medium"
              style={{
                borderColor: 'var(--app-border)',
                color: 'var(--app-text-muted)',
              }}
            >
              {pickText(aboutConfig.subtext, locale)}
            </p>
          </div>

          {/* Dynamic Social Media Cards */}
          <div>
            <p
              className="mb-2.5 text-xs font-bold tracking-wider uppercase"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {connectLabel}
            </p>
            <div className="space-y-2.5">
              {aboutConfig.socials.map((social, idx) => (
                <a
                  key={`${social.platform}-${idx}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={`about-social-${social.platform}`}
                  className="interactive-card animate-stagger-item group flex min-h-[56px] w-full items-center justify-between gap-3 rounded-[14px] border px-4 py-3 text-left"
                  style={{
                    backgroundColor: 'var(--app-bg)',
                    borderColor: 'var(--app-border)',
                    color: 'var(--app-text)',
                    ['--stagger-i' as string]: idx,
                  }}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="icon-pop-hover flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border"
                      style={{
                        backgroundColor: 'var(--app-surface)',
                        borderColor: 'var(--app-border)',
                        color: 'var(--app-accent)',
                      }}
                    >
                      {renderSocialIcon(social.platform)}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-bold leading-tight">
                        {social.label}
                      </div>
                      <div
                        className="mt-0.5 truncate text-xs"
                        style={{ color: 'var(--app-text-muted)' }}
                      >
                        {social.handle}
                      </div>
                    </div>
                  </div>

                  <ExternalLink
                    className="icon-arrow-nudge h-4 w-4 shrink-0"
                    style={{ color: 'var(--app-text-muted)' }}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {onOpenLegalDoc && (
            <div
              className="flex flex-wrap items-center justify-center gap-2 border-t pt-4 text-xs font-semibold"
              style={{ borderColor: 'var(--app-border)', color: 'var(--app-text-muted)' }}
            >
              <button
                type="button"
                data-testid="about-privacy-link"
                onClick={() => onOpenLegalDoc('privacy')}
                className="min-h-[44px] cursor-pointer px-2 hover:underline"
              >
                {strings.legalPrivacyShort}
              </button>
              <span aria-hidden="true">•</span>
              <button
                type="button"
                data-testid="about-terms-link"
                onClick={() => onOpenLegalDoc('terms')}
                className="min-h-[44px] cursor-pointer px-2 hover:underline"
              >
                {strings.legalTermsShort}
              </button>
            </div>
          )}
        </PullToRefresh>
      </BottomSheet>
    );
  }
);

AboutAwanModal.displayName = 'AboutAwanModal';
