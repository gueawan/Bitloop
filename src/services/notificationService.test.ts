import test from 'node:test';
import assert from 'node:assert/strict';
import { BittyPersonality } from '../models/types';
import {
  computeHeartsFullAtMs,
  dispatchBittyNotification,
  getNotificationMessage,
  NotificationCategory,
  shouldShowComebackNudge,
} from './notificationService';
import { HEART_REGEN_INTERVAL_MS } from '../utils/lessonEngine';

const PERSONALITIES: BittyPersonality[] = ['normal', 'sinis', 'menggoda'];
const CATEGORIES: NotificationCategory[] = [
  'daily_practice',
  'streak_risk',
  'hearts_full',
  'comeback',
];

test('personality-driven notification copy is distinct across all personalities, categories, and locales with policy compliance', () => {
  const emojiRe = /\p{Extended_Pictographic}/u;
  const forbiddenWordRe = /\b(offline|online)\b/i;

  for (const locale of ['id', 'en'] as const) {
    for (const category of CATEGORIES) {
      const bodies = new Set<string>();
      for (const personality of PERSONALITIES) {
        const msg = getNotificationMessage(category, personality, locale);
        assert.ok(msg.title.length >= 4);
        assert.ok(msg.body.length >= 15);
        assert.equal(emojiRe.test(msg.title + msg.body), false, `Emoji found in ${personality}/${category}`);
        assert.equal(msg.title.includes('\u2014') || msg.body.includes('\u2014'), false);
        assert.equal(forbiddenWordRe.test(msg.title + ' ' + msg.body), false);
        bodies.add(msg.body);
      }
      // Every personality must produce distinct authentic wording
      assert.equal(bodies.size, PERSONALITIES.length);
    }
  }
});

test('computeHeartsFullAtMs and shouldShowComebackNudge calculate exact schedules', () => {
  const t0 = 1_700_000_000_000;
  // Full hearts -> null
  assert.equal(computeHeartsFullAtMs(5, 5, null, t0), null);
  // 3/5 hearts missing 2 hearts -> anchor + 2 * 30 min
  assert.equal(
    computeHeartsFullAtMs(3, 5, t0, t0 + 10_000),
    t0 + 2 * HEART_REGEN_INTERVAL_MS
  );

  const today = new Date(2026, 11, 19, 10, 0, 0);
  assert.equal(shouldShowComebackNudge('2026-12-19', today), false);
  assert.equal(shouldShowComebackNudge('2026-12-18', today), false);
  assert.equal(shouldShowComebackNudge('2026-12-17', today), true);
  assert.equal(shouldShowComebackNudge(null, today), false);
});

test('dispatchBittyNotification falls back cleanly to in-app banner when browser API is unavailable', async () => {
  let receivedTitle = '';
  let receivedBody = '';

  const payload = await dispatchBittyNotification({
    category: 'daily_practice',
    personality: 'sinis',
    locale: 'id',
    onInAppBanner: (n) => {
      receivedTitle = n.title;
      receivedBody = n.body;
    },
  });

  assert.equal(payload.channel, 'in-app');
  assert.equal(payload.personality, 'sinis');
  assert.equal(receivedTitle, payload.title);
  assert.equal(receivedBody, payload.body);
  assert.ok(receivedBody.includes('5 menit'));
});
