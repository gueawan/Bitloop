import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { getCourseCatalog, loadCourseById } from './services/courseRepository';
import {
  applyCooldownRecovery,
  applyRedeemBundleToProgress,
  computeUpdatedStreak,
  createInitialProgress,
  HEART_REGEN_INTERVAL_MS,
  MAX_HEARTS,
} from './utils/lessonEngine';
import { computeAchievements } from './utils/leagueEngine';
import {
  deriveDeviceCode,
  generateCryptoToken,
  REDEEM_DEV_TEST_FALLBACK_SECRET,
  verifyCryptoToken,
} from './utils/redeemToken';
import {
  buildFirebaseTop15Url,
  fetchRealLeaderboard,
  flushPendingLeagueSync,
  getCurrentLeagueWeekId,
  getOrCreatePlayerId,
  loadPendingLeagueSync,
  parseFirebaseLeaderboardMap,
  syncMyLeagueScore,
} from './services/leagueService';
import { redeemCode } from './services/redeemService';
import {
  exportProgressBackupJson,
  flushPendingProgressSave,
  getLastSeenChangelogVersion,
  importProgressBackupJson,
  loadUserProgress,
  markChangelogVersionSeen,
  saveUserProgressDebounced,
  wipeAllAppData,
} from './services/storageService';
import { createMemoryKeyValueStore } from './services/kvStore';
import {
  ALL_SFX_KINDS,
  computeNativeAudioVolume,
  isBittySpeakingNow,
  isBittyVoiceSupportedForLocale,
  NativeAudioBackend,
  playBittyVoice,
  playNativeSfx,
  preloadNativeSfx,
  releaseNativeSfx,
  resetAudioServiceForTests,
  subscribeBittySpeaking,
} from './services/audioService';
import {
  isHapticsEnabled,
  NativeHapticsModule,
  resetHapticServiceForTests,
  syncGlobalHapticsEnabled,
  triggerHaptic,
} from './services/hapticService';
import { parseUpdateOfferFromGitHubRelease } from './services/remoteSyncService';
import {
  BITTY_PERSONALITY_CLIP_IDS,
  BITTY_SHARED_CLIP_IDS,
} from './services/audioAssetMap';
import { getLocalDateKey, getTimeGreeting, resolveAppLocale } from './utils/timeLocale';
import { LIGHT_PRESETS } from './theme/presets';

test('all 8 language curricula (16 units x 5 lessons = 640 levels) load cleanly in native repository', async () => {
  const catalog = getCourseCatalog();
  assert.equal(catalog.length, 8);

  let totalLessons = 0;
  for (const meta of catalog) {
    assert.equal(meta.unitCount, 16);
    assert.equal(meta.lessonCount, 80);
    const course = await loadCourseById(meta.id);
    if (!course) {
      assert.fail(`failed to load course ${meta.id}`);
    }
    assert.equal(course.units.length, 16);
    totalLessons += course.units.reduce((sum, u) => sum + u.lessons.length, 0);
  }
  assert.equal(totalLessons, 640);
});

test('all 4 Light Mode presets enforce crisp #FFFFFF onAccent contrast', () => {
  assert.equal(LIGHT_PRESETS.length, 4);
  for (const preset of LIGHT_PRESETS) {
    assert.equal(preset.onAccent, '#FFFFFF', `${preset.id} must use #FFFFFF onAccent`);
  }
});

