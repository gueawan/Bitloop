import { GITHUB_CONFIG } from '../config/githubConfig';
import { Course, LocalizedText, ManifestCourseEntry, UpdateManifest } from '../models/types';
import { safeFetch } from './safeFetch';

export function compareSemver(a: string, b: string): number {
  const parse = (v: string) =>
    v
      .replace(/^v/i, '')
      .split('.')
      .map((part) => Number.parseInt(part, 10) || 0);

  const pa = parse(a);
  const pb = parse(b);
  const len = Math.max(pa.length, pb.length, 3);

  for (let i = 0; i < len; i += 1) {
    const va = pa[i] ?? 0;
    const vb = pb[i] ?? 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

export function isValidManifest(data: unknown): data is UpdateManifest {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  const obj = data as Record<string, unknown>;
  if (
    typeof obj.content_version !== 'number' ||
    typeof obj.latest_apk_version !== 'string' ||
    typeof obj.apk_download_url !== 'string' ||
    !obj.changelog ||
    typeof obj.changelog !== 'object' ||
    !Array.isArray(obj.courses)
  ) {
    return false;
  }
  const cl = obj.changelog as Record<string, unknown>;
  if (typeof cl.id !== 'string' || typeof cl.en !== 'string') return false;
  return obj.courses.every(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof (item as Record<string, unknown>).id === 'string' &&
      typeof (item as Record<string, unknown>).url === 'string'
  );
}

function formatLocalizedChangelog(raw: unknown): LocalizedText {
  const toText = (val: unknown): string => {
    if (typeof val === 'string' && val.trim().length > 0) return val.trim();
    if (Array.isArray(val)) {
      const items = val
        .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        .map((item) => item.trim());
      if (items.length > 0) return items.join(' • ');
    }
    return '';
  };

  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    const obj = raw as Record<string, unknown>;
    const id = toText(obj.id);
    const en = toText(obj.en);
    if (id || en) {
      return {
        id: id || en,
        en: en || id,
      };
    }
  }

  const single = toText(raw);
  if (single) return { id: single, en: single };

  return {
    id: 'Pembaruan aplikasi dan peningkatan performa.',
    en: 'App updates and performance improvements.',
  };
}

/**
 * Normalizes either a legacy `manifest.json` payload or a root `about.json` payload
 * into the `UpdateManifest` shape expected by `UpdateDialog` and `App.tsx`.
 */
export function normalizeUpdatePayload(data: unknown): UpdateManifest | null {
  if (isValidManifest(data)) {
    return data;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return null;
  }
  const obj = data as Record<string, unknown>;
  const latestVersion =
    typeof obj.latestVersion === 'string' && obj.latestVersion.trim().length > 0
      ? obj.latestVersion.trim()
      : typeof obj.latest_apk_version === 'string' && obj.latest_apk_version.trim().length > 0
      ? obj.latest_apk_version.trim()
      : typeof obj.version === 'string' && obj.version.trim().length > 0
      ? obj.version.trim()
      : '';

  if (!latestVersion) {
    return null;
  }

  const contentVersion =
    typeof obj.contentVersion === 'number' && Number.isFinite(obj.contentVersion)
      ? Math.max(1, Math.floor(obj.contentVersion))
      : typeof obj.content_version === 'number' && Number.isFinite(obj.content_version)
      ? Math.max(1, Math.floor(obj.content_version))
      : 1;

  const downloadCandidate =
    typeof obj.updateUrl === 'string' && obj.updateUrl.trim().length > 0
      ? obj.updateUrl.trim()
      : typeof obj.downloadUrl === 'string' && obj.downloadUrl.trim().length > 0
      ? obj.downloadUrl.trim()
      : typeof obj.apk_download_url === 'string' && obj.apk_download_url.trim().length > 0
      ? obj.apk_download_url.trim()
      : GITHUB_CONFIG.releasesWebUrl;

  const changelog = formatLocalizedChangelog(obj.changelog ?? obj.releaseNotes ?? obj.whatsNew);

  const courses: ManifestCourseEntry[] = Array.isArray(obj.courses)
    ? obj.courses.filter(
        (item): item is ManifestCourseEntry =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as Record<string, unknown>).id === 'string' &&
          typeof (item as Record<string, unknown>).url === 'string'
      )
    : [];

  return {
    content_version: contentVersion,
    latest_apk_version: latestVersion,
    apk_download_url: downloadCandidate,
    changelog,
    courses,
  };
}

