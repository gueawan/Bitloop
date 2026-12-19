import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { AppLocale, BittyPersonality } from '../models/types';
import { HEART_REGEN_INTERVAL_MS, MAX_HEARTS } from '../utils/lessonEngine';
import { daysBetweenLocalDateKeys, getLocalDateKey, parseTimeHHMM } from '../utils/timeLocale';

export type NotificationCategory =
  | 'daily_practice'
  | 'streak_risk'
  | 'hearts_full'
  | 'comeback';

export interface NotificationCopy {
  title: string;
  body: string;
  category: NotificationCategory;
  personality: BittyPersonality;
  locale: AppLocale;
}

export interface InAppNotificationPayload extends NotificationCopy {
  id: number;
  channel: 'capacitor' | 'web' | 'in-app';
}

export interface NotificationSyncContext {
  enabled: boolean;
  reminderTime: string;
  personality: BittyPersonality;
  locale: AppLocale;
  streak: number;
  lastStudyDate: string | null;
  hearts: number;
  maxHearts: number;
  lastHeartRegenAt?: number | null;
  nowMs?: number;
}

interface CapacitorLocalNotificationItem {
  id: number;
  title: string;
  body: string;
  schedule: {
    at?: Date;
    on?: { hour: number; minute: number };
    repeats?: boolean;
    allowWhileIdle?: boolean;
  };
}

interface CapacitorLocalNotificationsPlugin {
  checkPermissions?: () => Promise<{ display: string }>;
  requestPermissions?: () => Promise<{ display: string }>;
  schedule?: (options: { notifications: CapacitorLocalNotificationItem[] }) => Promise<unknown>;
  cancel?: (options: { notifications: Array<{ id: number }> }) => Promise<unknown>;
}

const CAPACITOR_NOTIFICATION_IDS = {
  daily_practice: 1001,
  streak_risk: 1002,
  hearts_full: 1003,
  comeback: 1004,
  preview: 1099,
} as const;

const COPY_TABLE: Record<
  AppLocale,
  Record<BittyPersonality, Record<NotificationCategory, { title: string; body: string }>>
