import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getBittyLine,
  getBittyLineBank,
  pickNextBittyLine,
  resetBittyDialogueHistory,
  type BittyDialogueEvent,
} from './bittyDialogue';
import {
  fetchLegalDocument,
  getBundledLegalMarkdown,
  parseSimpleMarkdown,
} from '../services/legalDocsService';
import {
  hapticBittyPoke,
  hapticBittyRapidTap,
  hapticFolderClose,
  hapticFolderOpen,
  hapticRingFill,
  hapticSliderTick,
} from '../services/audioHapticService';
import { createInitialProgress, validateProgressBackup } from './lessonEngine';
import { APP_SEMVER, getStrings } from '../l10n/strings';
import {
  buildFolderCloseKeyframes,
  buildFolderOpenKeyframes,
  computeFolderFlipDelta,
  FOLDER_CLOSE_DURATION_MS,
  FOLDER_COLLAPSED_SCALE,
  FOLDER_OPEN_DURATION_MS,
  FOLDER_REDUCED_DURATION_MS,
  FOLDER_SCRIM_DURATION_MS,
} from './folderMotion';
import { classifyInlineCodeToken } from './inlineCodeFormat';

const FORBIDDEN_CHARS = /[\u2014\u2013\p{Extended_Pictographic}]/u;
const OFFLINE_ONLINE = /\b(offline|online)\b/i;

test('Bitty v1.3.0 dialogue has >= 12 unique lines per category across all 3 personalities in ID/EN with zero forbidden wording and non-repeating picker', () => {
  const personalities = ['normal', 'sinis', 'menggoda'] as const;
  const events: BittyDialogueEvent[] = [
    'greeting',
    'welcomeTip',
    'correct',
    'wrong',
    'combo3',
    'combo5',
    'motivate30',
    'motivate60',
    'halfway',
    'finalQuestion',
    'recovery',
    'hint',
    'partComplete',
    'lessonVictory',
    'unitVictory',
    'lowHearts',
    'bonusChest',
    'rapidTap',
    'preview',
  ];

  for (const personality of personalities) {
    for (const locale of ['id', 'en'] as const) {
      for (const event of events) {
        const bank = getBittyLineBank(personality, event, locale);
        assert.ok(
          bank.length >= 12,
          `Expected >= 12 lines for ${personality}/${event}/${locale} (got ${bank.length})`
        );
        const uniqueBank = new Set(bank);
        assert.equal(
          uniqueBank.size,
          bank.length,
          `Duplicate lines detected in ${personality}/${event}/${locale}`
        );
        for (let idx = 0; idx < bank.length; idx += 1) {
          const line = getBittyLine(personality, event, locale, 'Awan', idx);
          assert.ok(line.length > 8, `Empty line for ${personality}/${event}/${locale}`);
          assert.equal(
            FORBIDDEN_CHARS.test(line),
            false,
            `Forbidden char in ${personality}/${event}/${locale}: ${line}`
          );
          assert.equal(
            OFFLINE_ONLINE.test(line),
            false,
            `Offline/online in ${personality}/${event}/${locale}: ${line}`
          );
        }
      }
    }
  }

  // Non-repeating picker never returns the same line twice in a row
  resetBittyDialogueHistory();
  let previous = '';
  for (let i = 0; i < 16; i += 1) {
    const next = pickNextBittyLine('sinis', 'rapidTap', 'id', 'Awan');
    assert.notEqual(next, previous, 'pickNextBittyLine repeated the same line consecutively');
    previous = next;
  }

  // Distinct tone between normal, sinis, and menggoda
  assert.notEqual(
    getBittyLine('normal', 'wrong', 'id', 'Awan', 0),
    getBittyLine('sinis', 'wrong', 'id', 'Awan', 0)
  );
  assert.notEqual(
    getBittyLine('sinis', 'correct', 'id', 'Awan', 0),
    getBittyLine('menggoda', 'correct', 'id', 'Awan', 0)
  );
});

