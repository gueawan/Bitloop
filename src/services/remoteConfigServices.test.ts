import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getBundledAboutConfig,
  loadCachedAboutConfig,
  parseRemoteAboutJson,
  REMOTE_ABOUT_STORAGE_KEY,
  syncAboutConfigFromGitHub,
} from './aboutService';
import {
  getBundledLeaguesDataset,
  LEAGUES_LAST_SYNC_STORAGE_KEY,
  LEAGUES_WEEKLY_REFRESH_MS,
  loadCachedLeaguesDataset,
  parseRemoteLeaguesJson,
  REMOTE_LEAGUES_STORAGE_KEY,
  shouldSyncRemoteLeagues,
  syncLeaguesFromGitHub,
} from './leagueService';
import {
  buildWeeklyLeaderboard,
  createDefaultProfile,
  getWeekCountdown,
  reconcileWeeklyLeagueRollover,
} from '../utils/leagueEngine';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.has(key) ? map.get(key)! : null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, String(value));
    },
  };
}

test('aboutService syncs valid about.json, caches in localStorage, sanitizes URLs, and falls back cleanly on error', async () => {
  const storage = createMemoryStorage();
  const payload = {
    creatorName: 'Awan Studio',
    bio: {
      id: 'Halo dari GitHub about.json!',
      en: 'Hello from GitHub about.json!',
    },
    subtext: {
      id: 'Ringan dan aman di perangkatmu.',
      en: 'Fast and safe on your device.',
    },
    socials: [
      { platform: 'github', label: 'GitHub', handle: '@gueawan', url: 'https://github.com/gueawan' },
      { platform: 'youtube', label: 'YouTube', handle: 'Awan Code', url: 'https://youtube.com/@gueawan' },
      { platform: 'twitter', label: 'X', handle: '@gueawan', url: 'https://x.com/gueawan' },
      { platform: 'linkedin', label: 'LinkedIn', handle: 'Awan', url: 'https://linkedin.com/in/gueawan' },
      { platform: 'website', label: 'Portfolio', handle: 'awan.dev', url: 'https://awan.dev' },
      { platform: 'evil', label: 'Bad', handle: 'bad', url: 'javascript:alert(1)' },
    ],
  };

  const mockFetch = (async () =>
    new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })) as unknown as typeof fetch;

  const synced = await syncAboutConfigFromGitHub({
    force: true,
    fetchImpl: mockFetch,
    storage,
    nowMs: 1_700_000_000_000,
  });

  assert.equal(synced.fetchedFromRemote, true);
  assert.equal(synced.config.source, 'github');
  assert.equal(synced.config.creatorName, 'Awan Studio');
  assert.equal(synced.config.socials.length, 5); // javascript: URL rejected
  assert.equal(synced.config.socials[2].platform, 'x'); // twitter normalized to x
  assert.ok(storage.getItem(REMOTE_ABOUT_STORAGE_KEY));

  // Subsequent non-forced call reuses fresh cache without fetching
  let fetchCalled = false;
  const cachedRes = await syncAboutConfigFromGitHub({
    force: false,
    fetchImpl: (async () => {
      fetchCalled = true;
      throw new Error('should not be called');
    }) as unknown as typeof fetch,
    storage,
    nowMs: 1_700_000_005_000,
  });
  assert.equal(fetchCalled, false);
  assert.equal(cachedRes.config.creatorName, 'Awan Studio');

  // Empty storage + failing fetch falls back cleanly to bundled config
  const emptyStorage = createMemoryStorage();
  const fallbackRes = await syncAboutConfigFromGitHub({
    force: true,
    fetchImpl: (async () => new Response('Not Found', { status: 404 })) as unknown as typeof fetch,
    storage: emptyStorage,
  });
  assert.equal(fallbackRes.fetchedFromRemote, false);
  assert.equal(fallbackRes.config.source, 'bundled');
  assert.equal(fallbackRes.config.creatorName, getBundledAboutConfig().creatorName);
  assert.equal(loadCachedAboutConfig(emptyStorage).source, 'bundled');
  assert.equal(parseRemoteAboutJson({ invalid: true }), null);
});

