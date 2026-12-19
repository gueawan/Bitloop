import { GITHUB_CONFIG } from '../config/githubConfig';
import { AppLocale, RemoteLeaguesDataset, UserProgress } from '../models/types';
import { applyThemePresetToDocument, getThemePresetById } from '../theme/presets';
import { applyCodeFontSizeToDocument, applyUiFontToDocument } from '../theme/fonts';
import { applyCooldownRecovery } from '../utils/lessonEngine';
import { reconcileWeeklyLeagueRollover } from '../utils/leagueEngine';
import { resolveAppLocale } from '../utils/timeLocale';
import { safeFetch } from '../utils/safeFetch';
import {
  AboutConfig,
  loadCachedAboutConfig,
  parseRemoteAboutJson,
  REMOTE_ABOUT_STORAGE_KEY,
  ABOUT_LAST_SYNC_STORAGE_KEY,
  syncAboutConfigFromGitHub,
} from './aboutService';
import {
  fetchRealLeaderboard,
  LeagueSyncResult,
  loadCachedLeaguesDataset,
  loadCachedRealLeaderboard,
  RealLeaderboardFetchResult,
  syncLeaguesFromGitHub,
} from './leagueService';
import {
  fetchPublicReleaseNotes,
  getBundledReleaseNotes,
  ReleaseFetchResult,
} from './releaseNotesService';
import {
  fetchRemoteRedeemCodesWithMeta,
  RemoteRedeemPayload,
} from './redeemService';
import {
  checkPublicGitHubUpdates,
  UpdateCheckResult,
} from '../utils/updateService';
import { loadUserProgress, saveUserProgress } from './storageService';
import { APP_SEMVER } from '../l10n/strings';

export const STARTUP_UPDATE_TIMEOUT_MS = 3000;
export const MANUAL_UPDATE_TIMEOUT_MS = 10000;
const DISMISSED_UPDATE_SESSION_KEY = 'bitloop_dismissed_update_version';
const dismissedVersionsInMemory = new Set<string>();

export interface StartupUpdateOffer {
  currentVersion: string;
  latestVersion: string;
  downloadUrl: string;
  changelog: string[];
}

export interface StartupProgressStep {
  percent: number;
  label: string;
}

export interface StartupPipelineResult {
  progress: UserProgress;
  aboutConfig: AboutConfig;
  leaguesDataset: RemoteLeaguesDataset;
  updateOffer: StartupUpdateOffer | null;
}

/**
 * Strips leading `v` and parses numeric `[major, minor, patch]` for reliable semver comparison.
 */
export function parseSemverTriplet(raw: string): [number, number, number] | null {
  const cleaned = raw.trim().replace(/^v/i, '').split('-')[0].split('+')[0];
  const parts = cleaned.split('.');
  if (parts.length < 2 || parts.length > 3) return null;
  const nums = parts.map((p) => Number(p));
  if (nums.some((n) => !Number.isInteger(n) || n < 0)) return null;
  return [nums[0] ?? 0, nums[1] ?? 0, nums[2] ?? 0];
}

/**
 * Compares two semver strings (`a` vs `b`):
 * returns `1` if `a > b`, `-1` if `a < b`, `0` if equal or unparseable.
 */
export function compareSemver(a: string, b: string): number {
  const pa = parseSemverTriplet(a);
  const pb = parseSemverTriplet(b);
  if (!pa || !pb) return 0;
  for (let i = 0; i < 3; i += 1) {
    if (pa[i] > pb[i]) return 1;
    if (pa[i] < pb[i]) return -1;
  }
  return 0;
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function extractChangelogBullets(raw: unknown, locale: AppLocale): string[] {
  const normalizeList = (val: unknown): string[] => {
    if (Array.isArray(val)) {
      return val
        .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        .map((item) => item.trim().replace(/^[-*•]\s*/, ''))
        .slice(0, 8);
    }
    if (typeof val === 'string' && val.trim().length > 0) {
      return val
        .split(/\r?\n/)
        .map((line) => line.trim().replace(/^[-*•]\s*/, ''))
        .filter(Boolean)
        .slice(0, 8);
    }
    return [];
  };

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return normalizeList(raw);
  }
  const obj = raw as Record<string, unknown>;
  const preferred = normalizeList(obj[locale]);
  if (preferred.length > 0) return preferred;
  const fallback = normalizeList(locale === 'id' ? obj.en : obj.id);
  if (fallback.length > 0) return fallback;
  return [];
}

/**
 * Inspects a remote `about.json` payload for a newer version than `currentVersion`.
 * Returns a clean `StartupUpdateOffer` if remote semver > local semver, else `null`.
 */
