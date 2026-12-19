import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { BittyPersonality, LanguageKey } from '../models/types';
import {
  ALL_BITTY_LANGUAGE_CLIP_IDS,
  BITTY_PERSONALITY_CATALOG,
  BITTY_SHARED_CATALOG,
  computePerceptualSfxGain,
  getOnboardingLanguageClipId,
  hasPlayedWelcomeVoiceThisSession,
  isAudioUrlMarkedMissing,
  isBittyVoiceSupportedForLocale,
  isSharedBittyClip,
  markAudioUrlMissing,
  playBittyVoice,
  playCuteSfx,
  playWelcomeBackVoiceOnce,
  resetBittyVoiceSessionState,
  resolveBittyVoiceUrls,
  resolveCuteSfxOverrideUrl,
  setBittySfxVolume,
  stopBittyVoice,
} from './bittyVoice';
import { createInitialProgress, validateProgressBackup } from '../utils/lessonEngine';

test('resolveBittyVoiceUrls maps shared clips to root and personality clips to <personality>/ with normal fallback', () => {
  assert.deepEqual(resolveBittyVoiceUrls('onboarding_01_intro', 'sinis', '/bitloop/'), [
    '/bitloop/audio/bitty/onboarding_01_intro.mp3',
  ]);
  assert.deepEqual(resolveBittyVoiceUrls('onboarding_02_avatar', 'menggoda', './'), [
    './audio/bitty/onboarding_02_avatar.mp3',
  ]);

  assert.deepEqual(resolveBittyVoiceUrls('lesson_wrong', 'normal', '/'), [
    '/audio/bitty/normal/lesson_wrong.mp3',
  ]);
  assert.deepEqual(resolveBittyVoiceUrls('lesson_wrong', 'sinis', '/'), [
    '/audio/bitty/sinis/lesson_wrong.mp3',
    '/audio/bitty/normal/lesson_wrong.mp3',
  ]);
  assert.deepEqual(resolveBittyVoiceUrls('welcome_back', 'menggoda', './'), [
    './audio/bitty/menggoda/welcome_back.mp3',
    './audio/bitty/normal/welcome_back.mp3',
  ]);

  assert.equal(isSharedBittyClip('onboarding_01_intro'), true);
  assert.equal(isSharedBittyClip('onboarding_02_avatar'), true);
  assert.equal(isSharedBittyClip('onboarding_03_preview'), false);

  const allLanguages: LanguageKey[] = [
    'python',
    'javascript',
    'typescript',
    'cpp',
    'web',
    'java',
    'sql',
    'go',
  ];

  for (const lang of allLanguages) {
    const clipId = getOnboardingLanguageClipId(lang);
    assert.equal(clipId, `onboarding_07_lang_${lang}`);
    assert.equal(ALL_BITTY_LANGUAGE_CLIP_IDS[lang], clipId);
    assert.deepEqual(resolveBittyVoiceUrls(clipId, 'sinis', '/'), [
      `/audio/bitty/sinis/onboarding_07_lang_${lang}.mp3`,
      `/audio/bitty/normal/onboarding_07_lang_${lang}.mp3`,
    ]);
  }

  assert.equal(resolveCuteSfxOverrideUrl('correct', '/'), '/audio/bitty/sfx/correct.mp3');
  assert.equal(resolveCuteSfxOverrideUrl('bitty_tap', '/app'), '/app/audio/bitty/sfx/bitty_tap.mp3');
});

test('bittyVoice respects mute toggle, memoizes missing URLs, guards welcome_back once per session, and fails silently without Audio or TTS', () => {
  resetBittyVoiceSessionState();

  assert.equal(
    playBittyVoice('onboarding_01_intro', {
      locale: 'id',
      enabled: false,
      volumePercent: 70,
    }),
    false
  );

  const missingUrl = '/audio/bitty/sinis/lesson_wrong.mp3';
  assert.equal(isAudioUrlMarkedMissing(missingUrl), false);
  markAudioUrlMissing(missingUrl);
  assert.equal(isAudioUrlMarkedMissing(missingUrl), true);

  assert.equal(hasPlayedWelcomeVoiceThisSession(), false);
  playWelcomeBackVoiceOnce({
    locale: 'id',
    personality: 'sinis',
    enabled: true,
    volumePercent: 70,
  });
  assert.equal(hasPlayedWelcomeVoiceThisSession(), true);
  assert.equal(
    playWelcomeBackVoiceOnce({
      locale: 'id',
      personality: 'sinis',
      enabled: true,
      volumePercent: 70,
    }),
    false
  );

  assert.doesNotThrow(() => {
    setBittySfxVolume(80);
    playCuteSfx('correct', { enabled: true });
    playCuteSfx('wrong', { enabled: true });
    playCuteSfx('streak', { enabled: true });
    playCuteSfx('complete', { enabled: true });
    playCuteSfx('bitty_tap', { enabled: true });
    stopBittyVoice();
  });

  resetBittyVoiceSessionState();
  assert.equal(hasPlayedWelcomeVoiceThisSession(), false);
  assert.equal(isAudioUrlMarkedMissing(missingUrl), false);
});

