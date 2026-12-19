import { AppLocale, LanguagePreference } from '../models/types';

export type TimeOfDayPeriod = 'morning' | 'midday' | 'afternoon' | 'evening';

function readExpoDeviceLocales(): string[] {
  try {
    // Dynamic require keeps this file 100% testable in Node.js (`npx tsx --test`)
    // while using native `expo-localization` on Android/iOS.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Localization = require('expo-localization') as {
      getLocales?: () => Array<{ languageTag?: string; languageCode?: string | null }>;
    };
    const locales = Localization?.getLocales?.();
    if (Array.isArray(locales) && locales.length > 0) {
      const tags: string[] = [];
      for (const item of locales) {
        if (typeof item.languageTag === 'string' && item.languageTag.trim()) {
          tags.push(item.languageTag.trim());
        } else if (typeof item.languageCode === 'string' && item.languageCode.trim()) {
          tags.push(item.languageCode.trim());
        }
      }
      return tags;
    }
  } catch {
    // Ignore outside React Native runtime
  }
  return [];
}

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
 * Local calendar date key `YYYY-MM-DD` derived strictly from device local clock.
 */
export function getLocalDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function daysBetweenLocalDateKeys(fromKey: string, toKey: string): number {
  const parse = (key: string): Date | null => {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key.trim());
    if (!match) return null;
    return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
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
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (dateOnly) {
    return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
  }
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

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

export function parseTimeHHMM(raw?: string | null): {
  hours: number;
  minutes: number;
  normalized: string;
} {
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
 * Resolves device locale via `expo-localization` (or explicit overrides) into `'id'` or `'en'`.
 */
export function resolveDeviceLocale(
  overrideLanguages?: readonly string[] | null,
  overrideLanguage?: string | null
): AppLocale {
  const candidates: string[] = [];
  if (Array.isArray(overrideLanguages)) {
    for (const lang of overrideLanguages) {
      if (typeof lang === 'string' && lang.trim().length > 0) {
        candidates.push(lang.trim().toLowerCase());
      }
    }
  }
  if (typeof overrideLanguage === 'string' && overrideLanguage.trim().length > 0) {
    candidates.push(overrideLanguage.trim().toLowerCase());
  }

  if (candidates.length === 0) {
    for (const lang of readExpoDeviceLocales()) {
      candidates.push(lang.toLowerCase());
    }
  }

  if (candidates.length === 0) {
    return 'id';
  }

  const primary = candidates[0];
  if (
    primary === 'id' ||
    primary.startsWith('id-') ||
    primary === 'in' ||
    primary.startsWith('in-')
  ) {
    return 'id';
  }
  return 'en';
}

export function resolveAppLocale(
  preference: LanguagePreference | undefined | null,
  overrideLanguages?: readonly string[] | null,
  overrideLanguage?: string | null
): AppLocale {
  if (preference === 'id' || preference === 'en') {
    return preference;
  }
  return resolveDeviceLocale(overrideLanguages, overrideLanguage);
}
