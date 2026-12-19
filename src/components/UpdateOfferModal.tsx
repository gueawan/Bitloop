import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Download, Sparkles, X } from 'lucide-react';
import { AppLocale } from '../models/types';
import { StartupUpdateOffer } from '../services/startupService';
import { acquireBodyScrollLock } from '../utils/scrollLock';

interface UpdateOfferModalProps {
  offer: StartupUpdateOffer | null;
  locale: AppLocale;
  onUpdateNow: (url: string) => void;
  onDismissLater: (latestVersion: string) => void;
}

export const UpdateOfferModal: React.FC<UpdateOfferModalProps> = ({
  offer,
  locale,
  onUpdateNow,
  onDismissLater,
}) => {
  useEffect(() => {
    if (!offer) return;
    return acquireBodyScrollLock();
  }, [offer]);

  useEffect(() => {
    if (!offer) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDismissLater(offer.latestVersion);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [offer, onDismissLater]);

  if (!offer || typeof document === 'undefined') return null;

  const isId = locale === 'id';
  const title = isId ? 'Pembaruan Tersedia' : 'Update Available';
  const subtitle = isId
    ? 'Versi terbaru Bitloop sudah siap diunduh dengan pembaruan baru.'
    : 'A newer version of Bitloop is ready with fresh improvements.';
  const whatsNewLabel = isId ? 'Apa yang Baru' : "What's New";
  const updateNowLabel = isId ? 'Perbarui Sekarang' : 'Update Now';
  const laterLabel = isId ? 'Nanti Saja' : 'Later';
  const closeLabel = isId ? 'Tutup' : 'Close';

  return createPortal(
    <div
      data-testid="update-offer-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--app-scrim)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="update-offer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onDismissLater(offer.latestVersion);
        }
      }}
    >
      <div
        className="animate-fade-in flex max-h-[86dvh] w-full max-w-[440px] flex-col overflow-hidden rounded-[22px] border"
        style={{
          backgroundColor: 'var(--app-surface)',
          borderColor: 'var(--app-border)',
          color: 'var(--app-text)',
          boxShadow: 'var(--app-folder-shadow)',
        }}
      >
        <div
          className="flex shrink-0 items-center justify-between gap-3 border-b px-5 py-4"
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
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2
                id="update-offer-title"
                className="truncate text-base font-extrabold tracking-tight"
              >
                {title}
              </h2>
              <div
                data-testid="update-offer-version-badge"
                className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-bold tabular-nums"
                style={{ color: 'var(--app-accent)' }}
              >
                <span>v{offer.currentVersion}</span>
                <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>v{offer.latestVersion}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onDismissLater(offer.latestVersion)}
            aria-label={closeLabel}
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

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          <p className="text-xs leading-relaxed" style={{ color: 'var(--app-text-muted)' }}>
            {subtitle}
          </p>

          <div
            className="rounded-[16px] border p-4"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-border)',
            }}
          >
            <p
              className="text-[11px] font-bold tracking-wider uppercase"
              style={{ color: 'var(--app-accent)' }}
            >
              {whatsNewLabel}
            </p>
            <ul
              data-testid="update-offer-changelog"
              className="mt-2.5 space-y-2 text-xs leading-relaxed"
              style={{ color: 'var(--app-text)' }}
            >
              {offer.changelog.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: 'var(--app-accent)' }}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="flex shrink-0 flex-col gap-2 border-t px-5 py-4 sm:flex-row-reverse"
          style={{ borderColor: 'var(--app-border)' }}
        >
          <button
            type="button"
            data-testid="update-offer-primary-btn"
            onClick={() => onUpdateNow(offer.downloadUrl)}
            className="tactile-btn flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-bold"
            style={{
              backgroundColor: 'var(--app-accent)',
              borderColor: 'var(--app-accent-depth)',
              color: 'var(--app-on-accent)',
            }}
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{updateNowLabel}</span>
          </button>

          <button
            type="button"
            data-testid="update-offer-later-btn"
            onClick={() => onDismissLater(offer.latestVersion)}
            className="interactive-card flex min-h-[46px] cursor-pointer items-center justify-center rounded-[14px] border px-4 text-sm font-semibold sm:min-w-[120px]"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            {laterLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
