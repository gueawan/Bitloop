import test from 'node:test';
import assert from 'node:assert/strict';
import {
  daysBetweenLocalDateKeys,
  formatLocalDate,
  getLocalDateKey,
  getPersonalizedTimeGreeting,
  getTimeGreeting,
  getTimeOfDayPeriod,
  parseTimeHHMM,
  resolveAppLocale,
  resolveDeviceLocale,
} from './timeLocale';
import { createInitialProgress, validateProgressBackup } from './lessonEngine';

test('time-of-day greeting buckets match exact local clock boundaries in ID and EN', () => {
  const mkLocal = (h: number, m: number) => new Date(2026, 11, 19, h, m, 0);

  // 04:00 - 10:59 -> morning
  assert.equal(getTimeOfDayPeriod(mkLocal(4, 0)), 'morning');
  assert.equal(getTimeOfDayPeriod(mkLocal(10, 59)), 'morning');
  assert.equal(getTimeGreeting('id', mkLocal(7, 30)), 'Selamat pagi');
  assert.equal(getTimeGreeting('en', mkLocal(7, 30)), 'Good morning');

  // 11:00 - 14:59 -> midday
  assert.equal(getTimeOfDayPeriod(mkLocal(11, 0)), 'midday');
  assert.equal(getTimeOfDayPeriod(mkLocal(14, 59)), 'midday');
  assert.equal(getTimeGreeting('id', mkLocal(12, 15)), 'Selamat siang');
  assert.equal(getTimeGreeting('en', mkLocal(12, 15)), 'Good afternoon');

  // 15:00 - 17:59 -> afternoon
  assert.equal(getTimeOfDayPeriod(mkLocal(15, 0)), 'afternoon');
  assert.equal(getTimeOfDayPeriod(mkLocal(17, 59)), 'afternoon');
  assert.equal(getTimeGreeting('id', mkLocal(16, 45)), 'Selamat sore');
  assert.equal(getTimeGreeting('en', mkLocal(16, 45)), 'Good afternoon');

  // 18:00 - 03:59 -> evening
  assert.equal(getTimeOfDayPeriod(mkLocal(18, 0)), 'evening');
  assert.equal(getTimeOfDayPeriod(mkLocal(23, 59)), 'evening');
  assert.equal(getTimeOfDayPeriod(mkLocal(0, 0)), 'evening');
  assert.equal(getTimeOfDayPeriod(mkLocal(3, 59)), 'evening');
  assert.equal(getTimeGreeting('id', mkLocal(21, 0)), 'Selamat malam');
  assert.equal(getTimeGreeting('en', mkLocal(2, 30)), 'Good evening');

  assert.equal(getPersonalizedTimeGreeting('id', 'Awan', mkLocal(9, 0)), 'Selamat pagi, Awan');
  assert.equal(getPersonalizedTimeGreeting('en', '', mkLocal(9, 0)), 'Good morning');
});

test('local calendar YYYY-MM-DD streak keys and Intl date formatting stay timezone-safe', () => {
  // Local 00:15 AM on Dec 19 should always stay 2026-12-19 regardless of positive UTC offset
  const justAfterLocalMidnight = new Date(2026, 11, 19, 0, 15, 0);
  assert.equal(getLocalDateKey(justAfterLocalMidnight), '2026-12-19');

  assert.equal(daysBetweenLocalDateKeys('2026-12-17', '2026-12-19'), 2);
  assert.equal(daysBetweenLocalDateKeys('2026-12-19', '2026-12-19'), 0);

  const formattedId = formatLocalDate('2026-12-19', 'id');
  const formattedEn = formatLocalDate('2026-12-19', 'en');
  assert.ok(formattedId.includes('2026'));
  assert.ok(formattedEn.includes('2026'));
  assert.ok(formattedEn.includes('19'));
});

test('auto language resolver handles Android/browser locales and explicit overrides cleanly', () => {
  assert.equal(resolveDeviceLocale(['id-ID', 'en-US']), 'id');
  assert.equal(resolveDeviceLocale(['in-ID']), 'id'); // legacy Android/Java Indonesian code
  assert.equal(resolveDeviceLocale(['en-US', 'id-ID']), 'en');
  assert.equal(resolveDeviceLocale(['ja-JP']), 'en');
  assert.equal(resolveDeviceLocale([], 'id'), 'id');
  assert.equal(resolveDeviceLocale([], 'en-GB'), 'en');

  assert.equal(resolveAppLocale('id', ['en-US']), 'id');
  assert.equal(resolveAppLocale('en', ['id-ID']), 'en');
  assert.equal(resolveAppLocale('auto', ['id-ID']), 'id');
  assert.equal(resolveAppLocale('auto', ['en-US']), 'en');
});

test('parseTimeHHMM and progress backup preserve auto language, uiFont, and notification preferences', () => {
  assert.deepEqual(parseTimeHHMM('07:30'), { hours: 7, minutes: 30, normalized: '07:30' });
  assert.deepEqual(parseTimeHHMM('invalid'), { hours: 19, minutes: 0, normalized: '19:00' });

  const initial = createInitialProgress();
  assert.equal(initial.settings.languagePreference, 'auto');
  assert.equal(initial.settings.uiFont, 'plus-jakarta');
  assert.equal(initial.settings.notificationsEnabled, false);
  assert.equal(initial.settings.reminderTime, '19:00');

  const validated = validateProgressBackup({
    ...initial,
    settings: {
      ...initial.settings,
      languagePreference: 'en',
      uiFont: 'nunito',
      notificationsEnabled: true,
      reminderTime: '20:15',
    },
  });
  assert.equal(validated.valid, true);
  assert.equal(validated.progress?.settings.languagePreference, 'en');
  assert.equal(validated.progress?.settings.locale, 'en');
  assert.equal(validated.progress?.settings.uiFont, 'nunito');
  assert.equal(validated.progress?.settings.notificationsEnabled, true);
  assert.equal(validated.progress?.settings.reminderTime, '20:15');
});
