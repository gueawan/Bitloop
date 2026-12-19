import test from 'node:test';
import assert from 'node:assert/strict';
import { LanguageKey } from '../models/types';
import {
  ALL_BITTY_LANGUAGE_CLIP_IDS,
  getOnboardingLanguageClipId,
  hasPlayedWelcomeVoiceThisSession,
  isAudioUrlMarkedMissing,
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

test('resolveBittyVoiceUrls builds personality path with automatic default fallback across all 8 languages', () => {
  const [primary, fallback] = resolveBittyVoiceUrls(
    'onboarding_personality',
    'id',
    'sinis',
    '/bitloop/'
  );
  assert.equal(primary, '/bitloop/audio/bitty/id/sinis/onboarding_personality.mp3');
  assert.equal(fallback, '/bitloop/audio/bitty/id/default/onboarding_personality.mp3');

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
    assert.equal(clipId, `onboarding_lang_${lang}`);
    assert.equal(ALL_BITTY_LANGUAGE_CLIP_IDS[lang], clipId);
    const [langPrimary, langFallback] = resolveBittyVoiceUrls(clipId, 'id', 'normal', '/');
    assert.equal(langPrimary, `/audio/bitty/id/normal/onboarding_lang_${lang}.mp3`);
    assert.equal(langFallback, `/audio/bitty/id/default/onboarding_lang_${lang}.mp3`);
  }

  assert.equal(resolveCuteSfxOverrideUrl('correct', '/'), '/audio/bitty/sfx/correct.mp3');
  assert.equal(resolveCuteSfxOverrideUrl('bitty_tap', '/app'), '/app/audio/bitty/sfx/bitty_tap.mp3');
});

test('bittyVoice respects mute toggle, memoizes missing URLs, guards welcome_back once per session, and fails safely without Audio', () => {
  resetBittyVoiceSessionState();

  assert.equal(
    playBittyVoice('onboarding_intro', {
      locale: 'id',
      personality: 'normal',
      enabled: false,
      volumePercent: 70,
    }),
    false
  );

  // Missing URL memoization
  const missingUrl = '/audio/bitty/id/default/onboarding_intro.mp3';
  assert.equal(isAudioUrlMarkedMissing(missingUrl), false);
  markAudioUrlMissing(missingUrl);
  assert.equal(isAudioUrlMarkedMissing(missingUrl), true);

  // Welcome greeting session guard
  assert.equal(hasPlayedWelcomeVoiceThisSession(), false);
  playWelcomeBackVoiceOnce({
    locale: 'id',
    personality: 'normal',
    enabled: true,
    volumePercent: 70,
  });
  assert.equal(hasPlayedWelcomeVoiceThisSession(), true);
  assert.equal(
    playWelcomeBackVoiceOnce({
      locale: 'id',
      personality: 'normal',
      enabled: true,
      volumePercent: 70,
    }),
    false
  );

  // Safe no-op in non-browser environment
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

test('bittyVoiceEnabled persists in progress backups and defaults cleanly to true on legacy payloads', () => {
  const initial = createInitialProgress();
  assert.equal(initial.settings.bittyVoiceEnabled, true);

  initial.settings.bittyVoiceEnabled = false;
  const saved = validateProgressBackup(initial);
  assert.equal(saved.valid, true);
  assert.equal(saved.progress?.settings.bittyVoiceEnabled, false);

  // Legacy backup omitting bittyVoiceEnabled defaults to true
  const { bittyVoiceEnabled: _omitted, ...legacySettings } = initial.settings;
  const legacyPayload = {
    ...initial,
    settings: legacySettings,
  };
  const restored = validateProgressBackup(legacyPayload);
  assert.equal(restored.valid, true);
  assert.equal(restored.progress?.settings.bittyVoiceEnabled, true);
});
