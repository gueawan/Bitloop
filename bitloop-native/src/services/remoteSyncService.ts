import { GITHUB_CONFIG } from '../config/githubConfig';
import { APP_SEMVER } from '../l10n/strings';
import { AppLocale, RemoteLeaguesDataset } from '../models/types';
import { safeFetch } from '../utils/safeFetch';
import { defaultKvStore, KeyValueStore } from './kvStore';
import { syncLeaguesMetadataFromGitHub } from './leagueService';
import { fetchRemoteRedeemCodes, RemoteRedeemPayload } from './redeemService';

export const ABOUT_CACHE_KEY = 'bitloop_remote_about_v1';
export const CHANGELOG_CACHE_KEY = 'bitloop_remote_changelog_v1';

export interface RemoteAboutSocialLink {
  platform: string;
  label: string;
  handle: string;
  url: string;
}

export interface RemoteAboutData {
  version?: string;
  latestVersion?: string;
  downloadUrl?: string;
  updateUrl?: string;
  creatorName?: string;
  bio?: { id?: string; en?: string } | string;
  subtext?: { id?: string; en?: string } | string;
  socials?: RemoteAboutSocialLink[];
  releaseNotes?: { id?: string[]; en?: string[] } | string[];
}

export interface UpdateOffer {
  currentVersion: string;
  latestVersion: string;
  downloadUrl: string;
  changelog: string[];
}

export interface UnifiedRemoteSyncResult {
  syncedAny: boolean;
  about: RemoteAboutData | null;
  changelogMarkdown: string | null;
  leagues: RemoteLeaguesDataset;
  redeem: RemoteRedeemPayload;
  updateOffer: UpdateOffer | null;
}

export function parseSemverTriplet(raw: string): [number, number, number] | null {
  const cleaned = raw.trim().replace(/^v/i, '').split('-')[0].split('+')[0];
  const parts = cleaned.split('.');
  if (parts.length < 2 || parts.length > 3) return null;
  const nums = parts.map((p) => Number(p));
  if (nums.some((n) => !Number.isInteger(n) || n < 0)) return null;
  return [nums[0] ?? 0, nums[1] ?? 0, nums[2] ?? 0];
}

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

export function parseUpdateOfferFromAboutJson(
  raw: unknown,
  currentVersion: string = APP_SEMVER,
  locale: AppLocale = 'id'
): UpdateOffer | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  const remoteRaw =
    typeof obj.latestVersion === 'string' && obj.latestVersion.trim()
      ? obj.latestVersion.trim()
      : typeof obj.version === 'string' && obj.version.trim()
      ? obj.version.trim()
      : '';
  if (!remoteRaw || compareSemver(remoteRaw, currentVersion) <= 0) return null;

  const rawUrl =
    typeof obj.updateUrl === 'string'
      ? obj.updateUrl
      : typeof obj.downloadUrl === 'string'
      ? obj.downloadUrl
      : '';
  const downloadUrl =
    rawUrl && /^https?:\/\//i.test(rawUrl.trim())
      ? rawUrl.trim()
      : `${GITHUB_CONFIG.releasesWebUrl}/latest`;

  let changelog: string[] = [];
  const notes = obj.releaseNotes ?? obj.changelog;
  if (Array.isArray(notes)) {
    changelog = notes.filter((x): x is string => typeof x === 'string' && x.trim().length > 0);
  } else if (notes && typeof notes === 'object') {
    const rec = notes as Record<string, unknown>;
    const localized = rec[locale] ?? rec[locale === 'id' ? 'en' : 'id'];
    if (Array.isArray(localized)) {
      changelog = localized.filter((x): x is string => typeof x === 'string' && x.trim().length > 0);
    }
  }

  return {
    currentVersion: currentVersion.replace(/^v/i, ''),
    latestVersion: remoteRaw.replace(/^v/i, ''),
    downloadUrl,
    changelog:
      changelog.length > 0
        ? changelog.slice(0, 8)
        : [
            locale === 'id'
              ? 'Peningkatan performa, perbaikan bug, dan pembaruan materi.'
              : 'Performance improvements, bug fixes, and updated curriculum.',
          ],
  };
}