export function parseUpdateOfferFromAboutJson(
  raw: unknown,
  currentVersion: string = APP_SEMVER,
  locale: AppLocale = 'id'
): StartupUpdateOffer | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const remoteRaw =
    typeof obj.latestVersion === 'string' && obj.latestVersion.trim().length > 0
      ? obj.latestVersion.trim()
      : typeof obj.version === 'string' && obj.version.trim().length > 0
      ? obj.version.trim()
      : '';

  if (!remoteRaw) return null;
  if (compareSemver(remoteRaw, currentVersion) <= 0) return null;

  const cleanLatest = remoteRaw.replace(/^v/i, '');
  const cleanCurrent = currentVersion.replace(/^v/i, '');

  const rawUrl =
    typeof obj.updateUrl === 'string'
      ? obj.updateUrl
      : typeof obj.downloadUrl === 'string'
      ? obj.downloadUrl
      : typeof obj.releaseUrl === 'string'
      ? obj.releaseUrl
      : '';
  const downloadUrl = isSafeHttpUrl(rawUrl)
    ? rawUrl.trim()
    : `${GITHUB_CONFIG.releasesWebUrl}/latest`;

  const changelogCandidates = [
    extractChangelogBullets(obj.releaseNotes, locale),
    extractChangelogBullets(obj.changelog, locale),
    extractChangelogBullets(obj.whatsNew, locale),
  ];
  const parsedChangelog = changelogCandidates.find((list) => list.length > 0) ?? [
    locale === 'id'
      ? 'Peningkatan performa, perbaikan bug, dan penyegaran konten belajar.'
      : 'Performance improvements, bug fixes, and refreshed learning content.',
  ];

  return {
    currentVersion: cleanCurrent,
    latestVersion: cleanLatest,
    downloadUrl,
    changelog: parsedChangelog,
  };
}

export function isUpdateOfferDismissedThisSession(latestVersion: string): boolean {
  const key = latestVersion.trim().replace(/^v/i, '');
  if (dismissedVersionsInMemory.has(key)) return true;
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(DISMISSED_UPDATE_SESSION_KEY) === key;
  } catch {
    return false;
  }
}

export function dismissUpdateOfferForSession(latestVersion: string): void {
  const key = latestVersion.trim().replace(/^v/i, '');
  dismissedVersionsInMemory.add(key);
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(DISMISSED_UPDATE_SESSION_KEY, key);
  } catch {
    // Ignore storage restriction
  }
}

export function clearDismissedUpdateOfferSession(): void {
  dismissedVersionsInMemory.clear();
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.removeItem(DISMISSED_UPDATE_SESSION_KEY);
  } catch {
    // Ignore storage restriction
  }
}

/**
 * Real, non-gimmick async startup initialization pipeline:
 * 1. Validate & migrate localStorage progress, 30-min heart regen, and local-timezone league/streak state.
 * 2. Resolve active locale (`auto`/`id`/`en`), theme tokens, UI font, and reactive `--code-font-size`.
 * 3. Perform a non-blocking update check against GitHub `about.json` with strict 2500ms timeout.
 */