> = {
  id: {
    normal: {
      daily_practice: {
        title: 'Waktunya Ngoding Bareng Bitty',
        body: 'Yuk latihan 5 menit aja hari ini, biar logikamu tetap tajam.',
      },
      streak_risk: {
        title: 'Jaga Streak Harianmu',
        body: 'Streak harianmu hampir terputus hari ini. Selesaikan satu sesi singkat yuk.',
      },
      hearts_full: {
        title: 'Hati Penuh 5/5',
        body: 'Hati kamu sudah penuh lagi 5/5! Siap lanjutkan jalur kodingmu bareng Bitty?',
      },
      comeback: {
        title: 'Bitty Kangen Latihan Bareng',
        body: 'Sudah beberapa hari tidak mampir nih. Yuk pemanasan 5 menit biar sintaksmu tetap lancar.',
      },
    },
    sinis: {
      daily_practice: {
        title: 'Bitty Menunggu',
        body: 'Cuma 5 menit doang lho. Masa kalah sama scroll medsos?',
      },
      streak_risk: {
        title: 'Streak Hampir Putus',
        body: 'Streak kamu hampir putus nih. Yakin mau buang usaha kemarin sia-sia?',
      },
      hearts_full: {
        title: 'Hati Sudah Penuh 5/5',
        body: 'Hati sudah penuh 5/5. Tidak ada alasan lagi buat menunda latihan.',
      },
      comeback: {
        title: 'Sintaksmu Mulai Berdebu',
        body: 'Menghilang 2 hari lebih? Sintaks kodingmu mulai berdebu tuh, ayo balik.',
      },
    },
    menggoda: {
      daily_practice: {
        title: 'Ngoding Sebentar Yuk',
        body: 'Lagi santai? Ngoding sebentar 5 menit yuk bareng Bitty, kangen nih.',
      },
      streak_risk: {
        title: 'Jangan Biarkan Streak Putus',
        body: 'Jangan bikin streak kita putus malam ini ya. Satu sesi singkat aja buat Bitty.',
      },
      hearts_full: {
        title: 'Hati Penuh 5/5 Lagi',
        body: 'Hati sudah penuh 5/5 lagi nih! Yuk balik main kode bareng aku.',
      },
      comeback: {
        title: 'Bitty Nungguin Kamu',
        body: 'Ke mana aja sih beberapa hari ini? Bitty nungguin kamu buka jalur belajar lho.',
      },
    },
  },
  en: {
    normal: {
      daily_practice: {
        title: 'Time to Code with Bitty',
        body: 'Take 5 minutes to practice today and keep your coding logic sharp.',
      },
      streak_risk: {
        title: 'Protect Your Daily Streak',
        body: 'Your daily streak is at risk tonight. Finish one quick session to keep it going.',
      },
      hearts_full: {
        title: 'Hearts Full 5/5',
        body: 'Your hearts are back to 5/5! Ready to continue your coding path with Bitty?',
      },
      comeback: {
        title: 'Bitty Misses Practice',
        body: 'It has been a few days. Let us do a quick 5-minute warm-up so your syntax stays fresh.',
      },
    },
    sinis: {
      daily_practice: {
        title: 'Bitty Is Watching',
        body: 'It is literally 5 minutes. Are you really losing to endless scrolling?',
      },
      streak_risk: {
        title: 'Streak About to Snap',
        body: 'Your streak is almost gone. Sure you want to throw away all that work?',
      },
      hearts_full: {
        title: 'Hearts Back at 5/5',
        body: 'Hearts are full at 5/5. You are officially out of excuses to skip practice.',
      },
      comeback: {
        title: 'Your Syntax Is Dusty',
        body: 'Gone for over 2 days? Your coding syntax is collecting dust. Time to come back.',
      },
    },
    menggoda: {
      daily_practice: {
        title: 'Quick Session with Bitty',
        body: 'Got a quiet moment? Come code for 5 minutes with Bitty, I missed you.',
      },
      streak_risk: {
        title: 'Keep Our Streak Alive',
        body: 'Do not let our streak break tonight. Just one tiny session for Bitty?',
      },
      hearts_full: {
        title: 'Hearts Full 5/5 Again',
        body: 'Hearts are full at 5/5 again! Come back and write some code with me.',
      },
      comeback: {
        title: 'Bitty Is Waiting',
        body: 'Where have you been these past few days? Bitty has been waiting on the path for you.',
      },
    },
  },
};

export function getNotificationMessage(
  category: NotificationCategory,
  personality: BittyPersonality,
  locale: AppLocale
): NotificationCopy {
  const safePersonality: BittyPersonality =
    personality === 'sinis' || personality === 'menggoda' ? personality : 'normal';
  const safeLocale: AppLocale = locale === 'en' ? 'en' : 'id';
  const entry = COPY_TABLE[safeLocale][safePersonality][category];
  return {
    title: entry.title,
    body: entry.body,
    category,
    personality: safePersonality,
    locale: safeLocale,
  };
}

function getCapacitorLocalNotificationsPlugin(): CapacitorLocalNotificationsPlugin | null {
  try {
    if (Capacitor.isNativePlatform()) {
      return LocalNotifications as unknown as CapacitorLocalNotificationsPlugin;
    }
  } catch {
    // Continue safely to global fallback check
  }
  if (typeof window === 'undefined') return null;
  const cap = (
    window as unknown as {
      Capacitor?: { Plugins?: { LocalNotifications?: CapacitorLocalNotificationsPlugin } };
    }
  ).Capacitor;
  const plugin = cap?.Plugins?.LocalNotifications;
  return plugin && typeof plugin.schedule === 'function' ? plugin : null;
}

export function isCapacitorLocalNotificationsAvailable(): boolean {
  return getCapacitorLocalNotificationsPlugin() !== null;
}