export function parseUpdateOfferFromGitHubRelease(
  raw: unknown,
  currentVersion: string = APP_SEMVER,
  locale: AppLocale = 'id'
): UpdateOffer | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const obj = raw as Record<string, unknown>;
  if (obj.draft === true || obj.prerelease === true) return null;

  const tagRaw = typeof obj.tag_name === 'string' ? obj.tag_name.trim() : '';
  if (!tagRaw || compareSemver(tagRaw, currentVersion) <= 0) return null;

  // Prefer the first attached `.apk` release asset's direct `browser_download_url`
  // so tapping "Update Sekarang" immediately starts downloading the APK on Android.
  let directApkUrl = '';
  if (Array.isArray(obj.assets)) {
    for (const item of obj.assets) {
      if (!item || typeof item !== 'object') continue;
      const rec = item as Record<string, unknown>;
      const assetName = typeof rec.name === 'string' ? rec.name.trim().toLowerCase() : '';
      const assetUrl =
        typeof rec.browser_download_url === 'string' ? rec.browser_download_url.trim() : '';
      if (assetName.endsWith('.apk') && /^https?:\/\//i.test(assetUrl)) {
        directApkUrl = assetUrl;
        break;
      }
    }
  }

  const htmlUrl = typeof obj.html_url === 'string' ? obj.html_url.trim() : '';
  const downloadUrl = directApkUrl
    ? directApkUrl
    : htmlUrl && /^https?:\/\//i.test(htmlUrl)
    ? htmlUrl
    : `${GITHUB_CONFIG.releasesWebUrl}/latest`;

  const body = typeof obj.body === 'string' ? obj.body : '';
  const highlights: string[] = [];
  for (const rawLine of body.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    const bullet = trimmed.match(/^[-*+]\s+(.+)$/);
    if (bullet) {
      const cleaned = bullet[1]
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .trim();
      if (cleaned) highlights.push(cleaned);
    }
    if (highlights.length >= 6) break;
  }

  return {
    currentVersion: currentVersion.replace(/^v/i, ''),
    latestVersion: tagRaw.replace(/^v/i, ''),
    downloadUrl,
    changelog:
      highlights.length > 0
        ? highlights
        : [
            locale === 'id'
              ? 'Rilis baru tersedia di GitHub dengan peningkatan performa dan perbaikan bug.'
              : 'A new release is available on GitHub with performance improvements and fixes.',
          ],
  };
}