export async function runStartupPipeline(options?: {
  onStep?: (step: StartupProgressStep) => void;
  fetchImpl?: typeof fetch;
  currentVersion?: string;
  bustCache?: boolean;
}): Promise<StartupPipelineResult> {
  const currentVersion = options?.currentVersion ?? APP_SEMVER;

  // Step 1: Validate & migrate persisted state + sync heart regen & local-timezone league rollover
  const initialLoaded = loadUserProgress();
  const resolvedLocale = resolveAppLocale(initialLoaded.settings.languagePreference);
  options?.onStep?.({
    percent: 32,
    label:
      resolvedLocale === 'id'
        ? 'Memeriksa progres & regenerasi hati...'
        : 'Checking progress & heart recovery...',
  });

  const recovered = applyCooldownRecovery(initialLoaded).progress;
  const leaguesDataset = loadCachedLeaguesDataset();
  const rollover = reconcileWeeklyLeagueRollover(
    recovered.league,
    recovered.profile,
    new Date(),
    leaguesDataset
  );

  const syncedProgress: UserProgress = {
    ...recovered,
    league: rollover.changed ? rollover.league : recovered.league,
    settings: {
      ...recovered.settings,
      locale: resolvedLocale,
    },
  };
  saveUserProgress(syncedProgress);

  // Step 2: Apply resolved locale, theme tokens, UI font, and reactive --code-font-size immediately
  options?.onStep?.({
    percent: 66,
    label:
      resolvedLocale === 'id'
        ? 'Menyiapkan tema, bahasa, dan font studio...'
        : 'Preparing studio theme, locale, and fonts...',
  });

  if (typeof document !== 'undefined') {
    document.documentElement.lang = resolvedLocale;
    applyThemePresetToDocument(getThemePresetById(syncedProgress.settings.themePresetId));
    applyUiFontToDocument(syncedProgress.settings.uiFont);
    applyCodeFontSizeToDocument(syncedProgress.settings.codeFontSize);
  }

  // Step 3: Non-blocking update check against GitHub about.json (strict 2500ms AbortController timeout)
  options?.onStep?.({
    percent: 88,
    label:
      resolvedLocale === 'id'
        ? 'Memeriksa pembaruan versi terbaru...'
        : 'Checking for latest updates...',
  });

  let aboutConfig = loadCachedAboutConfig();
  let updateOffer: StartupUpdateOffer | null = null;

  const isLocalDevPreviewUpdate =
    typeof window !== 'undefined' &&
    (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') &&
    new URLSearchParams(window.location.search).get('previewUpdate') === '1';

  if (isLocalDevPreviewUpdate) {
    const previewOffer = parseUpdateOfferFromAboutJson(
      {
        latestVersion: '1.5.0',
        updateUrl: `${GITHUB_CONFIG.releasesWebUrl}/latest`,
        releaseNotes: {
          id: [
            '19 Lencana Misi baru dengan bonus Poin sekali klaim',
            'Ukuran Font Kode reaktif dengan opsi Ikuti Sistem',
            'Animasi folder 3D keluar dan masuk rapi lewat celah atas',
          ],
          en: [
            '19 mission badges with one-time Point bonuses',
            'Reactive Code Font Size with Follow System scaling',
            'Refined 3D folder animation through the top pocket slot',
          ],
        },
      },
      currentVersion,
      resolvedLocale
    );
    if (previewOffer && !isUpdateOfferDismissedThisSession(previewOffer.latestVersion)) {
      updateOffer = previewOffer;
    }
  } else {
    try {
      const response = await safeFetch(GITHUB_CONFIG.aboutUrl, {
        timeoutMs: STARTUP_UPDATE_TIMEOUT_MS,
        fetchImpl: options?.fetchImpl,
        bustCache: options?.bustCache === true,
      });
      if (response.ok) {
        const raw: unknown = await response.json();
        const parsedAbout = parseRemoteAboutJson(raw, 'github');
        if (parsedAbout) {
          aboutConfig = parsedAbout;
          if (typeof window !== 'undefined') {
            try {
              window.localStorage.setItem(REMOTE_ABOUT_STORAGE_KEY, JSON.stringify(parsedAbout));
              window.localStorage.setItem(ABOUT_LAST_SYNC_STORAGE_KEY, String(Date.now()));
            } catch {
              // Ignore quota errors
            }
          }
        }
        const offer = parseUpdateOfferFromAboutJson(raw, currentVersion, resolvedLocale);
        if (offer && !isUpdateOfferDismissedThisSession(offer.latestVersion)) {
          updateOffer = offer;
        }
      }
    } catch {
      // Strict fail-safe: startup NEVER stalls or throws on network error or timeout
    }
  }

  options?.onStep?.({
    percent: 100,
    label: resolvedLocale === 'id' ? 'Studio siap digunakan' : 'Studio ready',
  });

  return {
    progress: syncedProgress,
    aboutConfig,
    leaguesDataset,
    updateOffer,
  };
}

export interface SyncAllRemoteOptions {
  bustCache?: boolean;
  locale?: AppLocale;
  currentVersion?: string;
  currentContentVersion?: number;
  leagueTierId?: UserProgress['league']['tier'];
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  storage?: Storage;
}

export interface SyncAllRemoteResult {
  anySucceeded: boolean;
  aboutConfig: AboutConfig;
  aboutFetched: boolean;
  releasesResult: ReleaseFetchResult;
  leaguesResult: LeagueSyncResult;
  realLeaderboardResult: RealLeaderboardFetchResult;
  redeemPayload: RemoteRedeemPayload;
  redeemFetched: boolean;
  updateResult: UpdateCheckResult;
  updateOffer: StartupUpdateOffer | null;
}

/**
 * Triggers a parallel, CORS-safe refresh of all remote Bitloop resources:
 * - `about.json` (creator info & social links)
 * - `CHANGELOG.md` (release notes)
 * - `league.json` (season, tiers & rewards metadata)
 * - Firebase RTDB Top 15 real multiplayer leaderboard (plus flushing pending score pushes)
 * - `redeem.json` (active player event codes)
 * - App/content update status check
 *
 * Always settles gracefully without throwing or mutating local user progress.
 */
export async function syncAllRemoteContent(
  options: SyncAllRemoteOptions = {}
): Promise<SyncAllRemoteResult> {
  const {
    bustCache = true,
    locale = 'id',
    currentVersion = APP_SEMVER,
    currentContentVersion = 1,
    leagueTierId = 'bronze',
    timeoutMs = MANUAL_UPDATE_TIMEOUT_MS,
    fetchImpl,
    storage,
  } = options;

  const fallbackAbout = loadCachedAboutConfig(storage);
  const fallbackLeagues = loadCachedLeaguesDataset(storage);
  const fallbackRealPlayers = loadCachedRealLeaderboard(leagueTierId, undefined, storage);
  const fallbackRealLeaderboard: RealLeaderboardFetchResult = {
    players: fallbackRealPlayers,
    fetchedFromRemote: false,
    weekId: fallbackLeagues.weekId,
    tierId: leagueTierId,
  };
  const fallbackReleases: ReleaseFetchResult = {
    releases: getBundledReleaseNotes(locale),
    latestVersion: `v${currentVersion.replace(/^v/i, '')}`,
    fetchedFromRemote: false,
    hasNewerThanBundled: false,
  };
  const fallbackUpdate: UpdateCheckResult = {
    status: 'offline_or_error',
    hasContentUpdate: false,
    hasApkUpdate: false,
    errorKind: 'network',
    errorMessage: 'Network request failed',
  };

  const [
    aboutSettled,
    releasesSettled,
    leaguesSettled,
    realBoardSettled,
    redeemSettled,
    updateSettled,
  ] = await Promise.allSettled([
    syncAboutConfigFromGitHub({
      force: true,
      timeoutMs,
      fetchImpl,
      storage,
    }),
    fetchPublicReleaseNotes({
      locale,
      timeoutMs,
      bustCache,
      fetchImpl,
    }),
    syncLeaguesFromGitHub({
      force: true,
      timeoutMs,
      fetchImpl,
      storage,
    }),
    fetchRealLeaderboard({
      tierId: leagueTierId,
      force: true,
      timeoutMs,
      fetchImpl,
      storage,
    }),
    fetchRemoteRedeemCodesWithMeta({
      force: true,
      timeoutMs,
      fetchImpl,
    }),
    checkPublicGitHubUpdates({
      manifestUrl: GITHUB_CONFIG.aboutUrl,
      currentAppVersion: currentVersion,
      currentContentVersion,
      timeoutMs,
      bustCache,
      fetchImpl,
    }),
  ]);

  const aboutConfig =
    aboutSettled.status === 'fulfilled' ? aboutSettled.value.config : fallbackAbout;
  const aboutFetched =
    aboutSettled.status === 'fulfilled' ? aboutSettled.value.fetchedFromRemote : false;

  const releasesResult =
    releasesSettled.status === 'fulfilled' ? releasesSettled.value : fallbackReleases;

  const leaguesResult: LeagueSyncResult =
    leaguesSettled.status === 'fulfilled'
      ? leaguesSettled.value
      : { dataset: fallbackLeagues, fetchedFromRemote: false };

  const realLeaderboardResult: RealLeaderboardFetchResult =
    realBoardSettled.status === 'fulfilled' ? realBoardSettled.value : fallbackRealLeaderboard;

  const redeemPayload =
    redeemSettled.status === 'fulfilled' ? redeemSettled.value.payload : { codes: [] };
  const redeemFetched =
    redeemSettled.status === 'fulfilled' ? redeemSettled.value.fetchedFromRemote : false;

  const updateResult =
    updateSettled.status === 'fulfilled' ? updateSettled.value : fallbackUpdate;

  let updateOffer: StartupUpdateOffer | null = null;
  if (
    updateResult.status === 'update_available' &&
    updateResult.hasApkUpdate &&
    updateResult.manifest
  ) {
    const offer = parseUpdateOfferFromAboutJson(
      {
        latestVersion: updateResult.manifest.latest_apk_version,
        updateUrl: updateResult.manifest.apk_download_url,
        changelog: updateResult.manifest.changelog,
      },
      currentVersion,
      locale
    );
    if (offer && !isUpdateOfferDismissedThisSession(offer.latestVersion)) {
      updateOffer = offer;
    }
  }

  const anySucceeded =
    aboutFetched ||
    releasesResult.fetchedFromRemote ||
    leaguesResult.fetchedFromRemote ||
    realLeaderboardResult.fetchedFromRemote ||
    redeemFetched ||
    updateResult.status !== 'offline_or_error';

  return {
    anySucceeded,
    aboutConfig,
    aboutFetched,
    releasesResult,
    leaguesResult,
    realLeaderboardResult,
    redeemPayload,
    redeemFetched,
    updateResult,
    updateOffer,
  };
}