export type NotificationPermissionState = 'granted' | 'denied' | 'default' | 'unsupported';

export function getWebNotificationPermission(): NotificationPermissionState {
  if (typeof window === 'undefined' || typeof window.Notification === 'undefined') {
    return 'unsupported';
  }
  const perm = window.Notification.permission;
  if (perm === 'granted' || perm === 'denied' || perm === 'default') {
    return perm;
  }
  return 'unsupported';
}

/**
 * Requests notification permission ONLY when explicitly triggered by user action
 * (toggling Notifications ON in Settings or tapping Test). Never called automatically on mount.
 */
export async function requestNotificationPermission(): Promise<NotificationPermissionState> {
  const capPlugin = getCapacitorLocalNotificationsPlugin();
  if (capPlugin) {
    try {
      const checked = await capPlugin.checkPermissions?.();
      if (checked?.display === 'granted') return 'granted';
      const requested = await capPlugin.requestPermissions?.();
      return requested?.display === 'granted' ? 'granted' : 'denied';
    } catch {
      return 'denied';
    }
  }

  if (typeof window === 'undefined' || typeof window.Notification === 'undefined') {
    return 'unsupported';
  }

  try {
    const current = window.Notification.permission;
    if (current === 'granted' || current === 'denied') {
      return current;
    }
    const result = await window.Notification.requestPermission();
    return result === 'granted' ? 'granted' : result === 'denied' ? 'denied' : 'default';
  } catch {
    return 'unsupported';
  }
}

/**
 * Computes exact timestamp (ms) when hearts will finish regenerating to full 5/5.
 * Returns null if hearts are already full or no regen cycle is active.
 */
export function computeHeartsFullAtMs(
  hearts: number,
  maxHearts: number = MAX_HEARTS,
  lastHeartRegenAt?: number | null,
  nowMs: number = Date.now()
): number | null {
  const cap = Math.max(1, maxHearts || MAX_HEARTS);
  if (hearts >= cap) return null;
  const missing = cap - Math.max(0, Math.floor(hearts));
  const anchor =
    typeof lastHeartRegenAt === 'number' && Number.isFinite(lastHeartRegenAt) && lastHeartRegenAt > 0
      ? lastHeartRegenAt
      : nowMs;
  const target = anchor + missing * HEART_REGEN_INTERVAL_MS;
  return target > nowMs ? target : null;
}

/**
 * Determines whether the user qualifies for a friendly/snarky comeback nudge (2+ local days inactive).
 */
export function shouldShowComebackNudge(
  lastStudyDate: string | null | undefined,
  now: Date = new Date()
): boolean {
  if (!lastStudyDate) return false;
  const todayKey = getLocalDateKey(now);
  return daysBetweenLocalDateKeys(lastStudyDate, todayKey) >= 2;
}

/**
 * Synchronizes local notification schedules when running inside a native Capacitor shell.
 * Safely no-ops on standard browsers (never throws).
 */
