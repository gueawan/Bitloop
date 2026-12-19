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

export function computeHeartsFullAtMs(
  hearts: number,
  maxHearts: number = MAX_HEARTS,
  lastHeartRegenAt?: number | null,
  nowMs: number = Date.now()
): number | null {
  if (hearts >= maxHearts) return null;
  const missing = maxHearts - hearts;
  const base =
    typeof lastHeartRegenAt === 'number' && Number.isFinite(lastHeartRegenAt) && lastHeartRegenAt > 0
      ? lastHeartRegenAt
      : nowMs;
  const target = base + missing * HEART_REGEN_INTERVAL_MS;
  return target > nowMs ? target : nowMs + 60_000;
}

export function shouldShowComebackNudge(
  lastStudyDate: string | null,
  now: Date = new Date()
): boolean {
  if (!lastStudyDate) return false;
  return daysBetweenLocalDateKeys(lastStudyDate, getLocalDateKey(now)) >= 2;
}

interface ExpoNotificationsLike {
  setNotificationHandler?: (handler: unknown) => void;
  getPermissionsAsync?: () => Promise<{ status: string }>;
  requestPermissionsAsync?: () => Promise<{ status: string }>;
  cancelAllScheduledNotificationsAsync?: () => Promise<void>;
  scheduleNotificationAsync?: (request: unknown) => Promise<string>;
}

function getExpoNotifications(): ExpoNotificationsLike | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('expo-notifications') as ExpoNotificationsLike;
  } catch {
    return null;
  }
}

export async function requestNativeNotificationPermission(): Promise<'granted' | 'denied' | 'unsupported'> {
  const Notifications = getExpoNotifications();
  if (!Notifications) return 'unsupported';
  try {
    const existing = await Notifications.getPermissionsAsync?.();
    if (existing?.status === 'granted') return 'granted';
    const requested = await Notifications.requestPermissionsAsync?.();
    return requested?.status === 'granted' ? 'granted' : 'denied';
  } catch {
    return 'denied';
  }
}

/**
 * Schedules Bitty's personality-driven reminders directly via `expo-notifications`:
 * - Daily practice at user's chosen `reminderTime`
 * - Streak-at-risk evening reminder at 20:30 local time
 * - Exact `hearts_full` timestamp when `hearts < 5`
 */
export async function syncScheduledNotifications(ctx: NotificationSyncContext): Promise<boolean> {
  const Notifications = getExpoNotifications();
  if (!Notifications) return false;

  try {
    await Notifications.cancelAllScheduledNotificationsAsync?.();
    if (!ctx.enabled) return true;

    const perm = await Notifications.getPermissionsAsync?.();
    if (perm?.status !== 'granted') return false;

    const { hours, minutes } = parseTimeHHMM(ctx.reminderTime);
    const dailyCopy = getNotificationMessage('daily_practice', ctx.personality, ctx.locale);

    await Notifications.scheduleNotificationAsync?.({
      content: { title: dailyCopy.title, body: dailyCopy.body },
      trigger: { type: 'daily', hour: hours, minute: minutes },
    });

    const streakCopy = getNotificationMessage('streak_risk', ctx.personality, ctx.locale);
    await Notifications.scheduleNotificationAsync?.({
      content: { title: streakCopy.title, body: streakCopy.body },
      trigger: { type: 'daily', hour: 20, minute: 30 },
    });

    const heartsFullAt = computeHeartsFullAtMs(
      ctx.hearts,
      ctx.maxHearts,
      ctx.lastHeartRegenAt,
      ctx.nowMs ?? Date.now()
    );
    if (heartsFullAt !== null) {
      const heartsCopy = getNotificationMessage('hearts_full', ctx.personality, ctx.locale);
      await Notifications.scheduleNotificationAsync?.({
        content: { title: heartsCopy.title, body: heartsCopy.body },
        trigger: { type: 'date', date: new Date(heartsFullAt) },
      });
    }

    return true;
  } catch {
    return false;
  }
}