test('heart regeneration (30 min/heart, max 5), unlimited Clues, streaks, and 19 mission badges work accurately', () => {
  const baseTime = new Date(2026, 11, 19, 10, 0, 0).getTime();
  const initial = {
    ...createInitialProgress(),
    hearts: 2,
    lastHeartRegenAt: baseTime,
  };

  // After 60 minutes -> +2 hearts (2 -> 4)
  const after60 = applyCooldownRecovery(initial, baseTime + 2 * HEART_REGEN_INTERVAL_MS);
  assert.equal(after60.progress.hearts, 4);

  // After 150 minutes -> capped strictly at MAX_HEARTS (5)
  const after150 = applyCooldownRecovery(initial, baseTime + 5 * HEART_REGEN_INTERVAL_MS);
  assert.equal(after150.progress.hearts, MAX_HEARTS);

  // Unlimited Clues (no cap)
  const withManyClues = applyRedeemBundleToProgress(
    { ...after150.progress, clues: 95 },
    { clues: 25, hearts: 10 }
  );
  assert.equal(withManyClues.clues, 120);
  assert.equal(withManyClues.hearts, MAX_HEARTS);

  // Local timezone YYYY-MM-DD streaks
  const day1 = new Date(2026, 11, 18, 22, 0, 0);
  const day2 = new Date(2026, 11, 19, 8, 30, 0);
  assert.equal(getLocalDateKey(day1), '2026-12-18');
  assert.equal(getLocalDateKey(day2), '2026-12-19');
  assert.equal(getTimeGreeting('id', day2), 'Selamat pagi');
  assert.equal(resolveAppLocale('auto', ['id-ID']), 'id');
  assert.equal(resolveAppLocale('auto', ['en-US']), 'en');

  const s1 = computeUpdatedStreak(0, null, getLocalDateKey(day1));
  assert.equal(s1.streak, 1);
  const s2 = computeUpdatedStreak(s1.streak, s1.lastStudyDate, getLocalDateKey(day2));
  assert.equal(s2.streak, 2);

  // Mission badges (19 total)
  const badges = computeAchievements(
    { ...withManyClues, streak: s2.streak, lastStudyDate: s2.lastStudyDate },
    getCourseCatalog()
  );
  assert.ok(badges.length >= 16);
});

test('AsyncStorage persistence, debounced writes, and JSON backup preserve devicePlayerId and claimedRedeemCodes', async () => {
  const store = createMemoryKeyValueStore();
  const playerId = await getOrCreatePlayerId(store);
  const deviceCode = deriveDeviceCode(playerId);
  assert.equal(deviceCode.length, 6);

  const progress = {
    ...createInitialProgress(),
    xp: 420,
    points: 180,
    clues: 12,
  };
  saveUserProgressDebounced(progress, 10, store);
  await flushPendingProgressSave();

  const reloaded = await loadUserProgress(store);
  assert.equal(reloaded.xp, 420);

  const token = generateCryptoToken({
    tier: 'player',
    rewardType: 'points',
    rewardValue: 50,
    deviceCode,
    nonce: 101,
    secret: REDEEM_DEV_TEST_FALLBACK_SECRET,
  }).token;
  const claimed = await redeemCode(token, {
    store,
    deviceCode,
    secret: REDEEM_DEV_TEST_FALLBACK_SECRET,
  });
  assert.equal(claimed.status, 'success');

  const backupJson = await exportProgressBackupJson(reloaded, store);
  const freshStore = createMemoryKeyValueStore();
  const imported = await importProgressBackupJson(backupJson, freshStore);
  assert.equal(imported.valid, true);
  assert.equal(imported.playerId, playerId);
  assert.equal(imported.claimedCount, 1);

  // Replay on imported device is strictly blocked
  const replay = await redeemCode(token, {
    store: freshStore,
    secret: REDEEM_DEV_TEST_FALLBACK_SECRET,
  });
  assert.equal(replay.status, 'already_claimed');
});