export async function checkLatestGitHubReleaseOffer(options?: {
  locale?: AppLocale;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  currentVersion?: string;
}): Promise<UpdateOffer | null> {
  const locale = options?.locale ?? 'id';
  const timeoutMs = options?.timeoutMs ?? 2400;
  try {
    const res = await safeFetch(GITHUB_CONFIG.latestReleaseApiUrl, {
      timeoutMs,
      bustCache: false,
      cache: 'no-store',
      fetchImpl: options?.fetchImpl,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as unknown;
    return parseUpdateOfferFromGitHubRelease(
      data,
      options?.currentVersion ?? APP_SEMVER,
      locale
    );
  } catch {
    return null;
  }
}

export async function loadCachedAboutData(
  store: KeyValueStore = defaultKvStore
): Promise<RemoteAboutData | null> {
  try {
    const cached = await store.getItem(ABOUT_CACHE_KEY);
    return cached ? (JSON.parse(cached) as RemoteAboutData) : null;
  } catch {
    return null;
  }
}

export async function fetchRemoteAboutData(options?: {
  bustCache?: boolean;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  store?: KeyValueStore;
}): Promise<{ data: RemoteAboutData | null; fetched: boolean }> {
  const store = options?.store ?? defaultKvStore;
  const timeoutMs = options?.timeoutMs ?? GITHUB_CONFIG.requestTimeoutMs;
  const bustCache = options?.bustCache ?? true;

  try {
    const res = await safeFetch(GITHUB_CONFIG.aboutUrl, {
      timeoutMs,
      bustCache,
      fetchImpl: options?.fetchImpl,
    });
    if (res.ok) {
      const data = (await res.json()) as RemoteAboutData;
      await store.setItem(ABOUT_CACHE_KEY, JSON.stringify(data));
      return { data, fetched: true };
    }
  } catch {
    // Fall back to cached copy
  }
  return { data: await loadCachedAboutData(store), fetched: false };
}

export async function fetchRemoteChangelogMarkdown(options?: {
  bustCache?: boolean;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  store?: KeyValueStore;
}): Promise<{ text: string | null; fetched: boolean }> {
  const store = options?.store ?? defaultKvStore;
  const timeoutMs = options?.timeoutMs ?? GITHUB_CONFIG.requestTimeoutMs;
  const bustCache = options?.bustCache ?? true;

  try {
    const res = await safeFetch(GITHUB_CONFIG.rawChangelogUrl, {
      timeoutMs,
      bustCache,
      fetchImpl: options?.fetchImpl,
    });
    if (res.ok) {
      const text = await res.text();
      if (text.trim()) {
        await store.setItem(CHANGELOG_CACHE_KEY, text);
        return { text, fetched: true };
      }
    }
  } catch {
    // Fall back to cached copy
  }
  try {
    const cached = await store.getItem(CHANGELOG_CACHE_KEY);
    return { text: cached, fetched: false };
  } catch {
    return { text: null, fetched: false };
  }
}

/**
 * Runs a unified parallel GitHub sync (`about.json`, `CHANGELOG.md`, `league.json`,
 * `redeem.json`, and GitHub Releases semver update check) with clean AsyncStorage fallback.
 */
export async function syncAllRemoteContent(options?: {
  locale?: AppLocale;
  bustCache?: boolean;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  store?: KeyValueStore;
  currentVersion?: string;
}): Promise<UnifiedRemoteSyncResult> {
  const store = options?.store ?? defaultKvStore;
  const locale = options?.locale ?? 'id';
  const timeoutMs = options?.timeoutMs ?? GITHUB_CONFIG.requestTimeoutMs;
  const bustCache = options?.bustCache ?? true;

  const [aboutRes, changelogRes, leaguesRes, redeemRes, ghReleaseOffer] = await Promise.all([
    fetchRemoteAboutData({
      timeoutMs,
      bustCache,
      fetchImpl: options?.fetchImpl,
      store,
    }),

    fetchRemoteChangelogMarkdown({
      timeoutMs,
      bustCache,
      fetchImpl: options?.fetchImpl,
      store,
    }),

    syncLeaguesMetadataFromGitHub({
      timeoutMs,
      bustCache,
      fetchImpl: options?.fetchImpl,
      store,
    }),

    fetchRemoteRedeemCodes({
      force: bustCache,
      timeoutMs,
      fetchImpl: options?.fetchImpl,
    }),

    checkLatestGitHubReleaseOffer({
      locale,
      timeoutMs: Math.min(timeoutMs, 2600),
      fetchImpl: options?.fetchImpl,
      currentVersion: options?.currentVersion ?? APP_SEMVER,
    }),
  ]);

  const aboutOffer = parseUpdateOfferFromAboutJson(
    aboutRes.data,
    options?.currentVersion ?? APP_SEMVER,
    locale
  );
  const updateOffer =
    ghReleaseOffer && aboutOffer
      ? compareSemver(ghReleaseOffer.latestVersion, aboutOffer.latestVersion) >= 0
        ? ghReleaseOffer
        : aboutOffer
      : ghReleaseOffer ?? aboutOffer;

  return {
    syncedAny:
      aboutRes.fetched ||
      changelogRes.fetched ||
      leaguesRes.fetchedFromRemote ||
      redeemRes.fetchedFromRemote ||
      Boolean(ghReleaseOffer),
    about: aboutRes.data,
    changelogMarkdown: changelogRes.text,
    leagues: leaguesRes.dataset,
    redeem: redeemRes.payload,
    updateOffer,
  };
}
