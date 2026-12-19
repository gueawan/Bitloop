import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  CloudDownload,
  ExternalLink,
  RefreshCw,
  WifiOff,
  X,
} from 'lucide-react';
import { GITHUB_CONFIG } from '../config/githubConfig';
import { AppLocale } from '../models/types';
import { APP_VERSION, getStrings, pickText } from '../l10n/strings';
import { UpdateCheckResult } from '../utils/updateService';
import { BottomSheet } from './BottomSheet';

function getSafeDownloadUrl(candidate?: string): string {
  if (typeof candidate === 'string' && candidate.trim().startsWith('https://')) {
    return candidate.trim();
  }
  return GITHUB_CONFIG.releasesWebUrl;
}

interface UpdateDialogProps {
  isOpen: boolean;
  isChecking: boolean;
  result: UpdateCheckResult | null;
  contentVersion: number;
  displayVersion?: string;
  locale: AppLocale;
  onRetry: () => void;
  onClose: () => void;
}

export const UpdateDialog: React.FC<UpdateDialogProps> = ({
  isOpen,
  isChecking,
  result,
  contentVersion,
  displayVersion = APP_VERSION,
  locale,
  onRetry,
  onClose,
}) => {
  const [downloadOpened, setDownloadOpened] = useState(false);

  const strings = getStrings(locale);

  useEffect(() => {
    if (!isOpen || isChecking) {
      setDownloadOpened(false);
    }
  }, [isOpen, isChecking]);

  const apkDownloadUrl = getSafeDownloadUrl(result?.manifest?.apk_download_url);

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      testId="update-dialog"
      ariaLabelledBy="update-dialog-title"
      maxWidthClass="max-w-[500px]"
      zIndexClass="z-[45]"
    >
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b px-5 pb-4 pt-2"
        style={{ borderColor: 'var(--app-border)' }}
      >
        <h2
          id="update-dialog-title"
          className="min-w-0 truncate text-base font-bold"
          style={{ color: 'var(--app-text)' }}
        >
          {strings.updateDialogTitle}
        </h2>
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

      <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5">
          {isChecking && (
            <div
              className="flex items-center gap-3 rounded-[14px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <RefreshCw
                className="h-5 w-5 shrink-0 animate-spin"
                style={{ color: 'var(--app-accent)' }}
                aria-hidden="true"
              />
              <p className="text-sm" style={{ color: 'var(--app-text)' }}>
                {strings.updateChecking}
              </p>
            </div>
          )}

          {!isChecking && result?.status === 'up_to_date' && (
            <div
              className="rounded-[14px] border p-4"
              style={{
                backgroundColor: 'var(--app-success-bg)',
                borderColor: 'var(--app-success-border)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2
                  className="h-5 w-5 shrink-0"
                  style={{ color: 'var(--app-success)' }}
                  aria-hidden="true"
                />
                <p
                  className="text-sm font-bold"
                  style={{ color: 'var(--app-success)' }}
                >
                  {strings.updateUpToDate}
                </p>
              </div>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: 'var(--app-text)' }}
              >
                {strings.updateUpToDateDesc}
              </p>
            </div>
          )}

          {!isChecking && result?.status === 'offline_or_error' && (() => {
            const kind = result.errorKind ?? 'network';
            const httpStatus = result.httpStatus ?? 0;
            const title =
              kind === 'http'
                ? strings.updateHttpErrorTitle(httpStatus)
                : kind === 'invalid_json'
                ? strings.updateInvalidJsonTitle
                : kind === 'timeout'
                ? strings.updateTimeoutTitle
                : strings.updateOfflineTitle;
            const desc =
              kind === 'http'
                ? strings.updateHttpErrorDesc(httpStatus)
                : kind === 'invalid_json'
                ? strings.updateInvalidJsonDesc
                : kind === 'timeout'
                ? strings.updateTimeoutDesc
                : strings.updateOfflineDesc;
            const isServerOrFormatError = kind === 'http' || kind === 'invalid_json' || kind === 'config';

            return (
              <div
                className="rounded-[14px] border p-4"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  {isServerOrFormatError ? (
                    <AlertTriangle
                      className="h-5 w-5 shrink-0"
                      style={{ color: 'var(--app-error, var(--app-warning))' }}
                      aria-hidden="true"
                    />
                  ) : kind === 'timeout' ? (
                    <Clock
                      className="h-5 w-5 shrink-0"
                      style={{ color: 'var(--app-warning)' }}
                      aria-hidden="true"
                    />
                  ) : (
                    <WifiOff
                      className="h-5 w-5 shrink-0"
                      style={{ color: 'var(--app-warning)' }}
                      aria-hidden="true"
                    />
                  )}
                  <p
                    className="text-sm font-bold"
                    style={{ color: 'var(--app-text)' }}
                  >
                    {title}
                  </p>
                </div>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {desc}
                </p>
                <p
                  data-testid="update-error-detail"
                  className="mt-2.5 rounded-[10px] border px-2.5 py-1.5 font-mono text-[11px] break-all"
                  style={{
                    backgroundColor: 'var(--app-surface)',
                    borderColor: 'var(--app-border)',
                    color: 'var(--app-text-muted)',
                  }}
                >
                  {strings.updateDiagnosticLabel}:{' '}
                  {result.errorMessage ||
                    (kind === 'http'
                      ? `HTTP ${httpStatus}`
                      : kind === 'timeout'
                      ? 'Timeout'
                      : kind === 'invalid_json'
                      ? 'Invalid JSON'
                      : 'Network error')}
                </p>
                <p
                  className="mt-3 text-xs tabular-nums"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {strings.appVersionLabel}: {displayVersion} / {strings.contentVersionLabel}: v{contentVersion}
                </p>
              </div>
            );
          })()}

          {!isChecking && result?.status === 'update_available' && result.manifest && (
            <div
              className="space-y-3 rounded-[14px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="flex items-center gap-2.5">
                <CloudDownload
                  className="h-5 w-5 shrink-0"
                  style={{ color: 'var(--app-accent)' }}
                  aria-hidden="true"
                />
                <p
                  className="text-sm font-bold"
                  style={{ color: 'var(--app-text)' }}
                >
                  {strings.updateAvailableTitle}
                </p>
              </div>

              {result.hasContentUpdate && (
                <p className="text-sm font-medium" style={{ color: 'var(--app-success)' }}>
                  {strings.updateContentApplied(result.manifest.content_version)}
                </p>
              )}

              {result.hasApkUpdate && (
                <p className="text-sm" style={{ color: 'var(--app-text)' }}>
                  {strings.updateApkAvailable(result.manifest.latest_apk_version)}
                </p>
              )}

              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--app-text-muted)' }}
              >
                {pickText(result.manifest.changelog, locale)}
              </p>

              {downloadOpened && (
                <p
                  role="status"
                  className="text-xs font-medium"
                  style={{ color: 'var(--app-success)' }}
                >
                  {strings.apkReadyNotice}
                </p>
              )}

              {result.hasApkUpdate && (
                <a
                  href={apkDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDownloadOpened(true)}
                  data-testid="update-download-apk-link"
                  className="tactile-btn flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-bold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--app-accent)',
                    color: 'var(--app-on-accent)',
                    borderColor: 'var(--app-accent-depth)',
                  }}
                >
                  <CloudDownload className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{strings.downloadAndInstall}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
      </div>

      <div
        className="pb-safe flex shrink-0 items-center justify-end gap-2.5 border-t px-5 pt-4"
        style={{ borderColor: 'var(--app-border)' }}
      >
        {!isChecking && result?.status === 'offline_or_error' && (
          <button
            type="button"
            onClick={onRetry}
            className="interactive-card flex min-h-[44px] items-center justify-center rounded-[14px] border px-4 text-sm font-semibold cursor-pointer"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            {strings.retryCheck}
          </button>
        )}
        <button
          type="button"
          onClick={onClose}
          className="tactile-btn flex min-h-[44px] items-center justify-center rounded-[14px] border px-5 text-sm font-bold cursor-pointer"
          style={{
            backgroundColor: 'var(--app-accent)',
            color: 'var(--app-on-accent)',
            borderColor: 'var(--app-accent-depth)',
          }}
        >
          {strings.close}
        </button>
      </div>
    </BottomSheet>
  );
};