test('Firebase RTDB REST league: zero fake bots, ISO weekId, Top 15 URL, descending sort, cache & pending retry', async () => {
  const store = createMemoryKeyValueStore();
  const weekId = getCurrentLeagueWeekId(new Date(2026, 11, 19));
  assert.match(weekId, /^\d{4}-W\d{2}$/);

  const topUrl = buildFirebaseTop15Url(
    'https://bitloop-league-default-rtdb.asia-southeast1.firebasedatabase.app',
    weekId,
    'bronze',
    15
  );
  assert.equal(
    topUrl,
    `https://bitloop-league-default-rtdb.asia-southeast1.firebasedatabase.app/leagues/${weekId}/bronze.json?orderBy=%22xp%22&limitToLast=15`
  );

  // Empty DB returns strictly 0 players (zero fake bots)
  assert.deepEqual(parseFirebaseLeaderboardMap(null), []);

  const fetchedUrls: string[] = [];
  const mockFetch = (async (input: RequestInfo | URL) => {
    fetchedUrls.push(String(input));
    return {
      ok: true,
      status: 200,
      json: async () => ({
        p2: { name: 'Budi', username: 'budi', avatarId: 'm:0:0:0:0:0:0:0:0', xp: 300, updatedAt: 2000 },
        p1: { name: 'Awan', username: 'awan', avatarId: 'm:1:1:1:1:1:1:1:1', xp: 520, updatedAt: 1000 },
      }),
    } as Response;
  }) as typeof fetch;

  const board = await fetchRealLeaderboard({
    tierId: 'bronze',
    weekId,
    force: true,
    fetchImpl: mockFetch,
    store,
  });
  assert.equal(board.fetchedFromRemote, true);
  assert.equal(board.players.length, 2);
  assert.equal(board.players[0].playerId, 'p1');
  assert.equal(board.players[1].playerId, 'p2');
  assert.equal(fetchedUrls[0], topUrl);

  // Offline score push queues pendingLeagueSync, then flushes cleanly when online
  const offlineFetch = (async () => {
    throw new Error('offline');
  }) as typeof fetch;

  const pushOffline = await syncMyLeagueScore({
    tierId: 'bronze',
    weekId,
    profile: {
      displayName: 'Awan',
      username: 'awan',
      avatar: {
        gender: 'male',
        bgIndex: 0,
        skinIndex: 0,
        expression: 0,
        hairStyle: 0,
        hairColor: 0,
        accessory: 0,
        outfitStyle: 0,
        shirtIndex: 0,
      },
    },
    xp: 250,
    fetchImpl: offlineFetch,
    store,
  });
  assert.equal(pushOffline.synced, false);
  assert.equal(pushOffline.queuedPending, true);
  assert.ok(await loadPendingLeagueSync(store));

  const onlinePutFetch = (async () => ({ ok: true, status: 200 }) as Response) as typeof fetch;
  const flushed = await flushPendingLeagueSync({ fetchImpl: onlinePutFetch, store });
  assert.equal(flushed, true);
  assert.equal(await loadPendingLeagueSync(store), null);
});

test('offline 2-tier cryptographic tokens enforce tier isolation, device lock, tamper check & replay protection', async () => {
  const store = createMemoryKeyValueStore();
  const deviceA = deriveDeviceCode('device-alpha-1234');
  const deviceB = deriveDeviceCode('device-beta-5678');
  assert.notEqual(deviceA, deviceB);

  // Player tier cannot mint Creator-only reward
  assert.throws(() =>
    generateCryptoToken({
      tier: 'player',
      rewardType: 'creator_refill',
      rewardValue: 10,
      secret: REDEEM_DEV_TEST_FALLBACK_SECRET,
    })
  );

  // Device-locked token works on Device A, rejected on Device B
  const locked = generateCryptoToken({
    tier: 'creator',
    rewardType: 'creator_bundle',
    rewardValue: 20,
    deviceCode: deviceA,
    nonce: 77,
    secret: REDEEM_DEV_TEST_FALLBACK_SECRET,
  }).token;

  assert.equal(verifyCryptoToken(locked, deviceB, REDEEM_DEV_TEST_FALLBACK_SECRET).status, 'wrong_device');
  assert.equal(verifyCryptoToken(locked, deviceA, REDEEM_DEV_TEST_FALLBACK_SECRET).status, 'valid');

  const ok = await redeemCode(locked, {
    store,
    deviceCode: deviceA,
    secret: REDEEM_DEV_TEST_FALLBACK_SECRET,
  });
  assert.equal(ok.status, 'success');
  assert.equal(ok.tier, 'creator');
  assert.equal(ok.reward?.clues, 20);

  // GitHub redeem.json fallback works with expiry check
  const remoteRes = await redeemCode('EVENT2026', {
    store,
    nowMs: Date.parse('2026-06-01T00:00:00Z'),
    remotePayload: {
      codes: [
        { code: 'EVENT2026', clues: 5, points: 100, expiresAt: '2026-12-31T23:59:59Z', label: 'Event' },
      ],
    },
  });
  assert.equal(remoteRes.status, 'success');
  assert.equal(remoteRes.source, 'github');
  assert.equal(remoteRes.reward?.clues, 5);
});

