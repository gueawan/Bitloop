import { GITHUB_CONFIG } from '../config/githubConfig';
import { LocalizedText } from '../models/types';
import { safeFetch } from '../utils/safeFetch';

export const REMOTE_ABOUT_STORAGE_KEY = 'bitloop_remote_about';
export const ABOUT_LAST_SYNC_STORAGE_KEY = 'bitloop_about_last_sync';
export const ABOUT_STALE_MS = 12 * 60 * 60 * 1000;

export interface AboutSocialLink {
  platform: string;
  label: string;
  handle: string;
  url: string;
}

export interface AboutConfig {
  creatorName: string;
  bio: LocalizedText;
  subtext: LocalizedText;
  socials: AboutSocialLink[];
  source: 'github' | 'bundled';
}

export interface AboutSyncResult {
  config: AboutConfig;
  fetchedFromRemote: boolean;
}

export function getBundledAboutConfig(): AboutConfig {
  return {
    creatorName: 'Awan',
    bio: {
      id: 'Halo! Aku Awan, kubuat Bitloop supaya bisa membantu belajar koding tanpa harus berlangganan ya mirip aplikasi sebelah meskipun dibantu ai sih tapi bukan full ai kok wkwkw.',
      en: 'Hi! I am Awan, the creator of Bitloop. I built this app so learning to code feels light, fun, and ready anytime without ads or accounts.',
    },
    subtext: {
      id: 'Tanpa iklan, tanpa akun, dan seluruh progres belajarmu tersimpan aman di perangkatmu.',
      en: 'Zero ads, zero accounts, and your learning progress stays safely on your device.',
    },
    socials: [
      {
        platform: 'github',
        label: 'GitHub',
        handle: 'github.com/gueawan',
        url: 'https://github.com/gueawan',
      },
      {
        platform: 'tiktok',
        label: 'TikTok',
        handle: '@gueawan',
        url: 'https://tiktok.com/@gueawan',
      },
      {
        platform: 'instagram',
        label: 'Instagram',
        handle: '@gueawan',
        url: 'https://instagram.com/gueawan',
      },
    ],
    source: 'bundled',
  };
}

function isSafeHttpUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function normalizePlatformKey(raw: string): string {
  const cleaned = raw.trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '');
  if (cleaned === 'twitter') return 'x';
  return cleaned || 'website';
}

function parseLocalizedText(
  raw: unknown,
  fallback: LocalizedText
): LocalizedText {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return fallback;
  }
  const obj = raw as Record<string, unknown>;
  const id = typeof obj.id === 'string' && obj.id.trim().length > 0 ? obj.id.trim() : fallback.id;
  const en = typeof obj.en === 'string' && obj.en.trim().length > 0 ? obj.en.trim() : fallback.en;
  return { id, en };
}

/**
 * Validates and normalizes an external `about.json` payload into a safe AboutConfig.
 * Returns null if the payload is not an object or lacks valid content.
 */
export function parseRemoteAboutJson(
  raw: unknown,
  source: 'github' | 'bundled' = 'github'
): AboutConfig | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }

  const obj = raw as Record<string, unknown>;
  const fallback = getBundledAboutConfig();

  const hasBio = obj.bio && typeof obj.bio === 'object' && !Array.isArray(obj.bio);
  const hasSocials = Array.isArray(obj.socials);
  const hasCreator = typeof obj.creatorName === 'string' && obj.creatorName.trim().length > 0;

  if (!hasBio && !hasSocials && !hasCreator) {
    return null;
  }

  const creatorName = hasCreator
    ? (obj.creatorName as string).trim().slice(0, 60)
    : fallback.creatorName;

  const bio = parseLocalizedText(obj.bio, fallback.bio);
  const subtext = parseLocalizedText(obj.subtext, fallback.subtext);

  let socials: AboutSocialLink[] = fallback.socials;
  if (hasSocials) {
    const parsedSocials: AboutSocialLink[] = [];
    for (const entry of obj.socials as unknown[]) {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
      const item = entry as Record<string, unknown>;
      const url = typeof item.url === 'string' ? item.url.trim() : '';
      if (!isSafeHttpUrl(url)) continue;

      const platform = normalizePlatformKey(
        typeof item.platform === 'string' ? item.platform : 'website'
      );
      const label =
        typeof item.label === 'string' && item.label.trim().length > 0
          ? item.label.trim().slice(0, 48)
          : platform.charAt(0).toUpperCase() + platform.slice(1);
      const handle =
        typeof item.handle === 'string' && item.handle.trim().length > 0
          ? item.handle.trim().slice(0, 80)
          : url.replace(/^https?:\/\//i, '');

      parsedSocials.push({ platform, label, handle, url });
    }
    if (parsedSocials.length > 0) {
      socials = parsedSocials.slice(0, 12);
    }
  }

  return {
    creatorName,
    bio,
    subtext,
    socials,
    source,
  };
}

function getStorage(storage?: Storage): Storage | null {
  if (storage) return storage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function loadCachedAboutConfig(storage?: Storage): AboutConfig {
  const store = getStorage(storage);
  if (!store) return getBundledAboutConfig();
  try {
    const raw = store.getItem(REMOTE_ABOUT_STORAGE_KEY);
    if (!raw) return getBundledAboutConfig();
    const parsed = JSON.parse(raw) as unknown;
    return parseRemoteAboutJson(parsed, 'github') ?? getBundledAboutConfig();
  } catch {
    return getBundledAboutConfig();
  }
}

export function isAboutSyncStale(
  nowMs: number = Date.now(),
  storage?: Storage
): boolean {
  const store = getStorage(storage);
  if (!store) return true;
  try {
    const raw = store.getItem(ABOUT_LAST_SYNC_STORAGE_KEY);
    if (!raw) return true;
    const lastSync = Number.parseInt(raw, 10);
    if (!Number.isFinite(lastSync) || lastSync <= 0) return true;
    return nowMs - lastSync >= ABOUT_STALE_MS;
  } catch {
    return true;
  }
}

export async function syncAboutConfigFromGitHub(options?: {
  url?: string;
  force?: boolean;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  storage?: Storage;
  nowMs?: number;
}): Promise<AboutSyncResult> {
  const {
    url = GITHUB_CONFIG.aboutUrl,
    force = false,
    timeoutMs = GITHUB_CONFIG.requestTimeoutMs,
    fetchImpl,
    storage,
    nowMs = Date.now(),
  } = options ?? {};

  const cached = loadCachedAboutConfig(storage);
  if (!force && !isAboutSyncStale(nowMs, storage)) {
    return { config: cached, fetchedFromRemote: false };
  }

  try {
    const res = await safeFetch(url, {
      timeoutMs: force ? Math.max(timeoutMs, GITHUB_CONFIG.manualRequestTimeoutMs) : timeoutMs,
      fetchImpl,
      bustCache: force,
    });

    if (!res.ok) {
      return { config: cached, fetchedFromRemote: false };
    }

    const raw = (await res.json()) as unknown;
    const parsed = parseRemoteAboutJson(raw, 'github');
    if (!parsed) {
      return { config: cached, fetchedFromRemote: false };
    }

    const store = getStorage(storage);
    if (store) {
      try {
        store.setItem(REMOTE_ABOUT_STORAGE_KEY, JSON.stringify(parsed));
        store.setItem(ABOUT_LAST_SYNC_STORAGE_KEY, String(nowMs));
      } catch {
        // Ignore storage quota errors
      }
    }

    return { config: parsed, fetchedFromRemote: true };
  } catch {
    return { config: cached, fetchedFromRemote: false };
  }
}
