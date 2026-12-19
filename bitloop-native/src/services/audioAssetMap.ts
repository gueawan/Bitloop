import { BittyPersonality } from '../models/types';

export type BittySharedClipId = 'onboarding_01_intro' | 'onboarding_02_avatar';

export type BittyPersonalityClipId =
  | 'onboarding_03_preview'
  | 'onboarding_04_goal'
  | 'onboarding_05_level'
  | 'onboarding_06_daily_goal'
  | 'onboarding_07_lang_python'
  | 'onboarding_07_lang_javascript'
  | 'onboarding_07_lang_typescript'
  | 'onboarding_07_lang_cpp'
  | 'onboarding_07_lang_web'
  | 'onboarding_07_lang_java'
  | 'onboarding_07_lang_sql'
  | 'onboarding_07_lang_go'
  | 'onboarding_08_ready'
  | 'welcome_back'
  | 'bitty_tap'
  | 'bitty_rapid_tap'
  | 'lesson_correct'
  | 'lesson_wrong'
  | 'lesson_combo'
  | 'lesson_hint'
  | 'lesson_low_hearts'
  | 'lesson_part_complete'
  | 'lesson_level_up'
  | 'lesson_unit_victory'
  | 'lesson_hearts_refill';

export type BittyVoiceClipId = BittySharedClipId | BittyPersonalityClipId;

export const BITTY_SHARED_CLIP_IDS: readonly BittySharedClipId[] = [
  'onboarding_01_intro',
  'onboarding_02_avatar',
];

export const BITTY_PERSONALITY_CLIP_IDS: readonly BittyPersonalityClipId[] = [
  'onboarding_03_preview',
  'onboarding_04_goal',
  'onboarding_05_level',
  'onboarding_06_daily_goal',
  'onboarding_07_lang_python',
  'onboarding_07_lang_javascript',
  'onboarding_07_lang_typescript',
  'onboarding_07_lang_cpp',
  'onboarding_07_lang_web',
  'onboarding_07_lang_java',
  'onboarding_07_lang_sql',
  'onboarding_07_lang_go',
  'onboarding_08_ready',
  'welcome_back',
  'bitty_tap',
  'bitty_rapid_tap',
  'lesson_correct',
  'lesson_wrong',
  'lesson_combo',
  'lesson_hint',
  'lesson_low_hearts',
  'lesson_part_complete',
  'lesson_level_up',
  'lesson_unit_victory',
  'lesson_hearts_refill',
];

/**
 * Static Metro asset loader for all 77 bundled Bitty `.mp3` clips.
 * Metro requires static literal `require(...)` calls so every `.mp3` is compiled
 * natively into the Android APK without network fetches or WebView asset paths.
 */