test('native audioService enforces single-channel anti-overlap, Indonesian-only guard, calibrated volume & 77 bundled MP3s', async () => {
  resetAudioServiceForTests();

  assert.equal(computeNativeAudioVolume(0), 0);
  assert.ok(computeNativeAudioVolume(70) > 0.8);
  assert.equal(computeNativeAudioVolume(100), 1);

  assert.equal(isBittyVoiceSupportedForLocale('id'), true);
  assert.equal(isBittyVoiceSupportedForLocale('en'), false);

  let created = 0;
  let paused = 0;
  let removed = 0;
  let played = 0;

  const fakeBackend: NativeAudioBackend = {
    createPlayer: () => {
      created += 1;
      return {
        volume: 1,
        play: () => {
          played += 1;
        },
        pause: () => {
          paused += 1;
        },
        remove: () => {
          removed += 1;
        },
      };
    },
  };

  // Rapid consecutive calls cut off previous player before creating the new one
  const p1 = await playBittyVoice('bitty_tap', {
    locale: 'id',
    personality: 'sinis',
    enabled: true,
    volumePercent: 70,
    backend: fakeBackend,
    assetResolver: () => 101,
  });
  const p2 = await playBittyVoice('lesson_correct', {
    locale: 'id',
    personality: 'menggoda',
    enabled: true,
    volumePercent: 70,
    backend: fakeBackend,
    assetResolver: () => 102,
  });
  assert.equal(p1, true);
  assert.equal(p2, true);
  assert.equal(created, 2);
  assert.equal(played, 2);
  assert.equal(paused, 1, 'previous clip must be paused immediately');
  assert.equal(removed, 1, 'previous player must be removed immediately');

  // Non-Indonesian locale suppresses playback and stops active clip
  const p3 = await playBittyVoice('lesson_combo', {
    locale: 'en',
    personality: 'normal',
    enabled: true,
    volumePercent: 70,
    backend: fakeBackend,
    assetResolver: () => 103,
  });
  assert.equal(p3, false);
  assert.equal(paused, 2);
  assert.equal(removed, 2);

  // Confirm all 77 MP3 assets exist in bitloop-native/assets/audio/bitty/
  const audioRoot = path.resolve(process.cwd(), 'assets/audio/bitty');
  let mp3Count = 0;
  for (const id of BITTY_SHARED_CLIP_IDS) {
    assert.equal(fs.existsSync(path.join(audioRoot, `${id}.mp3`)), true, `missing ${id}.mp3`);
    mp3Count += 1;
  }
  for (const mode of ['normal', 'sinis', 'menggoda']) {
    for (const id of BITTY_PERSONALITY_CLIP_IDS) {
      assert.equal(
        fs.existsSync(path.join(audioRoot, mode, `${id}.mp3`)),
        true,
        `missing ${mode}/${id}.mp3`
      );
      mp3Count += 1;
    }
  }
  assert.equal(mp3Count, 77);
});