test('LegalDocsService fetches GitHub markdown cleanly, falls back to bundled copy, and parses markdown blocks', async () => {
  const mockFetch = (async () =>
    new Response('# Custom Policy\n\n## Section One\n- Safe local storage\n1. First rule\nPlain text.', {
      status: 200,
      headers: { 'Content-Type': 'text/markdown' },
    })) as unknown as typeof fetch;

  const remote = await fetchLegalDocument('privacy', 'id', mockFetch);
  assert.equal(remote.source, 'github');
  const parsed = parseSimpleMarkdown(remote.markdown);
  assert.equal(parsed[0].type, 'h1');
  assert.equal(parsed[1].type, 'h2');
  assert.equal(parsed[2].type, 'bullet');
  assert.equal(parsed[3].type, 'ordered');
  assert.equal(parsed[4].type, 'paragraph');

  const failingFetch = (async () => {
    throw new Error('Unreachable');
  }) as unknown as typeof fetch;

  const fallback = await fetchLegalDocument('terms', 'en', failingFetch);
  assert.equal(fallback.source, 'bundled');
  assert.ok(fallback.markdown.length > 80);

  for (const kind of ['privacy', 'terms'] as const) {
    for (const locale of ['id', 'en'] as const) {
      const md = getBundledLegalMarkdown(kind, locale);
      assert.equal(FORBIDDEN_CHARS.test(md), false, `Forbidden char in bundled ${kind}/${locale}`);
      assert.equal(OFFLINE_ONLINE.test(md), false, `Offline/online word in bundled ${kind}/${locale}`);
    }
  }
});

test('hapticSliderTick throttles rapid calls within 55ms and respects enabled flag', () => {
  assert.equal(hapticSliderTick(false, 10_000), false);
  assert.equal(hapticSliderTick(true, 10_000), true);
  assert.equal(hapticSliderTick(true, 10_020), false);
  assert.equal(hapticSliderTick(true, 10_054), false);
  assert.equal(hapticSliderTick(true, 10_055), true);
});

test('backup validation preserves v1.1.0 avatar gender and bittyPersonality', () => {
  const progress = createInitialProgress();
  progress.profile.avatar.gender = 'female';
  progress.profile.avatar.hairStyle = 2; // Hijab
  progress.settings.bittyPersonality = 'sinis';

  const res = validateProgressBackup(progress);
  assert.equal(res.valid, true);
  assert.equal(res.progress?.profile.avatar.gender, 'female');
  assert.equal(res.progress?.profile.avatar.hairStyle, 2);
  assert.equal(res.progress?.settings.bittyPersonality, 'sinis');
});

test('v1.4.0 UI strings have zero emojis, zero em dashes, and zero offline/online wording', () => {
  assert.equal(APP_SEMVER, '1.4.0');
  for (const locale of ['id', 'en'] as const) {
    const s = getStrings(locale);
    const stringEntries = Object.entries(s).filter(([, v]) => typeof v === 'string') as [string, string][];
    for (const [key, val] of stringEntries) {
      assert.equal(FORBIDDEN_CHARS.test(val), false, `Forbidden char in strings.${locale}.${key}: ${val}`);
      assert.equal(OFFLINE_ONLINE.test(val), false, `Offline/online word in strings.${locale}.${key}: ${val}`);
    }
    const labelArrays = [
      ...s.avatarExpressionLabels,
      ...s.avatarOutfitLabels,
      ...s.avatarMaleHairLabels,
      ...s.avatarFemaleHairLabels,
      ...s.avatarMaleAccessoryLabels,
      ...s.avatarFemaleAccessoryLabels,
    ];
    for (const val of labelArrays) {
      assert.equal(FORBIDDEN_CHARS.test(val), false, `Forbidden char in avatar label (${locale}): ${val}`);
      assert.equal(OFFLINE_ONLINE.test(val), false, `Offline/online word in avatar label (${locale}): ${val}`);
    }
    assert.equal(s.avatarExpressionLabels.length, 6);
    assert.equal(s.avatarOutfitLabels.length, 4);
    assert.equal(s.avatarMaleHairLabels.length, 8);
    assert.equal(s.avatarFemaleHairLabels.length, 8);
    assert.equal(s.avatarMaleAccessoryLabels.length, 8);
    assert.equal(s.avatarFemaleAccessoryLabels.length, 8);
    assert.equal(typeof s.leagueProfileStreakDays, 'function');
    const streakZero = s.leagueProfileStreakDays(0);
    const streakOne = s.leagueProfileStreakDays(1);
    const streakSeven = s.leagueProfileStreakDays(7);
    assert.equal(FORBIDDEN_CHARS.test(streakZero), false);
    assert.equal(OFFLINE_ONLINE.test(streakSeven), false);
    if (locale === 'id') {
      assert.equal(streakZero, '0 hari beruntun');
      assert.equal(streakSeven, '7 hari beruntun');
    } else {
      assert.equal(streakOne, '1 day streak');
      assert.equal(streakSeven, '7 day streak');
    }
  }
});