test('playBittyVoice never falls back to browser speechSynthesis and fails silently when mp3 is missing', () => {
  resetBittyVoiceSessionState();
  const prevWindow = (globalThis as unknown as { window?: unknown }).window;
  let speechSynthesisCalled = false;

  (globalThis as unknown as { window?: unknown }).window = {
    speechSynthesis: {
      speak: () => {
        speechSynthesisCalled = true;
      },
      cancel: () => {},
    },
  };

  try {
    const played = playBittyVoice('lesson_correct', {
      locale: 'id',
      personality: 'menggoda',
      enabled: true,
      volumePercent: 70,
    });
    assert.equal(played, false);
    assert.equal(speechSynthesisCalled, false);
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as unknown as { window?: unknown }).window;
    } else {
      (globalThis as unknown as { window?: unknown }).window = prevWindow;
    }
    resetBittyVoiceSessionState();
  }
});

test('bittyVoiceEnabled persists in progress backups and defaults cleanly to true on legacy payloads', () => {
  const initial = createInitialProgress();
  assert.equal(initial.settings.bittyVoiceEnabled, true);

  initial.settings.bittyVoiceEnabled = false;
  const saved = validateProgressBackup(initial);
  assert.equal(saved.valid, true);
  assert.equal(saved.progress?.settings.bittyVoiceEnabled, false);

  const { bittyVoiceEnabled: _omitted, ...legacySettings } = initial.settings;
  const legacyPayload = {
    ...initial,
    settings: legacySettings,
  };
  const restored = validateProgressBackup(legacyPayload);
  assert.equal(restored.valid, true);
  assert.equal(restored.progress?.settings.bittyVoiceEnabled, true);
});

test('computePerceptualSfxGain calibrates 0% strictly silent, 70% punchy, and 100% loud within limiter headroom', () => {
  assert.equal(computePerceptualSfxGain(0), 0);
  assert.equal(computePerceptualSfxGain(-25), 0);

  const at70 = computePerceptualSfxGain(70);
  assert.ok(at70 > 0.8 && at70 < 0.95, `expected 70% gain around 0.87, got ${at70}`);

  const at100 = computePerceptualSfxGain(100);
  assert.ok(at100 >= 1.1 && at100 <= 1.2, `expected 100% gain around 1.15, got ${at100}`);

  assert.ok(computePerceptualSfxGain(35) < at70 && at70 < at100);
});

test('all 77 static MP3 scripts (2 shared + 25x3 personalities) have expression tags on sinis/menggoda and match BITTY_DIALOGUES.md', () => {
  assert.equal(BITTY_SHARED_CATALOG.length, 2);
  assert.equal(BITTY_PERSONALITY_CATALOG.length, 25);

  const dialoguesDoc = fs.readFileSync(
    path.resolve(process.cwd(), 'BITTY_DIALOGUES.md'),
    'utf8'
  );

  for (const entry of BITTY_SHARED_CATALOG) {
    assert.equal(entry.filename, `${entry.id}.mp3`);
    assert.equal(entry.script.includes('{name}'), false);
    assert.equal(entry.script.includes('\u2014'), false);
    assert.ok(dialoguesDoc.includes(`\`${entry.filename}\``));
    assert.ok(dialoguesDoc.includes(entry.script));
  }

  const personalities: BittyPersonality[] = ['normal', 'sinis', 'menggoda'];
  const seenIds = new Set<string>();

  for (const entry of BITTY_PERSONALITY_CATALOG) {
    assert.equal(seenIds.has(entry.id), false, `duplicate clip id ${entry.id}`);
    seenIds.add(entry.id);
    assert.equal(entry.filename, `${entry.id}.mp3`);

    for (const p of personalities) {
      const line = entry.scripts[p];
      assert.ok(line.trim().length > 10, `empty script for ${p}/${entry.id}`);
      assert.equal(line.includes('{name}'), false, `dynamic {name} found in ${p}/${entry.id}`);
      assert.equal(line.includes('\u2014'), false, `em dash found in ${p}/${entry.id}`);
      assert.ok(dialoguesDoc.includes(line), `BITTY_DIALOGUES.md missing ${p}/${entry.id}`);
    }

    // Sinis and Menggoda every single line must carry bracketed expression tags
    assert.match(entry.scripts.sinis, /\[[a-z]+\]/, `missing expression tag in sinis/${entry.id}`);
    assert.match(
      entry.scripts.menggoda,
      /\[[a-z]+\]/,
      `missing expression tag in menggoda/${entry.id}`
    );

    // Distinct copy across all 3 personalities
    assert.notEqual(entry.scripts.normal, entry.scripts.sinis);
    assert.notEqual(entry.scripts.normal, entry.scripts.menggoda);
    assert.notEqual(entry.scripts.sinis, entry.scripts.menggoda);
  }
});

