import { GITHUB_CONFIG } from '../config/githubConfig';
import { APP_SEMVER } from '../l10n/strings';
import { AppLocale, RemoteLeaguesDataset } from '../models/types';
import { safeFetch } from '../utils/safeFetch';
import { defaultKvStore, KeyValueStore } from './kvStore';
import { syncLeaguesMetadataFromGitHub } from './leagueService';
import { fetchRemoteRedeemCodes, RemoteRedeemPayload } from './redeemService';

export const ABOUT_CACHE_KEY = 'bitloop_remote_about_v1';
export const CHANGELOG_CACHE_KEY = 'bitloop_remote_changelog_v1';

export interface RemoteAboutData {
  version: string;
  latestVersion?: string;
  downloadUrl?: string;
  creatorName?: string;
  bio?: string;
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

/**
 * Runs a unified parallel GitHub sync (`about.json`, `CHANGELOG.md`, `league.json`,
 * `redeem.json`, and semver update check) with clean offline AsyncStorage fallback.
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
  const bustCache = options?.bustCache ?? false;

  const [aboutRes, changelogRes, leaguesRes, redeemRes] = await Promise.all([
    (async (): Promise<{ data: RemoteAboutData | null; fetched: boolean }> => {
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
        // Fallback below
      }
      try {
        const cached = await store.getItem(ABOUT_CACHE_KEY);
        return { data: cached ? (JSON.parse(cached) as RemoteAboutData) : null, fetched: false };
      } catch {
        return { data: null, fetched: false };
      }
    })(),

    (async (): Promise<{ text: string | null; fetched: boolean }> => {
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
        // Fallback below
      }
      try {
        const cached = await store.getItem(CHANGELOG_CACHE_KEY);
        return { text: cached, fetched: false };
      } catch {
        return { text: null, fetched: false };
      }
    })(),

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
  ]);

  const updateOffer = parseUpdateOfferFromAboutJson(
    aboutRes.data,
    options?.currentVersion ?? APP_SEMVER,
    locale
  );

  return {
    syncedAny:
      aboutRes.fetched ||
      changelogRes.fetched ||
      leaguesRes.fetchedFromRemote ||
      redeemRes.fetchedFromRemote,
    about: aboutRes.data,
    changelogMarkdown: changelogRes.text,
    leagues: leaguesRes.dataset,
    redeem: redeemRes.payload,
    updateOffer,
  };
}
