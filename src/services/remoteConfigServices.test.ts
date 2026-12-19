import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { GITHUB_CONFIG } from '../config/githubConfig';
import {
  getBundledAboutConfig,
  loadCachedAboutConfig,
  parseRemoteAboutJson,
  REMOTE_ABOUT_STORAGE_KEY,
  syncAboutConfigFromGitHub,
} from './aboutService';
import {
  buildFirebasePlayerUrl,
  buildFirebaseTop15Url,
  decodeAvatarId,
  encodeAvatarId,
  fetchRealLeaderboard,
  flushPendingLeagueSync,
  getBundledLeaguesDataset,
  getCurrentLeagueWeekId,
  getOrCreatePlayerId,
  getPendingLeagueSync,
  LEAGUES_LAST_SYNC_STORAGE_KEY,
  LEAGUES_WEEKLY_REFRESH_MS,
  loadCachedLeaguesDataset,
  loadCachedRealLeaderboard,
  parseFirebaseLeaderboardMap,
  parseRemoteLeaguesJson,
  REMOTE_LEAGUES_STORAGE_KEY,
  sanitizeFirebaseLeaguePayload,
  shouldSyncRemoteLeagues,
  syncLeaguesFromGitHub,
  syncMyLeagueScore,
} from './leagueService';
import {
  buildRealWeeklyLeaderboard,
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

test('repository root league.json contains zero fake bots, parses cleanly as metadata, and caches locally', async () => {
  assert.equal(
    GITHUB_CONFIG.leagueUrl,
    'https://raw.githubusercontent.com/gueawan/Bitloop/main/league.json'
  );
  assert.equal(
    GITHUB_CONFIG.firebaseLeagueBaseUrl,
    'https://bitloop-league-default-rtdb.asia-southeast1.firebasedatabase.app'
  );

  const rawLeagueJson = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'league.json'), 'utf8')
  ) as unknown;

  const parsed = parseRemoteLeaguesJson(rawLeagueJson, 'github');
  assert.ok(parsed);
  assert.equal(parsed!.weekId, '2026-W51');
  // Strict zero-bot policy: root league.json carries metadata only
  assert.equal(parsed!.tiers.bronze.rivals.length, 0);
  assert.equal(parsed!.tiers.silver.rivals.length, 0);
  assert.equal(parsed!.tiers.gold.rivals.length, 0);
  assert.equal(parsed!.tiers.sapphire.rivals.length, 0);
  assert.equal(parsed!.tiers.diamond.rivals.length, 0);
  assert.equal(parsed!.tiers.diamond.promotionTop, 0);
  assert.equal(parsed!.tiers.bronze.demotionBottom, 0);
  assert.equal(parsed!.rewards?.gold?.top1, 100);

  const storage = createMemoryStorage();
  let seenUrl = '';
  let seenHeaders: HeadersInit | undefined;

  // 1. Live CORS-safe fetch with force=true busts cache via ?t= and persists to localStorage
  const synced = await syncLeaguesFromGitHub({
    force: true,
    storage,
    nowMs: Date.parse('2026-12-19T12:00:00Z'),
    fetchImpl: (async (url: string | URL, init?: RequestInit) => {
      seenUrl = String(url);
      seenHeaders = init?.headers;
      return new Response(JSON.stringify(rawLeagueJson), { status: 200 });
    }) as typeof fetch,
  });

  assert.equal(synced.fetchedFromRemote, true);
  assert.equal(synced.dataset.weekId, '2026-W51');
  assert.equal(seenHeaders, undefined);
  assert.match(seenUrl, /^https:\/\/raw\.githubusercontent\.com\/gueawan\/Bitloop\/main\/league\.json\?t=\d+$/);
  assert.ok(storage.getItem(REMOTE_LEAGUES_STORAGE_KEY));

  // 2. Network error falls back seamlessly to last cached valid config
  const offlineRes = await syncLeaguesFromGitHub({
    force: true,
    storage,
    nowMs: Date.parse('2026-12-19T12:05:00Z'),
    fetchImpl: (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch,
  });
  assert.equal(offlineRes.fetchedFromRemote, false);
  assert.equal(offlineRes.dataset.weekId, '2026-W51');

  // 3. Invalid JSON falls back cleanly to last cached valid config without corrupting storage
  const malformedRes = await syncLeaguesFromGitHub({
    force: true,
    storage,
    nowMs: Date.parse('2026-12-19T12:10:00Z'),
    fetchImpl: (async () => new Response('<html>invalid</html>', { status: 200 })) as typeof fetch,
  });
  assert.equal(malformedRes.fetchedFromRemote, false);
  assert.equal(malformedRes.dataset.weekId, '2026-W51');

  // 4. Same-week league.json refresh never wipes user weeklyXp or tier
  const profile = createDefaultProfile(new Date('2026-12-19T12:00:00Z'));
  const activeLeague = {
    tier: 'gold' as const,
    joined: true,
    weekKey: '2026-W51',
    lastLeagueWeekId: '2026-W51',
    weeklyXp: 420,
  };
  const sameWeekCheck = reconcileWeeklyLeagueRollover(
    activeLeague,
    profile,
    new Date('2026-12-19T12:10:00Z'),
    synced.dataset
  );
  assert.equal(sameWeekCheck.changed, false);
  assert.equal(sameWeekCheck.league.weeklyXp, 420);
  assert.equal(sameWeekCheck.league.tier, 'gold');
});

