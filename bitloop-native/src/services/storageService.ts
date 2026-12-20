import { Course, UserProgress } from '../models/types';
import {
  applyCooldownRecovery,
  createInitialProgress,
  LAST_HEART_REGEN_STORAGE_KEY,
  validateProgressBackup,
} from '../utils/lessonEngine';
import { defaultKvStore, KeyValueStore } from './kvStore';
import { getOrCreatePlayerId, PLAYER_ID_STORAGE_KEY } from './leagueService';
import {
  CLAIMED_REDEEM_CODES_KEY,
  loadClaimedRedeemCodes,
  restoreClaimedRedeemCodes,
} from './redeemService';

export const PROGRESS_STORAGE_KEY = 'bitloop_user_progress_v1';
export const COURSE_OVERRIDES_KEY = 'bitloop_course_overrides_v1';
export const ONBOARDING_COMPLETED_KEY = 'bitloop_onboarding_completed';
export const TOUR_COMPLETED_KEY = 'bitloop_tour_completed';
export const LAST_SEEN_CHANGELOG_VERSION_KEY = 'bitloop_last_seen_changelog_version_v1';

const DEFAULT_DEBOUNCE_MS = 280;

let pendingProgressSnapshot: UserProgress | null = null;
let pendingProgressTimer: ReturnType<typeof setTimeout> | null = null;
let pendingStore: KeyValueStore = defaultKvStore;

export async function loadUserProgress(store: KeyValueStore = defaultKvStore): Promise<UserProgress> {
  try {
    const raw = await store.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as unknown;
    const validation = validateProgressBackup(parsed);
    if (validation.valid && validation.progress) {
      let progress = validation.progress;
      if (progress.hearts < progress.maxHearts && !progress.lastHeartRegenAt) {
        const storedRegen = Number(await store.getItem(LAST_HEART_REGEN_STORAGE_KEY));
        if (Number.isFinite(storedRegen) && storedRegen > 0) {
          progress = { ...progress, lastHeartRegenAt: storedRegen };
        }
      }
      return applyCooldownRecovery(progress).progress;
    }
    return createInitialProgress();
  } catch {
    return createInitialProgress();
  }
}

