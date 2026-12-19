import { AppLocale, LanguagePreference } from '../models/types';

export type TimeOfDayPeriod = 'morning' | 'midday' | 'afternoon' | 'evening';

/**
 * Classifies local device clock hour into accurate time-of-day buckets:
 * - 04:00–10:59 -> morning
 * - 11:00–14:59 -> midday
 * - 15:00–17:59 -> afternoon
 * - 18:00–03:59 -> evening
 */
export function getTimeOfDayPeriod(date: Date = new Date()): TimeOfDayPeriod {
  const hour = date.getHours();
  if (hour >= 4 && hour <= 10) return 'morning';
  if (hour >= 11 && hour <= 14) return 'midday';
  if (hour >= 15 && hour <= 17) return 'afternoon';
  return 'evening';
}

export function getTimeGreeting(locale: AppLocale, date: Date = new Date()): string {
  const period = getTimeOfDayPeriod(date);
  if (locale === 'id') {
    switch (period) {
      case 'morning':
        return 'Selamat pagi';
      case 'midday':
        return 'Selamat siang';
      case 'afternoon':
        return 'Selamat sore';
      case 'evening':
        return 'Selamat malam';
    }
  }
  switch (period) {
    case 'morning':
      return 'Good morning';
    case 'midday':
    case 'afternoon':
      return 'Good afternoon';
    case 'evening':
      return 'Good evening';
  }
}

export function getPersonalizedTimeGreeting(
  locale: AppLocale,
  displayName?: string | null,
  date: Date = new Date()
): string {
  const base = getTimeGreeting(locale, date);
  const cleanName = typeof displayName === 'string' ? displayName.trim() : '';
  return cleanName ? `${base}, ${cleanName}` : base;
}

/**
 * Returns local calendar date key `YYYY-MM-DD` derived strictly from the device's
 * local year/month/date (never UTC `toISOString().slice(0, 10)`).
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Computes whole local calendar days between two `YYYY-MM-DD` date keys.
 */
export function daysBetweenLocalDateKeys(fromKey: string, toKey: string): number {
  const parse = (key: string): Date | null => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key.trim());
    if (!match) return null;
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    return new Date(y, m - 1, d);
  };
  const fromDate = parse(fromKey);
  const toDate = parse(toKey);
  if (!fromDate || !toDate) return 0;
  return Math.round((toDate.getTime() - fromDate.getTime()) / (1000 * 60 * 60 * 24));
}

export function getDeviceTimeZone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz && tz.trim().length > 0 ? tz : 'UTC';
  } catch {
    return 'UTC';
  }
}

function parseDateSafely(input: string | number | Date): Date | null {
  if (input instanceof Date) {
    return Number.isNaN(input.getTime()) ? null : input;
  }
  if (typeof input === 'number') {
    const d = new Date(input);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const trimmed = input.trim();
  if (!trimmed) return null;
  // Parse pure `YYYY-MM-DD` as local calendar date so timezone offset never shifts a day
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (dateOnly) {
    return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
  }
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

/**
 * Formats a date string, timestamp, or Date using `Intl.DateTimeFormat`
 * in the active locale and user's device timezone.
 */
export function formatLocalDate(
  input: string | number | Date,
  locale: AppLocale,
  timeZone?: string
): string {
  const date = parseDateSafely(input);
  if (!date) return typeof input === 'string' ? input : '';
  const tag = locale === 'id' ? 'id-ID' : 'en-US';
  try {
    return new Intl.DateTimeFormat(tag, {
      dateStyle: 'medium',
      ...(timeZone ? { timeZone } : {}),
    }).format(date);
  } catch {
    return getLocalDateKey(date);
  }
}

/**
 * Formats a date+time using `Intl.DateTimeFormat` in the active locale and device timezone.
 */
export function formatLocalDateTime(
  input: string | number | Date,
  locale: AppLocale,
  timeZone?: string
): string {
  const date = parseDateSafely(input);
  if (!date) return typeof input === 'string' ? input : '';
  const tag = locale === 'id' ? 'id-ID' : 'en-US';
  try {
    return new Intl.DateTimeFormat(tag, {
      dateStyle: 'medium',
      timeStyle: 'short',
      ...(timeZone ? { timeZone } : {}),
    }).format(date);
  } catch {
    return getLocalDateKey(date);
  }
}

/**
 * Parses a `"HH:MM"` 24-hour time string safely, defaulting to `19:00`.
 */
export function parseTimeHHMM(raw?: string | null): { hours: number; minutes: number; normalized: string } {
  const match = typeof raw === 'string' ? /^(\d{1,2}):(\d{2})$/.exec(raw.trim()) : null;
  if (!match) {
    return { hours: 19, minutes: 0, normalized: '19:00' };
  }
  const hours = Math.min(23, Math.max(0, Number(match[1])));
  const minutes = Math.min(59, Math.max(0, Number(match[2])));
  const normalized = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  return { hours, minutes, normalized };
}

/**
 * Resolves device/browser/WebView language into Bitloop's supported locales (`'id'` or `'en'`).
 * Respects `navigator.languages` (including Android 13+ per-app language inside WebView/Capacitor).
 * Matches both `'id'` and legacy `'in'` prefixes for Indonesian.
 */
export function resolveDeviceLocale(
  navigatorLanguages?: readonly string[] | null,
  navigatorLanguage?: string | null
): AppLocale {
  const candidates: string[] = [];
  if (Array.isArray(navigatorLanguages)) {
    for (const lang of navigatorLanguages) {
      if (typeof lang === 'string' && lang.trim().length > 0) {
        candidates.push(lang.trim().toLowerCase());
      }
    }
  }
  if (typeof navigatorLanguage === 'string' && navigatorLanguage.trim().length > 0) {
    candidates.push(navigatorLanguage.trim().toLowerCase());
  }

  if (candidates.length === 0 && typeof navigator !== 'undefined') {
    if (Array.isArray(navigator.languages)) {
      for (const lang of navigator.languages) {
        if (typeof lang === 'string' && lang.trim().length > 0) {
          candidates.push(lang.trim().toLowerCase());
        }
      }
    }
    if (typeof navigator.language === 'string' && navigator.language.trim().length > 0) {
      candidates.push(navigator.language.trim().toLowerCase());
    }
  }

  if (candidates.length === 0) {
    return 'id';
  }

  const primary = candidates[0];
  if (primary === 'id' || primary.startsWith('id-') || primary === 'in' || primary.startsWith('in-')) {
    return 'id';
  }
  return 'en';
}

/**
 * Resolves a stored `LanguagePreference` (`'auto' | 'id' | 'en'`) to a concrete `AppLocale` (`'id' | 'en'`).
 */
export function resolveAppLocale(
  preference: LanguagePreference | undefined | null,
  navigatorLanguages?: readonly string[] | null,
  navigatorLanguage?: string | null
): AppLocale {
  if (preference === 'id' || preference === 'en') {
    return preference;
  }
  return resolveDeviceLocale(navigatorLanguages, navigatorLanguage);
}