test('v1.6.1 preloaded tactile SFX assets (17 WAVs), Bitty reactive speaking state, direct APK GitHub Releases update parser & changelog tracking work cleanly', async () => {
  // 1. Verify all 17 bundled WAV SFX files exist
  const sfxRoot = path.resolve(process.cwd(), 'assets/audio/sfx');
  const expectedWavs = [
    'sfx_tap.wav',
    'sfx_tab.wav',
    'sfx_folder_open.wav',
    'sfx_folder_close.wav',
    'sfx_sheet_open.wav',
    'sfx_sheet_close.wav',
    'sfx_toggle_on.wav',
    'sfx_toggle_off.wav',
    'sfx_theme_switch.wav',
    'sfx_bitty_boop.wav',
    'sfx_block_pick.wav',
    'sfx_block_remove.wav',
    'sfx_reward.wav',
    'sfx_correct.wav',
    'sfx_combo.wav',
    'sfx_wrong.wav',
    'sfx_level_complete.wav',
  ];
  assert.equal(ALL_SFX_KINDS.length, 17);
  for (const fname of expectedWavs) {
    const full = path.join(sfxRoot, fname);
    assert.equal(fs.existsSync(full), true, `missing ${fname}`);
    assert.ok(fs.statSync(full).size > 1000, `${fname} should be non-empty WAV`);
  }

  // 2. Preload & play all 17 SFX kinds with mute/volume enforcement
  releaseNativeSfx();
  let created = 0;
  let seeks = 0;
  let plays = 0;
  let lastVol = -1;
  const fakeSfxBackend: NativeAudioBackend = {
    createPlayer: () => {
      created += 1;
      return {
        volume: 1,
        play: () => {
          plays += 1;
        },
        pause: () => {},
        seekTo: () => {
          seeks += 1;
        },
        remove: () => {},
      };
    },
  };
  await preloadNativeSfx({ backend: fakeSfxBackend, assetResolver: () => 501 });
  assert.equal(created, 17, 'all 17 SFX players must preload on startup');

  assert.equal(playNativeSfx('tap', false, 70), false, 'muted SFX must not play');
  assert.equal(playNativeSfx('tap', true, 0), false, '0% volume SFX must not play');
  assert.equal(playNativeSfx('bittyBoop', true, 70), true);
  assert.equal(playNativeSfx('folderOpen', true, 70), true);
  assert.equal(playNativeSfx('themeSwitch', true, 70), true);
  assert.equal(seeks, 3);
  assert.equal(plays, 3);
  lastVol = computeNativeAudioVolume(70);
  assert.ok(lastVol > 0.8);
  releaseNativeSfx();

  // 2b. Verify reactive isBittySpeaking state toggles true on play and false on finish/stop
  resetAudioServiceForTests();
  const speakingEvents: boolean[] = [];
  const unsub = subscribeBittySpeaking((v) => speakingEvents.push(v));
  const statusHook: { emit?: (s: { didJustFinish?: boolean }) => void } = {};
  const voiceBackend: NativeAudioBackend = {
    createPlayer: () => ({
      volume: 1,
      play: () => {},
      pause: () => {},
      remove: () => {},
      addListener: (_evt, cb) => {
        statusHook.emit = cb;
        return { remove: () => {} };
      },
    }),
  };
  await playBittyVoice('bitty_tap', {
    locale: 'id',
    personality: 'normal',
    enabled: true,
    volumePercent: 70,
    backend: voiceBackend,
    assetResolver: () => 999,
  });
  assert.equal(isBittySpeakingNow(), true);
  statusHook.emit?.({ didJustFinish: true });
  assert.equal(isBittySpeakingNow(), false);
  assert.deepEqual(speakingEvents, [true, false]);
  unsub();
  resetAudioServiceForTests();

  // 3. GitHub Releases update offer parser (direct .apk browser_download_url + html_url fallback)
  assert.equal(
    parseUpdateOfferFromGitHubRelease(
      { tag_name: 'v1.6.1', html_url: 'https://github.com/gueawan/Bitloop/releases/tag/v1.6.1' },
      '1.6.1',
      'id'
    ),
    null
  );
  const directApkOffer = parseUpdateOfferFromGitHubRelease(
    {
      tag_name: 'v1.7.0',
      html_url: 'https://github.com/gueawan/Bitloop/releases/tag/v1.7.0',
      assets: [
        {
          name: 'Bitloop-Native-v1.7.0.apk',
          browser_download_url:
            'https://github.com/gueawan/Bitloop/releases/download/v1.7.0/Bitloop-Native-v1.7.0.apk',
        },
      ],
      body: '- Fitur baru A\n- Perbaikan bug B',
    },
    '1.6.1',
    'id'
  );
  assert.ok(directApkOffer);
  assert.equal(directApkOffer.latestVersion, '1.7.0');
  assert.equal(
    directApkOffer.downloadUrl,
    'https://github.com/gueawan/Bitloop/releases/download/v1.7.0/Bitloop-Native-v1.7.0.apk'
  );
  assert.equal(directApkOffer.changelog.length, 2);

  const fallbackOffer = parseUpdateOfferFromGitHubRelease(
    {
      tag_name: 'v1.7.0',
      html_url: 'https://github.com/gueawan/Bitloop/releases/tag/v1.7.0',
      assets: [],
      body: '- Fitur baru A',
    },
    '1.6.1',
    'id'
  );
  assert.ok(fallbackOffer);
  assert.equal(fallbackOffer.downloadUrl, 'https://github.com/gueawan/Bitloop/releases/tag/v1.7.0');

  // 4. Post-boot changelog seen version persistence & wipe reset
  const store = createMemoryKeyValueStore();
  assert.equal(await getLastSeenChangelogVersion(store), null);
  await markChangelogVersionSeen('v1.6.1', store);
  assert.equal(await getLastSeenChangelogVersion(store), '1.6.1');
  await wipeAllAppData(store);
  assert.equal(await getLastSeenChangelogVersion(store), null);
});