export function resolveNativeBittyAsset(
  clipId: BittyVoiceClipId,
  personality: BittyPersonality = 'normal'
): number | null {
  try {
    if (clipId === 'onboarding_01_intro') {
      return require('../../assets/audio/bitty/onboarding_01_intro.mp3') as number;
    }
    if (clipId === 'onboarding_02_avatar') {
      return require('../../assets/audio/bitty/onboarding_02_avatar.mp3') as number;
    }

    if (personality === 'sinis') {
      switch (clipId) {
        case 'onboarding_03_preview':
          return require('../../assets/audio/bitty/sinis/onboarding_03_preview.mp3') as number;
        case 'onboarding_04_goal':
          return require('../../assets/audio/bitty/sinis/onboarding_04_goal.mp3') as number;
        case 'onboarding_05_level':
          return require('../../assets/audio/bitty/sinis/onboarding_05_level.mp3') as number;
        case 'onboarding_06_daily_goal':
          return require('../../assets/audio/bitty/sinis/onboarding_06_daily_goal.mp3') as number;
        case 'onboarding_07_lang_python':
          return require('../../assets/audio/bitty/sinis/onboarding_07_lang_python.mp3') as number;
        case 'onboarding_07_lang_javascript':
          return require('../../assets/audio/bitty/sinis/onboarding_07_lang_javascript.mp3') as number;
        case 'onboarding_07_lang_typescript':
          return require('../../assets/audio/bitty/sinis/onboarding_07_lang_typescript.mp3') as number;
        case 'onboarding_07_lang_cpp':
          return require('../../assets/audio/bitty/sinis/onboarding_07_lang_cpp.mp3') as number;
        case 'onboarding_07_lang_web':
          return require('../../assets/audio/bitty/sinis/onboarding_07_lang_web.mp3') as number;
        case 'onboarding_07_lang_java':
          return require('../../assets/audio/bitty/sinis/onboarding_07_lang_java.mp3') as number;
        case 'onboarding_07_lang_sql':
          return require('../../assets/audio/bitty/sinis/onboarding_07_lang_sql.mp3') as number;
        case 'onboarding_07_lang_go':
          return require('../../assets/audio/bitty/sinis/onboarding_07_lang_go.mp3') as number;
        case 'onboarding_08_ready':
          return require('../../assets/audio/bitty/sinis/onboarding_08_ready.mp3') as number;
        case 'welcome_back':
          return require('../../assets/audio/bitty/sinis/welcome_back.mp3') as number;
        case 'bitty_tap':
          return require('../../assets/audio/bitty/sinis/bitty_tap.mp3') as number;
        case 'bitty_rapid_tap':
          return require('../../assets/audio/bitty/sinis/bitty_rapid_tap.mp3') as number;
        case 'lesson_correct':
          return require('../../assets/audio/bitty/sinis/lesson_correct.mp3') as number;
        case 'lesson_wrong':
          return require('../../assets/audio/bitty/sinis/lesson_wrong.mp3') as number;
        case 'lesson_combo':
          return require('../../assets/audio/bitty/sinis/lesson_combo.mp3') as number;
        case 'lesson_hint':
          return require('../../assets/audio/bitty/sinis/lesson_hint.mp3') as number;
        case 'lesson_low_hearts':
          return require('../../assets/audio/bitty/sinis/lesson_low_hearts.mp3') as number;
        case 'lesson_part_complete':
          return require('../../assets/audio/bitty/sinis/lesson_part_complete.mp3') as number;
        case 'lesson_level_up':
          return require('../../assets/audio/bitty/sinis/lesson_level_up.mp3') as number;
        case 'lesson_unit_victory':
          return require('../../assets/audio/bitty/sinis/lesson_unit_victory.mp3') as number;
        case 'lesson_hearts_refill':
          return require('../../assets/audio/bitty/sinis/lesson_hearts_refill.mp3') as number;
      }
    }

    if (personality === 'menggoda') {
      switch (clipId) {
        case 'onboarding_03_preview':
          return require('../../assets/audio/bitty/menggoda/onboarding_03_preview.mp3') as number;
        case 'onboarding_04_goal':
          return require('../../assets/audio/bitty/menggoda/onboarding_04_goal.mp3') as number;
        case 'onboarding_05_level':
          return require('../../assets/audio/bitty/menggoda/onboarding_05_level.mp3') as number;
        case 'onboarding_06_daily_goal':
          return require('../../assets/audio/bitty/menggoda/onboarding_06_daily_goal.mp3') as number;
        case 'onboarding_07_lang_python':
          return require('../../assets/audio/bitty/menggoda/onboarding_07_lang_python.mp3') as number;
        case 'onboarding_07_lang_javascript':
          return require('../../assets/audio/bitty/menggoda/onboarding_07_lang_javascript.mp3') as number;
        case 'onboarding_07_lang_typescript':
          return require('../../assets/audio/bitty/menggoda/onboarding_07_lang_typescript.mp3') as number;
        case 'onboarding_07_lang_cpp':
          return require('../../assets/audio/bitty/menggoda/onboarding_07_lang_cpp.mp3') as number;
        case 'onboarding_07_lang_web':
          return require('../../assets/audio/bitty/menggoda/onboarding_07_lang_web.mp3') as number;
        case 'onboarding_07_lang_java':
          return require('../../assets/audio/bitty/menggoda/onboarding_07_lang_java.mp3') as number;
        case 'onboarding_07_lang_sql':
          return require('../../assets/audio/bitty/menggoda/onboarding_07_lang_sql.mp3') as number;
        case 'onboarding_07_lang_go':
          return require('../../assets/audio/bitty/menggoda/onboarding_07_lang_go.mp3') as number;
        case 'onboarding_08_ready':
          return require('../../assets/audio/bitty/menggoda/onboarding_08_ready.mp3') as number;
        case 'welcome_back':
          return require('../../assets/audio/bitty/menggoda/welcome_back.mp3') as number;
        case 'bitty_tap':
          return require('../../assets/audio/bitty/menggoda/bitty_tap.mp3') as number;
        case 'bitty_rapid_tap':
          return require('../../assets/audio/bitty/menggoda/bitty_rapid_tap.mp3') as number;
        case 'lesson_correct':
          return require('../../assets/audio/bitty/menggoda/lesson_correct.mp3') as number;
        case 'lesson_wrong':
          return require('../../assets/audio/bitty/menggoda/lesson_wrong.mp3') as number;
        case 'lesson_combo':
          return require('../../assets/audio/bitty/menggoda/lesson_combo.mp3') as number;
        case 'lesson_hint':
          return require('../../assets/audio/bitty/menggoda/lesson_hint.mp3') as number;
        case 'lesson_low_hearts':
          return require('../../assets/audio/bitty/menggoda/lesson_low_hearts.mp3') as number;
        case 'lesson_part_complete':
          return require('../../assets/audio/bitty/menggoda/lesson_part_complete.mp3') as number;
        case 'lesson_level_up':
          return require('../../assets/audio/bitty/menggoda/lesson_level_up.mp3') as number;
        case 'lesson_unit_victory':
          return require('../../assets/audio/bitty/menggoda/lesson_unit_victory.mp3') as number;
        case 'lesson_hearts_refill':
          return require('../../assets/audio/bitty/menggoda/lesson_hearts_refill.mp3') as number;
      }
    }

    switch (clipId) {
      case 'onboarding_03_preview':
        return require('../../assets/audio/bitty/normal/onboarding_03_preview.mp3') as number;
      case 'onboarding_04_goal':
        return require('../../assets/audio/bitty/normal/onboarding_04_goal.mp3') as number;
      case 'onboarding_05_level':
        return require('../../assets/audio/bitty/normal/onboarding_05_level.mp3') as number;
      case 'onboarding_06_daily_goal':
        return require('../../assets/audio/bitty/normal/onboarding_06_daily_goal.mp3') as number;
      case 'onboarding_07_lang_python':
        return require('../../assets/audio/bitty/normal/onboarding_07_lang_python.mp3') as number;
      case 'onboarding_07_lang_javascript':
        return require('../../assets/audio/bitty/normal/onboarding_07_lang_javascript.mp3') as number;
      case 'onboarding_07_lang_typescript':
        return require('../../assets/audio/bitty/normal/onboarding_07_lang_typescript.mp3') as number;
      case 'onboarding_07_lang_cpp':
        return require('../../assets/audio/bitty/normal/onboarding_07_lang_cpp.mp3') as number;
      case 'onboarding_07_lang_web':
        return require('../../assets/audio/bitty/normal/onboarding_07_lang_web.mp3') as number;
      case 'onboarding_07_lang_java':
        return require('../../assets/audio/bitty/normal/onboarding_07_lang_java.mp3') as number;
      case 'onboarding_07_lang_sql':
        return require('../../assets/audio/bitty/normal/onboarding_07_lang_sql.mp3') as number;
      case 'onboarding_07_lang_go':
        return require('../../assets/audio/bitty/normal/onboarding_07_lang_go.mp3') as number;
      case 'onboarding_08_ready':
        return require('../../assets/audio/bitty/normal/onboarding_08_ready.mp3') as number;
      case 'welcome_back':
        return require('../../assets/audio/bitty/normal/welcome_back.mp3') as number;
      case 'bitty_tap':
        return require('../../assets/audio/bitty/normal/bitty_tap.mp3') as number;
      case 'bitty_rapid_tap':
        return require('../../assets/audio/bitty/normal/bitty_rapid_tap.mp3') as number;
      case 'lesson_correct':
        return require('../../assets/audio/bitty/normal/lesson_correct.mp3') as number;
      case 'lesson_wrong':
        return require('../../assets/audio/bitty/normal/lesson_wrong.mp3') as number;
      case 'lesson_combo':
        return require('../../assets/audio/bitty/normal/lesson_combo.mp3') as number;
      case 'lesson_hint':
        return require('../../assets/audio/bitty/normal/lesson_hint.mp3') as number;
      case 'lesson_low_hearts':
        return require('../../assets/audio/bitty/normal/lesson_low_hearts.mp3') as number;
      case 'lesson_part_complete':
        return require('../../assets/audio/bitty/normal/lesson_part_complete.mp3') as number;
      case 'lesson_level_up':
        return require('../../assets/audio/bitty/normal/lesson_level_up.mp3') as number;
      case 'lesson_unit_victory':
        return require('../../assets/audio/bitty/normal/lesson_unit_victory.mp3') as number;
      case 'lesson_hearts_refill':
        return require('../../assets/audio/bitty/normal/lesson_hearts_refill.mp3') as number;
    }
  } catch {
    return null;
  }
}