export type UpdateErrorKind = 'network' | 'timeout' | 'http' | 'invalid_json' | 'config';

export interface UpdateCheckResult {
  status: 'up_to_date' | 'update_available' | 'offline_or_error';
  hasContentUpdate: boolean;
  hasApkUpdate: boolean;
  manifest?: UpdateManifest;
  updatedCourses?: Course[];
  errorKind?: UpdateErrorKind;
  httpStatus?: number;
  errorMessage?: string;
}

export async function checkPublicGitHubUpdates(options: {
  manifestUrl: string;
  currentAppVersion: string;
  currentContentVersion: number;
  timeoutMs?: number;
  bustCache?: boolean;
  fetchImpl?: typeof fetch;
  onDownloadProgress?: (percent: number) => void;
}): Promise<UpdateCheckResult> {
  const {
    manifestUrl,
    currentAppVersion,
    currentContentVersion,
    timeoutMs = 3500,
    bustCache = false,
    fetchImpl,
    onDownloadProgress,
  } = options;

  if (manifestUrl.includes('<USERNAME>') || manifestUrl.includes('<REPO>')) {
    return {
      status: 'offline_or_error',
      hasContentUpdate: false,
      hasApkUpdate: false,
      errorKind: 'config',
      errorMessage: 'Public GitHub repository URL uses placeholder values.',
    };
  }

  let response: Response;
  try {
    response = await safeFetch(manifestUrl, {
      timeoutMs,
      fetchImpl,
      cache: 'no-store',
      bustCache,
    });
  } catch (err) {
    const isAbort =
      err instanceof Error &&
      (err.name === 'AbortError' || /abort|timed?\s*out/i.test(err.message));
    return {
      status: 'offline_or_error',
      hasContentUpdate: false,
      hasApkUpdate: false,
      errorKind: isAbort ? 'timeout' : 'network',
      errorMessage: isAbort
        ? `Timeout (${timeoutMs}ms)`
        : err instanceof Error && err.message
        ? err.message
        : 'Network request failed',
    };
  }

  if (!response.ok) {
    return {
      status: 'offline_or_error',
      hasContentUpdate: false,
      hasApkUpdate: false,
      errorKind: 'http',
      httpStatus: response.status,
      errorMessage: `HTTP ${response.status}`,
    };
  }

  let raw: unknown;
  try {
    raw = (await response.json()) as unknown;
  } catch {
    return {
      status: 'offline_or_error',
      hasContentUpdate: false,
      hasApkUpdate: false,
      errorKind: 'invalid_json',
      errorMessage: 'Invalid JSON response',
    };
  }

  const normalized = normalizeUpdatePayload(raw);
  if (!normalized) {
    return {
      status: 'offline_or_error',
      hasContentUpdate: false,
      hasApkUpdate: false,
      errorKind: 'invalid_json',
      errorMessage: 'Invalid update metadata schema',
    };
  }

  const hasContentUpdate = normalized.content_version > currentContentVersion;
  const hasApkUpdate = compareSemver(normalized.latest_apk_version, currentAppVersion) > 0;
  const updatedCourses: Course[] = [];

  if (hasContentUpdate) {
    const totalCourses = Math.max(1, normalized.courses.length);
    onDownloadProgress?.(10);
    for (let i = 0; i < normalized.courses.length; i += 1) {
      const entry = normalized.courses[i];
      try {
        const courseRes = await safeFetch(entry.url, {
          timeoutMs,
          fetchImpl,
          cache: 'no-store',
          bustCache,
        });
        if (courseRes.ok) {
          const parsedCourse = (await courseRes.json()) as Course;
          if (parsedCourse && typeof parsedCourse.id === 'string' && Array.isArray(parsedCourse.units)) {
            updatedCourses.push(parsedCourse);
          }
        }
      } catch {
        // Skip unreachable individual course override safely
      }
      onDownloadProgress?.(Math.min(100, Math.round(((i + 1) / totalCourses) * 100)));
    }
    if (normalized.courses.length === 0) {
      onDownloadProgress?.(100);
    }
  }

  if (!hasContentUpdate && !hasApkUpdate) {
    return {
      status: 'up_to_date',
      hasContentUpdate: false,
      hasApkUpdate: false,
      manifest: normalized,
    };
  }

  return {
    status: 'update_available',
    hasContentUpdate,
    hasApkUpdate,
    manifest: normalized,
    updatedCourses,
  };
}