export async function saveUserProgress(
  progress: UserProgress,
  store: KeyValueStore = defaultKvStore
): Promise<void> {
  try {
    await store.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    if (
      typeof progress.lastHeartRegenAt === 'number' &&
      Number.isFinite(progress.lastHeartRegenAt) &&
      progress.lastHeartRegenAt > 0 &&
      progress.hearts < progress.maxHearts
    ) {
      await store.setItem(LAST_HEART_REGEN_STORAGE_KEY, String(progress.lastHeartRegenAt));
    } else {
      await store.removeItem(LAST_HEART_REGEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage write errors gracefully
  }
}

/**
 * Debounced AsyncStorage writer so rapid lesson taps never block the JS thread with repeated JSON writes.
 */
export function saveUserProgressDebounced(
  progress: UserProgress,
  delayMs: number = DEFAULT_DEBOUNCE_MS,
  store: KeyValueStore = defaultKvStore
): void {
  pendingProgressSnapshot = progress;
  pendingStore = store;
  if (pendingProgressTimer !== null) {
    clearTimeout(pendingProgressTimer);
  }
  pendingProgressTimer = setTimeout(() => {
    const snapshot = pendingProgressSnapshot;
    const activeStore = pendingStore;
    pendingProgressSnapshot = null;
    pendingProgressTimer = null;
    if (snapshot) {
      void saveUserProgress(snapshot, activeStore);
    }
  }, Math.max(0, delayMs));
}

export async function flushPendingProgressSave(): Promise<void> {
  if (pendingProgressTimer !== null) {
    clearTimeout(pendingProgressTimer);
    pendingProgressTimer = null;
  }
  if (pendingProgressSnapshot) {
    const snapshot = pendingProgressSnapshot;
    const activeStore = pendingStore;
    pendingProgressSnapshot = null;
    await saveUserProgress(snapshot, activeStore);
  }
}

export async function loadCourseOverrides(
  store: KeyValueStore = defaultKvStore
): Promise<Record<string, Course>> {
  try {
    const raw = await store.getItem(COURSE_OVERRIDES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      return parsed as Record<string, Course>;
    }
    return {};
  } catch {
    return {};
  }
}

export async function hasCompletedOnboarding(
  store: KeyValueStore = defaultKvStore
): Promise<boolean> {
  try {
    return (await store.getItem(ONBOARDING_COMPLETED_KEY)) === 'true';
  } catch {
    return false;
  }
}

export async function markOnboardingCompleted(
  store: KeyValueStore = defaultKvStore
): Promise<void> {
  await store.setItem(ONBOARDING_COMPLETED_KEY, 'true');
}

export async function hasCompletedTour(store: KeyValueStore = defaultKvStore): Promise<boolean> {
  try {
    return (await store.getItem(TOUR_COMPLETED_KEY)) === 'true';
  } catch {
    return false;
  }
}

export async function markTourCompleted(store: KeyValueStore = defaultKvStore): Promise<void> {
  await store.setItem(TOUR_COMPLETED_KEY, 'true');
}

export async function getLastSeenChangelogVersion(
  store: KeyValueStore = defaultKvStore
): Promise<string | null> {
  try {
    const val = await store.getItem(LAST_SEEN_CHANGELOG_VERSION_KEY);
    return val && val.trim() ? val.trim() : null;
  } catch {
    return null;
  }
}

export async function markChangelogVersionSeen(
  version: string,
  store: KeyValueStore = defaultKvStore
): Promise<void> {
  const cleaned = version.trim().replace(/^v/i, '');
  if (!cleaned) return;
  try {
    await store.setItem(LAST_SEEN_CHANGELOG_VERSION_KEY, cleaned);
  } catch {
    // Ignore storage write errors gracefully
  }
}

/**
 * Builds portable JSON backup preserving `devicePlayerId` (6-char Device Code + League identity)
 * and `claimedRedeemCodes` (offline cryptographic token replay protection).
 */
export async function buildProgressBackupPayload(
  progress: UserProgress,
  store: KeyValueStore = defaultKvStore
): Promise<UserProgress> {
  const devicePlayerId = progress.devicePlayerId || (await getOrCreatePlayerId(store));
  const storedClaims = await loadClaimedRedeemCodes(store);
  const claimedRedeemCodes = Array.from(
    new Set([...(progress.claimedRedeemCodes ?? []), ...storedClaims])
  ).slice(0, 500);

  return {
    ...progress,
    devicePlayerId,
    claimedRedeemCodes,
  };
}

export async function exportProgressBackupJson(
  progress: UserProgress,
  store: KeyValueStore = defaultKvStore
): Promise<string> {
  const payload = await buildProgressBackupPayload(progress, store);
  return JSON.stringify(payload, null, 2);
}

/**
 * Validates and imports a JSON backup payload, restoring `devicePlayerId` and `claimedRedeemCodes`
 * into AsyncStorage atomically.
 */
export async function importProgressBackupJson(
  rawJson: string,
  store: KeyValueStore = defaultKvStore
): Promise<{
  valid: boolean;
  progress?: UserProgress;
  playerId?: string;
  claimedCount?: number;
  error?: string;
}> {
  try {
    const parsed = JSON.parse(rawJson) as unknown;
    const validation = validateProgressBackup(parsed);
    if (!validation.valid || !validation.progress) {
      return { valid: false, error: validation.error ?? 'Invalid backup payload' };
    }

    const restoredProgress = validation.progress;
    let activePlayerId = await getOrCreatePlayerId(store);
    if (
      restoredProgress.devicePlayerId &&
      /^[a-zA-Z0-9_-]{8,64}$/.test(restoredProgress.devicePlayerId.trim())
    ) {
      activePlayerId = restoredProgress.devicePlayerId.trim();
      await store.setItem(PLAYER_ID_STORAGE_KEY, activePlayerId);
    }

    const mergedClaims =
      restoredProgress.claimedRedeemCodes && restoredProgress.claimedRedeemCodes.length > 0
        ? await restoreClaimedRedeemCodes(restoredProgress.claimedRedeemCodes, store)
        : await loadClaimedRedeemCodes(store);

    const finalized: UserProgress = {
      ...restoredProgress,
      devicePlayerId: activePlayerId,
      claimedRedeemCodes: mergedClaims,
    };

    await saveUserProgress(finalized, store);
    return {
      valid: true,
      progress: finalized,
      playerId: activePlayerId,
      claimedCount: mergedClaims.length,
    };
  } catch (err) {
    return {
      valid: false,
      error: err instanceof Error ? err.message : 'Malformed JSON backup',
    };
  }
}

export async function wipeAllAppData(store: KeyValueStore = defaultKvStore): Promise<void> {
  if (pendingProgressTimer !== null) {
    clearTimeout(pendingProgressTimer);
    pendingProgressTimer = null;
  }
  pendingProgressSnapshot = null;

  const keys = await store.getAllKeys();
  for (const key of keys) {
    if (
      key.startsWith('bitloop_') ||
      key === LAST_HEART_REGEN_STORAGE_KEY ||
      key === CLAIMED_REDEEM_CODES_KEY
    ) {
      await store.removeItem(key);
    }
  }
}
