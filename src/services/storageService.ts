import { Course, UserProgress } from '../models/types';
import {
  createInitialProgress,
  LAST_HEART_REGEN_STORAGE_KEY,
  validateProgressBackup,
} from '../utils/lessonEngine';
import { CLAIMED_REDEEM_CODES_KEY } from './redeemService';
import { getLocalDateKey } from '../utils/timeLocale';

const PROGRESS_STORAGE_KEY = 'bitloop_user_progress_v1';
const LEGACY_PROGRESS_STORAGE_KEY = 'nama_app_user_progress_v1';
const COURSE_OVERRIDES_KEY = 'bitloop_course_overrides_v1';
const TOUR_COMPLETED_KEY = 'bitloop_tour_completed';
export const ONBOARDING_COMPLETED_KEY = 'bitloop_onboarding_completed';

export function loadUserProgress(): UserProgress {
  try {
    const raw =
      window.localStorage.getItem(PROGRESS_STORAGE_KEY) ??
      window.localStorage.getItem(LEGACY_PROGRESS_STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as unknown;
    const validation = validateProgressBackup(parsed);
    if (validation.valid && validation.progress) {
      const progress = validation.progress;
      if (progress.hearts < progress.maxHearts && !progress.lastHeartRegenAt) {
        const storedRegen = Number(window.localStorage.getItem(LAST_HEART_REGEN_STORAGE_KEY));
        if (Number.isFinite(storedRegen) && storedRegen > 0) {
          return { ...progress, lastHeartRegenAt: storedRegen };
        }
      }
      return progress;
    }
    return createInitialProgress();
  } catch {
    return createInitialProgress();
  }
}

export function saveUserProgress(progress: UserProgress): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    if (
      typeof progress.lastHeartRegenAt === 'number' &&
      Number.isFinite(progress.lastHeartRegenAt) &&
      progress.lastHeartRegenAt > 0 &&
      progress.hearts < progress.maxHearts
    ) {
      window.localStorage.setItem(LAST_HEART_REGEN_STORAGE_KEY, String(progress.lastHeartRegenAt));
    } else {
      window.localStorage.removeItem(LAST_HEART_REGEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadCourseOverrides(): Record<string, Course> {
  try {
    const raw = window.localStorage.getItem(COURSE_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      const mapped: Record<string, Course> = {};
      for (const item of parsed) {
        if (item && typeof item === 'object' && typeof (item as Course).id === 'string') {
          mapped[(item as Course).id] = item as Course;
        }
      }
      return mapped;
    }
    if (parsed && typeof parsed === 'object') {
      return parsed as Record<string, Course>;
    }
    return {};
  } catch {
    return {};
  }
}

export function saveCourseOverrides(courses: Course[] | Record<string, Course>): void {
  try {
    const existing = loadCourseOverrides();
    const next: Record<string, Course> = { ...existing };
    if (Array.isArray(courses)) {
      for (const course of courses) {
        if (course && typeof course.id === 'string') {
          next[course.id] = course;
        }
      }
    } else if (courses && typeof courses === 'object') {
      Object.assign(next, courses);
    }
    window.localStorage.setItem(COURSE_OVERRIDES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearCourseOverrides(): void {
  try {
    window.localStorage.removeItem(COURSE_OVERRIDES_KEY);
  } catch {
    // Ignore errors
  }
}

export function hasCompletedTour(): boolean {
  try {
    return window.localStorage.getItem(TOUR_COMPLETED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markTourCompleted(): void {
  try {
    window.localStorage.setItem(TOUR_COMPLETED_KEY, 'true');
  } catch {
    // Ignore storage errors
  }
}

export function hasCompletedOnboarding(): boolean {
  try {
    return window.localStorage.getItem(ONBOARDING_COMPLETED_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markOnboardingCompleted(): void {
  try {
    window.localStorage.setItem(ONBOARDING_COMPLETED_KEY, 'true');
  } catch {
    // Ignore storage errors
  }
}

/**
 * Completely wipes all Bitloop local storage keys, session storage, and browser CacheStorage entries.
 */
export function wipeAllAppData(): void {
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const k = window.localStorage.key(i);
      if (k && (k.startsWith('bitloop_') || k.startsWith('nama_app_'))) {
        keysToRemove.push(k);
      }
    }
    for (const k of keysToRemove) {
      window.localStorage.removeItem(k);
    }
    window.localStorage.removeItem(LAST_HEART_REGEN_STORAGE_KEY);
    window.localStorage.removeItem(CLAIMED_REDEEM_CODES_KEY);
  } catch {
    // Ignore storage errors
  }

  try {
    window.sessionStorage.clear();
  } catch {
    // Ignore sessionStorage errors
  }

  try {
    if (typeof window !== 'undefined' && 'caches' in window && window.caches) {
      void window.caches
        .keys()
        .then((names) => Promise.all(names.map((name) => window.caches.delete(name))))
        .catch(() => {
          // Ignore cache deletion errors
        });
    }
  } catch {
    // Ignore cache errors
  }
}

export function triggerProgressJsonDownload(progress: UserProgress): void {
  const payload = JSON.stringify(progress, null, 2);
  const blob = new Blob([payload], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const dateStamp = getLocalDateKey();
  link.href = url;
  link.download = `bitloop_progress_backup_${dateStamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const exportProgressJsonFile = triggerProgressJsonDownload;