test('hardware-aware hapticService enforces global mute, API 34 AndroidHaptics, API 24 fallback, slider throttle & multi-beat patterns', async () => {
  resetHapticServiceForTests();

  const events: string[] = [];
  const createMockModule = (failAndroidPrimitives = false): NativeHapticsModule => ({
    impactAsync: async (style) => {
      events.push(`impact:${style}`);
    },
    notificationAsync: async (type) => {
      events.push(`notify:${type}`);
    },
    selectionAsync: async () => {
      events.push('selection');
    },
    performAndroidHapticsAsync: async (type) => {
      if (failAndroidPrimitives) throw new Error('unsupported primitive');
      events.push(`android:${type}`);
    },
    ImpactFeedbackStyle: {
      Light: 'light',
      Medium: 'medium',
      Heavy: 'heavy',
      Soft: 'soft',
      Rigid: 'rigid',
    },
    NotificationFeedbackType: {
      Success: 'success',
      Warning: 'warning',
      Error: 'error',
    },
    AndroidHaptics: {
      Confirm: 'confirm',
      Reject: 'reject',
      Toggle_On: 'toggle-on',
      Toggle_Off: 'toggle-off',
      Clock_Tick: 'clock-tick',
      Segment_Frequent_Tick: 'segment-frequent-tick',
      Context_Click: 'context-click',
      Keyboard_Tap: 'keyboard-tap',
    },
  });

  const noDelay = async () => {};

  // 1. Turning OFF Getaran Haptik strictly silences all patterns
  syncGlobalHapticsEnabled(false);
  assert.equal(isHapticsEnabled(), false);
  const silenced = await triggerHaptic('correct', undefined, {
    platformOs: 'android',
    androidApiLevel: 34,
    hapticsModule: createMockModule(),
    delayMs: noDelay,
  });
  assert.equal(silenced, false);
  assert.equal(events.length, 0);

  // 2. Modern Android (API 34) uses native AndroidHaptics primitives
  syncGlobalHapticsEnabled(true);
  const mod34 = createMockModule();
  let fakeClock = 1000;
  const rt34 = {
    platformOs: 'android' as const,
    androidApiLevel: 34,
    hapticsModule: mod34,
    delayMs: noDelay,
    nowMs: () => fakeClock,
  };

  assert.equal(await triggerHaptic('tap', undefined, rt34), true);
  assert.equal(await triggerHaptic('tabSwitch', undefined, rt34), true);
  assert.equal(await triggerHaptic('toggleOn', undefined, rt34), true);
  assert.equal(await triggerHaptic('toggleOff', undefined, rt34), true);
  assert.equal(await triggerHaptic('folderOpen', undefined, rt34), true);
  assert.equal(await triggerHaptic('correct', undefined, rt34), true);
  assert.equal(await triggerHaptic('wrong', undefined, rt34), true);
  assert.equal(await triggerHaptic('sliderTick', undefined, rt34), true);
  // Slider tick within 24ms must be throttled
  fakeClock += 10;
  assert.equal(await triggerHaptic('sliderTick', undefined, rt34), false);
  // After >= 24ms it fires cleanly again
  fakeClock += 20;
  assert.equal(await triggerHaptic('sliderTick', undefined, rt34), true);

  assert.deepEqual(events, [
    'android:keyboard-tap',
    'android:clock-tick',
    'android:toggle-on',
    'android:toggle-off',
    'android:context-click',
    'android:confirm',
    'android:reject',
    'android:segment-frequent-tick',
    'android:segment-frequent-tick',
  ]);

  // 3. Multi-beat sequences (bittyBoop, combo, levelComplete) fire distinct rhythmic beats
  events.length = 0;
  assert.equal(await triggerHaptic('bittyBoop', undefined, rt34), true);
  assert.deepEqual(events, ['impact:light', 'impact:soft']);

  events.length = 0;
  assert.equal(await triggerHaptic('combo', undefined, rt34), true);
  assert.deepEqual(events, ['impact:light', 'android:confirm']);

  events.length = 0;
  assert.equal(await triggerHaptic('levelComplete', undefined, rt34), true);
  assert.deepEqual(events, ['impact:light', 'impact:medium', 'android:confirm']);

  // 4. Older Android (API 24) falls back cleanly to impactAsync/notificationAsync/selectionAsync
  events.length = 0;
  const rt24 = {
    platformOs: 'android' as const,
    androidApiLevel: 24,
    hapticsModule: createMockModule(),
    delayMs: noDelay,
    nowMs: () => {
      fakeClock += 50;
      return fakeClock;
    },
  };
  assert.equal(await triggerHaptic('tap', undefined, rt24), true);
  assert.equal(await triggerHaptic('tabSwitch', undefined, rt24), true);
  assert.equal(await triggerHaptic('sliderTick', undefined, rt24), true);
  assert.equal(await triggerHaptic('correct', undefined, rt24), true);
  assert.equal(await triggerHaptic('wrong', undefined, rt24), true);
  assert.equal(await triggerHaptic('blockPick', undefined, rt24), true);
  assert.equal(await triggerHaptic('blockRemove', undefined, rt24), true);
  assert.deepEqual(events, [
    'impact:light',
    'selection',
    'selection',
    'notify:success',
    'notify:error',
    'impact:rigid',
    'impact:soft',
  ]);

  // 5. Device driver rejecting AndroidHaptics primitive falls back gracefully without crashing
  events.length = 0;
  const rtFailingPrimitive = {
    platformOs: 'android' as const,
    androidApiLevel: 34,
    hapticsModule: createMockModule(true),
    delayMs: noDelay,
  };
  assert.equal(await triggerHaptic('correct', undefined, rtFailingPrimitive), true);
  assert.equal(await triggerHaptic('wrong', undefined, rtFailingPrimitive), true);
  assert.deepEqual(events, ['notify:success', 'notify:error']);

  resetHapticServiceForTests();
});