test('v1.3.3 tuned haptic helpers fail safely on non-vibration environments without throwing', () => {
  assert.doesNotThrow(() => {
    hapticBittyPoke(false);
    hapticBittyPoke(true);
    hapticBittyRapidTap(true);
    hapticRingFill(true);
    hapticFolderOpen(true);
    hapticFolderClose(true);
  });
});

test('computeFolderFlipDelta and single-element FLIP keyframes target exact 48x48 SVG folder center', () => {
  const iconRect = { left: 40, top: 200, width: 48, height: 48 };
  const modalRect = { left: 100, top: 100, width: 600, height: 500 };

  const delta = computeFolderFlipDelta(iconRect, modalRect);
  // iconCenter = (64, 224), panelCenter = (400, 350) -> dx = -336, dy = -126
  assert.equal(delta.dx, -336);
  assert.equal(delta.dy, -126);
  assert.equal(delta.scale, FOLDER_COLLAPSED_SCALE);

  assert.equal(FOLDER_OPEN_DURATION_MS, 460);
  assert.equal(FOLDER_CLOSE_DURATION_MS, 360);
  assert.equal(FOLDER_REDUCED_DURATION_MS, 150);
  assert.equal(FOLDER_SCRIM_DURATION_MS, 260);
  assert.equal(FOLDER_COLLAPSED_SCALE, 0.08);

  // Open keyframes: 0 (scale 0.08, opacity 0) -> 0.28 (opacity 1) -> 1 (center scale 1)
  const openFrames = buildFolderOpenKeyframes(delta);
  assert.equal(openFrames.length, 3);
  assert.equal(openFrames[0].offset, 0);
  assert.equal(openFrames[0].opacity, 0);
  assert.equal(openFrames[0].transform, 'translate3d(-336px, -126px, 0) scale(0.08)');
  assert.equal(openFrames[1].offset, 0.28);
  assert.equal(openFrames[1].opacity, 1);
  assert.equal(openFrames[2].offset, 1);
  assert.equal(openFrames[2].opacity, 1);
  assert.equal(openFrames[2].transform, 'translate3d(0, 0, 0) scale(1)');

  // Close keyframes: 0 (scale 1, opacity 1) -> 0.72 (opacity 0.85) -> 1 (exact icon center, opacity 0)
  const closeFrames = buildFolderCloseKeyframes(delta);
  assert.equal(closeFrames.length, 3);
  assert.equal(closeFrames[0].offset, 0);
  assert.equal(closeFrames[0].opacity, 1);
  assert.equal(closeFrames[0].transform, 'translate3d(0, 0, 0) scale(1)');
  assert.equal(closeFrames[1].offset, 0.72);
  assert.equal(closeFrames[1].opacity, 0.85);
  assert.equal(closeFrames[2].offset, 1);
  assert.equal(closeFrames[2].opacity, 0);
  assert.equal(closeFrames[2].transform, 'translate3d(-336px, -126px, 0) scale(0.08)');

  const fallback = computeFolderFlipDelta(null, modalRect);
  assert.equal(fallback.dx, 0);
  assert.equal(fallback.dy, 24);
  assert.equal(fallback.scale, 0.94);
});

test('classifyInlineCodeToken keeps short tags unbroken and wraps long URLs/paths cleanly', () => {
  assert.equal(classifyInlineCodeToken('Hapus Data Aplikasi').kind, 'short');
  assert.equal(classifyInlineCodeToken('localStorage').kind, 'short');
  assert.equal(classifyInlineCodeToken('.json').kind, 'short');
  assert.equal(classifyInlineCodeToken('github.com/gueawan/Bitloop').kind, 'long');
  assert.equal(classifyInlineCodeToken('github.com/gueawan').kind, 'long');
  assert.equal(classifyInlineCodeToken('src/components/CoursesFolderModal.tsx').kind, 'long');
});