export async function syncScheduledNotifications(context: NotificationSyncContext): Promise<void> {
  const capPlugin = getCapacitorLocalNotificationsPlugin();
  if (!capPlugin) return;

  const allIds = [
    { id: CAPACITOR_NOTIFICATION_IDS.daily_practice },
    { id: CAPACITOR_NOTIFICATION_IDS.streak_risk },
    { id: CAPACITOR_NOTIFICATION_IDS.hearts_full },
    { id: CAPACITOR_NOTIFICATION_IDS.comeback },
  ];

  try {
    await capPlugin.cancel?.({ notifications: allIds });
  } catch {
    // Continue safely if nothing was previously scheduled
  }

  if (!context.enabled) return;

  const nowMs = context.nowMs ?? Date.now();
  const { hours, minutes } = parseTimeHHMM(context.reminderTime);
  const notifications: CapacitorLocalNotificationItem[] = [];

  // 1. Daily 5-minute practice reminder at preferred local time
  const dailyCopy = getNotificationMessage('daily_practice', context.personality, context.locale);
  notifications.push({
    id: CAPACITOR_NOTIFICATION_IDS.daily_practice,
    title: dailyCopy.title,
    body: dailyCopy.body,
    schedule: {
      on: { hour: hours, minute: minutes },
      repeats: true,
      allowWhileIdle: true,
    },
  });

  // 2. Streak-at-risk reminder at 20:30 local time if user hasn't studied today
  const todayKey = getLocalDateKey(new Date(nowMs));
  if (context.streak > 0 && context.lastStudyDate !== todayKey) {
    const riskDate = new Date(nowMs);
    riskDate.setHours(20, 30, 0, 0);
    if (riskDate.getTime() > nowMs) {
      const riskCopy = getNotificationMessage('streak_risk', context.personality, context.locale);
      notifications.push({
        id: CAPACITOR_NOTIFICATION_IDS.streak_risk,
        title: riskCopy.title,
        body: riskCopy.body,
        schedule: { at: riskDate, allowWhileIdle: true },
      });
    }
  }

  // 3. Exact Hearts Full (5/5) reminder
  const heartsFullAt = computeHeartsFullAtMs(
    context.hearts,
    context.maxHearts,
    context.lastHeartRegenAt,
    nowMs
  );
  if (heartsFullAt !== null) {
    const heartsCopy = getNotificationMessage('hearts_full', context.personality, context.locale);
    notifications.push({
      id: CAPACITOR_NOTIFICATION_IDS.hearts_full,
      title: heartsCopy.title,
      body: heartsCopy.body,
      schedule: { at: new Date(heartsFullAt), allowWhileIdle: true },
    });
  }

  // 4. Comeback nudge 48 hours from now (resets every time user opens app)
  const comebackCopy = getNotificationMessage('comeback', context.personality, context.locale);
  notifications.push({
    id: CAPACITOR_NOTIFICATION_IDS.comeback,
    title: comebackCopy.title,
    body: comebackCopy.body,
    schedule: { at: new Date(nowMs + 48 * 60 * 60 * 1000), allowWhileIdle: true },
  });

  try {
    await capPlugin.schedule?.({ notifications });
  } catch {
    // Fail gracefully if native scheduling is denied
  }
}

/**
 * Dispatches a live personality-driven Bitty notification across Capacitor, Web Notification API,
 * or graceful in-app notification banner fallback.
 */
export async function dispatchBittyNotification(options: {
  category: NotificationCategory;
  personality: BittyPersonality;
  locale: AppLocale;
  onInAppBanner?: (payload: InAppNotificationPayload) => void;
}): Promise<InAppNotificationPayload> {
  const copy = getNotificationMessage(options.category, options.personality, options.locale);
  let channel: 'capacitor' | 'web' | 'in-app' = 'in-app';

  const capPlugin = getCapacitorLocalNotificationsPlugin();
  if (capPlugin) {
    try {
      const perm = await capPlugin.checkPermissions?.();
      if (perm?.display === 'granted') {
        await capPlugin.schedule?.({
          notifications: [
            {
              id: CAPACITOR_NOTIFICATION_IDS.preview,
              title: copy.title,
              body: copy.body,
              schedule: { at: new Date(Date.now() + 800) },
            },
          ],
        });
        channel = 'capacitor';
      }
    } catch {
      channel = 'in-app';
    }
  } else if (
    typeof window !== 'undefined' &&
    typeof window.Notification !== 'undefined' &&
    window.Notification.permission === 'granted'
  ) {
    try {
      new window.Notification(copy.title, {
        body: copy.body,
        tag: `bitloop-${options.category}`,
      });
      channel = 'web';
    } catch {
      channel = 'in-app';
    }
  }

  const payload: InAppNotificationPayload = {
    ...copy,
    id: Date.now(),
    channel,
  };
  options.onInAppBanner?.(payload);
  return payload;
}
