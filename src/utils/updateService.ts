import { Course, UpdateManifest } from '../models/types';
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

export interface UpdateCheckResult {
  status: 'up_to_date' | 'update_available' | 'offline_or_error';
  hasContentUpdate: boolean;
  hasApkUpdate: boolean;
  manifest?: UpdateManifest;
  updatedCourses?: Course[];
  errorMessage?: string;
}

export async function checkPublicGitHubUpdates(options: {
  manifestUrl: string;
  currentAppVersion: string;
  currentContentVersion: number;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
  onDownloadProgress?: (percent: number) => void;
}): Promise<UpdateCheckResult> {
  const {
    manifestUrl,
    currentAppVersion,
    currentContentVersion,
    timeoutMs = 3500,
    fetchImpl,
    onDownloadProgress,
  } = options;

  if (manifestUrl.includes('<USERNAME>') || manifestUrl.includes('<REPO>')) {
    return {
      status: 'offline_or_error',
      hasContentUpdate: false,
      hasApkUpdate: false,
      errorMessage: 'Public GitHub repository URL uses placeholder values.',
    };
  }

  try {
    const response = await safeFetch(manifestUrl, {
      timeoutMs,
      fetchImpl,
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        status: 'offline_or_error',
        hasContentUpdate: false,
        hasApkUpdate: false,
        errorMessage: `HTTP ${response.status}`,
      };
    }

    const raw = (await response.json()) as unknown;
    if (!isValidManifest(raw)) {
      return {
        status: 'offline_or_error',
        hasContentUpdate: false,
        hasApkUpdate: false,
        errorMessage: 'Invalid manifest.json format.',
      };
    }

    const hasContentUpdate = raw.content_version > currentContentVersion;
    const hasApkUpdate = compareSemver(raw.latest_apk_version, currentAppVersion) > 0;
    const updatedCourses: Course[] = [];

    if (hasContentUpdate) {
      const totalCourses = Math.max(1, raw.courses.length);
      onDownloadProgress?.(10);
      for (let i = 0; i < raw.courses.length; i += 1) {
        const entry = raw.courses[i];
        const courseRes = await safeFetch(entry.url, {
          timeoutMs,
          fetchImpl,
          cache: 'no-store',
        });
        if (courseRes.ok) {
          const parsedCourse = (await courseRes.json()) as Course;
          if (parsedCourse && typeof parsedCourse.id === 'string' && Array.isArray(parsedCourse.units)) {
            updatedCourses.push(parsedCourse);
          }
        }
        onDownloadProgress?.(Math.min(100, Math.round(((i + 1) / totalCourses) * 100)));
      }
      if (raw.courses.length === 0) {
        onDownloadProgress?.(100);
      }
    }

    if (!hasContentUpdate && !hasApkUpdate) {
      return {
        status: 'up_to_date',
        hasContentUpdate: false,
        hasApkUpdate: false,
        manifest: raw,
      };
    }

    return {
      status: 'update_available',
      hasContentUpdate,
      hasApkUpdate,
      manifest: raw,
      updatedCourses,
    };
  } catch (err) {
    return {
      status: 'offline_or_error',
      hasContentUpdate: false,
      hasApkUpdate: false,
      errorMessage: err instanceof Error ? err.message : 'Network error',
    };
  }
}