test('Firebase RTDB REST league: 0 bots on empty DB, weekly ISO weekId, Top 15 query URL, sorting, offline cache & pending retry', async () => {
  const storage = createMemoryStorage();
  const baseNow = Date.parse('2026-12-19T12:00:00Z');
  const weekId = getCurrentLeagueWeekId(new Date(baseNow));
  assert.match(weekId, /^\d{4}-W\d{2}$/);
  assert.equal(weekId, '2026-W51');

  // Stable anonymous playerId persisted once per device
  const pid1 = getOrCreatePlayerId(storage);
  const pid2 = getOrCreatePlayerId(storage);
  assert.ok(pid1.length >= 8);
  assert.equal(pid1, pid2);

  // Avatar round-trip encoding
  const profile = {
    ...createDefaultProfile(new Date(baseNow)),
    displayName: 'Awan',
    username: 'awan',
  };
  const avatarId = encodeAvatarId(profile.avatar);
  assert.deepEqual(decodeAvatarId(avatarId), profile.avatar);

  // Exact Firebase RTDB REST URLs
  const top15Url = buildFirebaseTop15Url(GITHUB_CONFIG.firebaseLeagueBaseUrl, weekId, 'bronze');
  assert.equal(
    top15Url,
    `${GITHUB_CONFIG.firebaseLeagueBaseUrl}/leagues/${weekId}/bronze.json?orderBy=%22xp%22&limitToLast=15`
  );
  const playerUrl = buildFirebasePlayerUrl(GITHUB_CONFIG.firebaseLeagueBaseUrl, weekId, 'bronze', pid1);
  assert.equal(
    playerUrl,
    `${GITHUB_CONFIG.firebaseLeagueBaseUrl}/leagues/${weekId}/bronze/${encodeURIComponent(pid1)}.json`
  );

  // 1. Empty DB (null) returns strictly 0 players (zero fabricated bots)
  assert.deepEqual(parseFirebaseLeaderboardMap(null), []);
  const emptyBoard = await fetchRealLeaderboard({
    tierId: 'bronze',
    weekId,
    force: true,
    storage,
    nowMs: baseNow,
    fetchImpl: (async () => new Response('null', { status: 200 })) as typeof fetch,
  });
  assert.equal(emptyBoard.fetchedFromRemote, true);
  assert.equal(emptyBoard.players.length, 0);

  // 2. syncMyLeagueScore skips when xp === 0, and validates payload when xp > 0
  const skippedPush = await syncMyLeagueScore({
    tierId: 'bronze',
    xp: 0,
    profile,
    weekId,
    playerId: pid1,
    storage,
    nowMs: baseNow,
  });
  assert.equal(skippedPush.skipped, true);
  assert.equal(skippedPush.synced, false);

  const sanitized = sanitizeFirebaseLeaguePayload({ profile, xp: 150.9, streak: 4, nowMs: baseNow });
  assert.equal(sanitized.name, 'Awan');
  assert.equal(sanitized.username, 'awan');
  assert.equal(sanitized.xp, 150);
  assert.equal(sanitized.updatedAt, baseNow);

  // 3. Offline push failure queues pendingLeagueSync, then flushPendingLeagueSync retries cleanly
  const failedPush = await syncMyLeagueScore({
    tierId: 'bronze',
    xp: 150,
    profile,
    weekId,
    playerId: pid1,
    storage,
    nowMs: baseNow,
    fetchImpl: (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch,
  });
  assert.equal(failedPush.synced, false);
  assert.equal(failedPush.queuedPending, true);
  assert.ok(getPendingLeagueSync(storage));

  let putMethod = '';
  let putUrl = '';
  let putBody = '';
  const flushed = await flushPendingLeagueSync({
    storage,
    nowMs: baseNow + 5000,
    fetchImpl: (async (url: string | URL, init?: RequestInit) => {
      putUrl = String(url);
      putMethod = init?.method ?? '';
      putBody = String(init?.body ?? '');
      return new Response(putBody, { status: 200 });
    }) as typeof fetch,
  });
  assert.equal(flushed, true);
  assert.equal(putMethod, 'PUT');
  assert.equal(putUrl, playerUrl);
  assert.equal(JSON.parse(putBody).xp, 150);
  assert.equal(getPendingLeagueSync(storage), null);

  // 4. Fetch Top 15 sorts descending by XP with earlier updatedAt tie-breaking & caches in localStorage
  let fetchedTop15Url = '';
  const mockDbMap = {
    [pid1]: { name: 'Awan', username: 'awan', avatarId, xp: 150, updatedAt: baseNow + 2000 },
    player_b: { name: 'Budi', username: 'budi', avatarId: 'm_budi', xp: 220, updatedAt: baseNow + 3000 },
    player_c: { name: 'Cici', username: 'cici', avatarId: 'f_cici', xp: 150, updatedAt: baseNow + 1000 },
    bad_zero: { name: 'Zero', username: 'zero', avatarId: 'm_z', xp: 0, updatedAt: baseNow },
  };
  const liveBoard = await fetchRealLeaderboard({
    tierId: 'bronze',
    weekId,
    force: true,
    storage,
    nowMs: baseNow + 10_000,
    fetchImpl: (async (url: string | URL) => {
      fetchedTop15Url = String(url);
      return new Response(JSON.stringify(mockDbMap), { status: 200 });
    }) as typeof fetch,
  });
  assert.equal(fetchedTop15Url, top15Url);
  assert.equal(liveBoard.fetchedFromRemote, true);
  assert.equal(liveBoard.players.length, 3);
  assert.equal(liveBoard.players[0].playerId, 'player_b'); // 220 XP
  assert.equal(liveBoard.players[1].playerId, 'player_c'); // 150 XP, earlier updatedAt
  assert.equal(liveBoard.players[2].playerId, pid1); // 150 XP, later updatedAt

  // Highlighting & dynamic zones when < 5 players
  const uiBoard = buildRealWeeklyLeaderboard(liveBoard.players, pid1, 'bronze');
  assert.equal(uiBoard.length, 3);
  assert.equal(uiBoard[2].isCurrentUser, true);
  assert.equal(uiBoard[2].zone, 'promotion');

  // 5. Offline fetch falls back cleanly to cached Top 15 in localStorage
  const cachedFallback = await fetchRealLeaderboard({
    tierId: 'bronze',
    weekId,
    force: true,
    storage,
    nowMs: baseNow + 20_000,
    fetchImpl: (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch,
  });
  assert.equal(cachedFallback.fetchedFromRemote, false);
  assert.equal(cachedFallback.players.length, 3);
  assert.equal(loadCachedRealLeaderboard('bronze', weekId, storage).length, 3);
});