test('strict single-channel player prevents overlap on rapid taps and enforces Indonesian-only guard', () => {
  resetBittyVoiceSessionState();
  const prevWindow = (globalThis as unknown as { window?: unknown }).window;
  const prevAudio = (globalThis as unknown as { Audio?: unknown }).Audio;

  let constructedCount = 0;
  let pauseCount = 0;
  let playCount = 0;
  const playedSrcs: string[] = [];

  class FakeAudio {
    preload = '';
    volume = 1;
    currentTime = 4.2;
    src = '';
    onended: (() => void) | null = null;
    onerror: (() => void) | null = null;

    constructor() {
      constructedCount += 1;
    }
    pause() {
      pauseCount += 1;
    }
    load() {}
    removeAttribute(attr: string) {
      if (attr === 'src') this.src = '';
    }
    play() {
      playCount += 1;
      playedSrcs.push(this.src);
      return Promise.resolve();
    }
  }

  (globalThis as unknown as { window?: unknown }).window = {};
  (globalThis as unknown as { Audio?: unknown }).Audio = FakeAudio;

  try {
    assert.equal(isBittyVoiceSupportedForLocale('id'), true);
    assert.equal(isBittyVoiceSupportedForLocale('en'), false);

    // Rapid consecutive triggers reuse ONE shared Audio element and pause/reset previous playback
    assert.equal(
      playBittyVoice('bitty_tap', { locale: 'id', personality: 'sinis', enabled: true, baseUrl: '/' }),
      true
    );
    assert.equal(
      playBittyVoice('lesson_correct', {
        locale: 'id',
        personality: 'menggoda',
        enabled: true,
        baseUrl: '/',
      }),
      true
    );
    assert.equal(constructedCount, 1, 'must reuse a single shared HTMLAudioElement');
    assert.equal(playCount, 2);
    assert.ok(pauseCount >= 2, 'must pause active track before starting next clip');
    assert.deepEqual(playedSrcs, [
      '/audio/bitty/sinis/bitty_tap.mp3',
      '/audio/bitty/menggoda/lesson_correct.mp3',
    ]);

    // English locale suppresses playback and immediately pauses active audio
    const pausesBeforeEn = pauseCount;
    assert.equal(
      playBittyVoice('lesson_combo', {
        locale: 'en',
        personality: 'normal',
        enabled: true,
        baseUrl: '/',
      }),
      false
    );
    assert.equal(playCount, 2, 'English locale must not start voice playback');
    assert.ok(pauseCount > pausesBeforeEn, 'English locale must stop active playback');

    // Welcome greeting in English does not fire or consume session flag
    assert.equal(
      playWelcomeBackVoiceOnce({ locale: 'en', personality: 'normal', enabled: true, baseUrl: '/' }),
      false
    );
    assert.equal(hasPlayedWelcomeVoiceThisSession(), false);
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as unknown as { window?: unknown }).window;
    } else {
      (globalThis as unknown as { window?: unknown }).window = prevWindow;
    }
    if (prevAudio === undefined) {
      delete (globalThis as unknown as { Audio?: unknown }).Audio;
    } else {
      (globalThis as unknown as { Audio?: unknown }).Audio = prevAudio;
    }
    resetBittyVoiceSessionState();
  }
});