test('leagueService enforces 7-day & expired endsAt auto-sync policy and parses English/Indonesian tier keys', async () => {
  const storage = createMemoryStorage();
  const baseNow = Date.parse('2026-12-20T12:00:00Z');
  assert.equal(shouldSyncRemoteLeagues(baseNow, storage), true);

  const remoteJson = {
    weekId: '2026-W52',
    seasonTitle: { id: 'Musim Liburan', en: 'Holiday Season' },
    endsAt: '2026-12-27T23:59:59Z',
    tiers: {
      perunggu: {
        promotionTop: 3,
        demotionBottom: 0,
        rivals: [
          {
            id: 'gh1',
            name: 'Niko Dev',
            username: '@nikodev',
            xp: 240,
            streak: 15,
            avatarSeed: 'm_niko',
            avatarUrl: 'https://example.com/niko.png',
            avatarConfig: { gender: 'male', expression: 3, hairStyle: 5, outfitStyle: 2 },
          },
          {
            id: 'gh2',
            name: 'Lina Code',
            username: 'linacode',
            xp: 180,
            streak: 9,
            avatarSeed: 'f_lina',
            avatarUrl: 'javascript:alert(1)',
          },
          { id: 'gh3', name: 'Budi SQL', xp: 120, avatarSeed: 'm_budi' },
          { id: 'gh4', name: 'Tia Web', xp: 60, avatarSeed: 'f_tia' },
        ],
      },
      silver: {
        promotionTop: 5,
        demotionBottom: 2,
        rivals: [
          { id: 'gh5', name: 'Dina JS', xp: 350, avatarSeed: 'f_dina' },
          { id: 'gh6', name: 'Eko Py', xp: 210, avatarSeed: 'm_eko' },
        ],
      },
    },
  };

  const mockFetch = (async () =>
    new Response(JSON.stringify(remoteJson), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })) as unknown as typeof fetch;

  const synced = await syncLeaguesFromGitHub({
    force: false,
    fetchImpl: mockFetch,
    storage,
    nowMs: baseNow,
  });

  assert.equal(synced.fetchedFromRemote, true);
  assert.equal(synced.dataset.weekId, '2026-W52');
  assert.equal(synced.dataset.seasonTitle.id, 'Musim Liburan');
  assert.equal(synced.dataset.tiers.bronze.promotionTop, 3);
  assert.equal(synced.dataset.tiers.bronze.rivals.length, 4);
  assert.equal(synced.dataset.tiers.bronze.rivals[0].username, 'nikodev');
  assert.equal(synced.dataset.tiers.bronze.rivals[0].streak, 15);
  assert.equal(synced.dataset.tiers.bronze.rivals[0].avatarUrl, 'https://example.com/niko.png');
  assert.equal(synced.dataset.tiers.bronze.rivals[0].avatarConfig?.expression, 3);
  assert.equal(synced.dataset.tiers.bronze.rivals[1].avatarUrl, undefined); // javascript: rejected
  assert.equal(synced.dataset.tiers.gold.rivals.length, 0); // missing tier never backfilled with dummy rivals
  assert.ok(storage.getItem(REMOTE_LEAGUES_STORAGE_KEY));
  assert.equal(storage.getItem(LEAGUES_LAST_SYNC_STORAGE_KEY), String(baseNow));

  // Within 7 days and before endsAt -> no sync needed
  assert.equal(shouldSyncRemoteLeagues(baseNow + 2 * 24 * 60 * 60 * 1000, storage), false);

  // After endsAt has passed -> triggers auto-sync even if < 7 days elapsed
  assert.equal(shouldSyncRemoteLeagues(Date.parse('2026-12-28T00:05:00Z'), storage), true);

  // After 7 full days -> triggers auto-sync
  assert.equal(shouldSyncRemoteLeagues(baseNow + LEAGUES_WEEKLY_REFRESH_MS, storage), true);

  // Live countdown respects endsAt ISO timestamp
  const countdown = getWeekCountdown(new Date('2026-12-25T23:59:59Z'), synced.dataset.endsAt);
  assert.equal(countdown.days, 2);
  assert.equal(countdown.hours, 0);

  // Invalid payload rejected; bundled fallback contains zero dummy rivals
  assert.equal(parseRemoteLeaguesJson({}), null);
  const bundled = getBundledLeaguesDataset(new Date(baseNow));
  assert.equal(bundled.tiers.diamond.promotionTop, 0);
  assert.equal(bundled.tiers.bronze.demotionBottom, 0);
  assert.equal(bundled.tiers.bronze.rivals.length, 0);
  assert.equal(bundled.tiers.silver.rivals.length, 0);
  assert.equal(bundled.tiers.gold.rivals.length, 0);
  assert.equal(bundled.tiers.sapphire.rivals.length, 0);
  assert.equal(bundled.tiers.diamond.rivals.length, 0);
  assert.equal(loadCachedLeaguesDataset(createMemoryStorage(), new Date(baseNow)).source, 'bundled');
});

test('smart weekly rollover promotes user on newer remote weekId, resets weeklyXp to 0, and emits one-time banner', () => {
  const profile = {
    ...createDefaultProfile(new Date('2026-12-20T12:00:00Z')),
    displayName: 'Awan',
    username: 'awan',
  };

  const nextWeekDataset = parseRemoteLeaguesJson({
    weekId: '2026-W53',
    seasonTitle: { id: 'Musim Tahun Baru', en: 'New Year Season' },
    endsAt: '2027-01-03T23:59:59Z',
    tiers: {
      bronze: {
        promotionTop: 2,
        demotionBottom: 0,
        rivals: [
          { id: 'r1', name: 'Niko', xp: 150, avatarSeed: 'm_niko' },
          { id: 'r2', name: 'Lina', xp: 100, avatarSeed: 'f_lina' },
          { id: 'r3', name: 'Budi', xp: 50, avatarSeed: 'm_budi' },
        ],
      },
    },
  });
  assert.ok(nextWeekDataset);

  const prevLeague = {
    tier: 'bronze' as const,
    joined: true,
    weekKey: '2026-W52',
    lastLeagueWeekId: '2026-W52',
    weeklyXp: 300,
  };

  // Board with 300 XP puts user at rank #1 (inside promotionTop = 2)
  const previewBoard = buildWeeklyLeaderboard(prevLeague, profile, nextWeekDataset);
  assert.equal(previewBoard[0].isCurrentUser, true);
  assert.equal(previewBoard[0].zone, 'promotion');

  const rolled = reconcileWeeklyLeagueRollover(
    prevLeague,
    profile,
    new Date('2026-12-28T10:00:00Z'),
    nextWeekDataset
  );

  assert.equal(rolled.changed, true);
  assert.equal(rolled.league.tier, 'silver');
  assert.equal(rolled.league.weeklyXp, 0);
  assert.equal(rolled.league.lastLeagueWeekId, '2026-W53');
  assert.ok(rolled.league.pendingRolloverBanner);
  assert.equal(rolled.league.pendingRolloverBanner.outcome, 'promoted');
  assert.equal(rolled.league.pendingRolloverBanner.fromWeekId, '2026-W52');
  assert.equal(rolled.league.pendingRolloverBanner.toWeekId, '2026-W53');
  assert.equal(rolled.league.pendingRolloverBanner.finalRank, 1);
  assert.equal(rolled.league.pendingRolloverBanner.previousWeeklyXp, 300);
});
