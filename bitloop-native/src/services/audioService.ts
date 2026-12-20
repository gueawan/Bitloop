import { AppLocale, BittyPersonality, LanguageKey } from '../models/types';
import { BittyVoiceClipId, resolveNativeBittyAsset } from './audioAssetMap';

export type { BittyVoiceClipId } from './audioAssetMap';

export interface NativeVoicePlayerHandle {
  volume: number;
  play: () => void;
  pause: () => void;
  seekTo?: (seconds: number) => Promise<void> | void;
  replace?: (source: number) => void;
  remove?: () => void;
  release?: () => void;
}

export interface NativeAudioBackend {
  createPlayer: (source: number) => NativeVoicePlayerHandle;
  setAudioModeAsync?: (mode: {
    playsInSilentMode?: boolean;
    interruptionMode?: string;
    shouldPlayInBackground?: boolean;
  }) => Promise<void>;
}

export interface PlayBittyVoiceOptions {
  locale: AppLocale;
  personality?: BittyPersonality;
  enabled: boolean;
  volumePercent?: number;
  backend?: NativeAudioBackend;
  assetResolver?: (clipId: BittyVoiceClipId, personality: BittyPersonality) => number | null;
}

export type HapticFeedbackKind = 'tap' | 'correct' | 'wrong' | 'levelUp' | 'selection';

let activeVoicePlayer: NativeVoicePlayerHandle | null = null;
let audioModeConfigured = false;
let playbackSeq = 0;

/**
 * Perceptual volume curve calibrated for real Android phone speakers:
 * - 0% -> 0.00 (strictly silent)
 * - 70% (default) -> ~0.82 (clear & punchy on mobile speakers)
 * - 100% -> 1.00 (full loudness without distortion)
 */
export function computeNativeAudioVolume(volumePercent: number): number {
  const clamped = Number.isFinite(volumePercent)
    ? Math.max(0, Math.min(100, Math.round(volumePercent)))
    : 70;
  if (clamped <= 0) return 0;
  return Math.min(1, Math.pow(clamped / 100, 0.56));
}

/**
 * Indonesian-only Bitty voice guard:
 * Only `'id'` plays spoken Bitty `.mp3` clips. Any non-Indonesian locale stays text-only.
 */
export function isBittyVoiceSupportedForLocale(locale?: AppLocale | null): boolean {
  return locale === 'id';
}

export function getOnboardingLanguageClipId(languageKey: LanguageKey): BittyVoiceClipId {
  return `onboarding_07_lang_${languageKey}` as BittyVoiceClipId;
}

function getExpoAudioBackend(): NativeAudioBackend | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const ExpoAudio = require('expo-audio') as {
      createAudioPlayer?: (source: number) => NativeVoicePlayerHandle;
      setAudioModeAsync?: NativeAudioBackend['setAudioModeAsync'];
    };
    if (ExpoAudio && typeof ExpoAudio.createAudioPlayer === 'function') {
      return {
        createPlayer: (source: number) => ExpoAudio.createAudioPlayer!(source),
        setAudioModeAsync: ExpoAudio.setAudioModeAsync,
      };
    }
  } catch {
    // Outside React Native runtime (e.g., Node.js unit tests)
  }
  return null;
}

/**
 * Immediately pauses, rewinds, and releases any active Bitty voice player so
 * clips NEVER overlap or mix together.
 */
export function stopBittyVoice(): void {
  playbackSeq += 1;
  const current = activeVoicePlayer;
  activeVoicePlayer = null;
  if (!current) return;
  try {
    current.pause();
  } catch {
    // Ignore pause errors
  }
  try {
    void current.seekTo?.(0);
  } catch {
    // Ignore seek errors
  }
  try {
    if (typeof current.remove === 'function') {
      current.remove();
    } else if (typeof current.release === 'function') {
      current.release();
    }
  } catch {
    // Ignore release errors
  }
}

/**
 * Plays a single-channel interruptible static `.mp3` clip for Bitty via `expo-audio`.
 * - Stops & unloads any previous clip immediately before starting the new clip.
 * - Strictly suppressed whenever `locale !== 'id'` (Indonesian-only guard).
 * - Never falls back to robotic TTS.
 */
export async function playBittyVoice(
  clipId: BittyVoiceClipId,
  options: PlayBittyVoiceOptions
): Promise<boolean> {
  stopBittyVoice();

  if (!options.enabled || !isBittyVoiceSupportedForLocale(options.locale)) {
    return false;
  }

  const volume = computeNativeAudioVolume(options.volumePercent ?? 70);
  if (volume <= 0) {
    return false;
  }

  const personality = options.personality ?? 'normal';
  const resolver = options.assetResolver ?? resolveNativeBittyAsset;
  const assetSource = resolver(clipId, personality);
  if (assetSource === null || assetSource === undefined) {
    return false;
  }

  const backend = options.backend ?? getExpoAudioBackend();
  if (!backend) {
    return false;
  }

  const seq = playbackSeq;

  if (!audioModeConfigured && typeof backend.setAudioModeAsync === 'function') {
    audioModeConfigured = true;
    try {
      await backend.setAudioModeAsync({
        playsInSilentMode: true,
        interruptionMode: 'mixWithOthers',
        shouldPlayInBackground: false,
      });
    } catch {
      // Proceed even if audio mode configuration throws
    }
  }

  if (seq !== playbackSeq) {
    return false;
  }

  try {
    const player = backend.createPlayer(assetSource);
    player.volume = volume;
    activeVoicePlayer = player;
    player.play();
    return true;
  } catch {
    stopBittyVoice();
    return false;
  }
}

export {
  playNativeSfx,
  preloadNativeSfx,
  releaseNativeSfx,
  resolveNativeSfxAsset,
} from './sfxService';
export type { NativeSfxKind } from './sfxService';

export function resetAudioServiceForTests(): void {
  stopBittyVoice();
  audioModeConfigured = false;
}

/**
 * Real native Android/iOS tactile haptics powered by `expo-haptics`.
 */
export async function triggerNativeHaptic(
  kind: HapticFeedbackKind,
  enabled: boolean
): Promise<void> {
  if (!enabled) return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const Haptics = require('expo-haptics') as {
      impactAsync: (style: string) => Promise<void>;
      notificationAsync: (type: string) => Promise<void>;
      selectionAsync: () => Promise<void>;
      ImpactFeedbackStyle: { Light: string; Medium: string; Heavy: string };
      NotificationFeedbackType: { Success: string; Error: string; Warning: string };
    };

    switch (kind) {
      case 'tap':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        return;
      case 'selection':
        await Haptics.selectionAsync();
        return;
      case 'correct':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        return;
      case 'wrong':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        return;
      case 'levelUp':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        return;
    }
  } catch {
    // Graceful no-op outside native mobile runtime
  }
}
