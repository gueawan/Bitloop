import {
  computeNativeAudioVolume,
  NativeAudioBackend,
  NativeVoicePlayerHandle,
} from './audioService';

export type NativeSfxKind =
  | 'tap'
  | 'tab'
  | 'folderOpen'
  | 'folderClose'
  | 'sheetOpen'
  | 'sheetClose'
  | 'toggleOn'
  | 'toggleOff'
  | 'themeSwitch'
  | 'bittyBoop'
  | 'blockPick'
  | 'blockRemove'
  | 'reward'
  | 'correct'
  | 'combo'
  | 'wrong'
  | 'levelComplete';

export const ALL_SFX_KINDS: readonly NativeSfxKind[] = [
  'tap',
  'tab',
  'folderOpen',
  'folderClose',
  'sheetOpen',
  'sheetClose',
  'toggleOn',
  'toggleOff',
  'themeSwitch',
  'bittyBoop',
  'blockPick',
  'blockRemove',
  'reward',
  'correct',
  'combo',
  'wrong',
  'levelComplete',
];

const preloadedPlayers = new Map<NativeSfxKind, NativeVoicePlayerHandle>();
let sfxAudioModeReady = false;
let preloadPromise: Promise<void> | null = null;

// Global synced audio settings snapshot so shared components (`SlideUpSheet`, `FolderPopup`,
// `ThemeProvider`, etc.) can play rich SFX cleanly without invasive prop drilling.
let globalSfxEnabled = true;
let globalSfxVolume = 70;

export function syncGlobalSfxSettings(enabled: boolean, volumePercent: number): void {
  globalSfxEnabled = Boolean(enabled);
  globalSfxVolume = Number.isFinite(volumePercent)
    ? Math.max(0, Math.min(100, Math.round(volumePercent)))
    : 70;
}

export function playNativeSfxAuto(kind: NativeSfxKind): boolean {
  return playNativeSfx(kind, globalSfxEnabled, globalSfxVolume);
}

export function resolveNativeSfxAsset(kind: NativeSfxKind): number | null {
  try {
    switch (kind) {
      case 'tap':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_tap.wav') as number;
      case 'tab':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_tab.wav') as number;
      case 'folderOpen':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_folder_open.wav') as number;
      case 'folderClose':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_folder_close.wav') as number;
      case 'sheetOpen':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_sheet_open.wav') as number;
      case 'sheetClose':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_sheet_close.wav') as number;
      case 'toggleOn':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_toggle_on.wav') as number;
      case 'toggleOff':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_toggle_off.wav') as number;
      case 'themeSwitch':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_theme_switch.wav') as number;
      case 'bittyBoop':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_bitty_boop.wav') as number;
      case 'blockPick':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_block_pick.wav') as number;
      case 'blockRemove':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_block_remove.wav') as number;
      case 'reward':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_reward.wav') as number;
      case 'correct':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_correct.wav') as number;
      case 'combo':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_combo.wav') as number;
      case 'wrong':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_wrong.wav') as number;
      case 'levelComplete':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_level_complete.wav') as number;
    }
  } catch {
    return null;
  }
}

function getExpoSfxBackend(): NativeAudioBackend | null {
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

async function ensureSfxAudioMode(backend: NativeAudioBackend): Promise<void> {
  if (sfxAudioModeReady) return;
  sfxAudioModeReady = true;
  if (typeof backend.setAudioModeAsync === 'function') {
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
}

/**
 * Preloads all 17 lightweight Duolingo-style `.wav` SFX players into memory on app startup
 * so UI sounds, chimes, and fanfares fire with 0ms latency.
 */
export async function preloadNativeSfx(options?: {
  backend?: NativeAudioBackend;
  assetResolver?: (kind: NativeSfxKind) => number | null;
}): Promise<void> {
  if (!options && preloadPromise) return preloadPromise;

  const task = (async () => {
    const backend = options?.backend ?? getExpoSfxBackend();
    if (!backend) return;

    await ensureSfxAudioMode(backend);

    const resolver = options?.assetResolver ?? resolveNativeSfxAsset;
    for (const kind of ALL_SFX_KINDS) {
      if (preloadedPlayers.has(kind)) continue;
      const asset = resolver(kind);
      if (asset === null || asset === undefined) continue;
      try {
        const player = backend.createPlayer(asset);
        preloadedPlayers.set(kind, player);
      } catch {
        // Skip failed asset cleanly
      }
    }
  })();

  if (!options) {
    preloadPromise = task;
  }
  await task;
}

/**
 * Plays a preloaded Duolingo-style interaction SFX immediately (`0ms` latency when preloaded).
 * Strictly respects both `enabled` (`soundEnabled`) and `volumePercent` (`sfxVolume`).
 */
export function playNativeSfx(
  kind: NativeSfxKind,
  enabled: boolean,
  volumePercent: number = 70,
  options?: {
    backend?: NativeAudioBackend;
    assetResolver?: (kind: NativeSfxKind) => number | null;
  }
): boolean {
  if (!enabled) return false;
  const volume = computeNativeAudioVolume(volumePercent);
  if (volume <= 0) return false;

  const backend = options?.backend ?? getExpoSfxBackend();
  let player = preloadedPlayers.get(kind);

  if (!player) {
    if (!backend) return false;
    const resolver = options?.assetResolver ?? resolveNativeSfxAsset;
    const asset = resolver(kind);
    if (asset === null || asset === undefined) return false;
    void ensureSfxAudioMode(backend);
    try {
      player = backend.createPlayer(asset);
      preloadedPlayers.set(kind, player);
    } catch {
      return false;
    }
  }

  try {
    player.volume = volume;
    if (typeof player.seekTo === 'function') {
      const seekRes = player.seekTo(0);
      if (seekRes && typeof (seekRes as Promise<void>).then === 'function') {
        void (seekRes as Promise<void>)
          .catch(() => {})
          .finally(() => {
            try {
              player?.play();
            } catch {
              // Ignore playback error
            }
          });
        return true;
      }
    }
    player.play();
    return true;
  } catch {
    return false;
  }
}

export function releaseNativeSfx(): void {
  for (const player of preloadedPlayers.values()) {
    try {
      player.pause();
    } catch {
      // Ignore
    }
    try {
      if (typeof player.remove === 'function') {
        player.remove();
      } else if (typeof player.release === 'function') {
        player.release();
      }
    } catch {
      // Ignore
    }
  }
  preloadedPlayers.clear();
  sfxAudioModeReady = false;
  preloadPromise = null;
}
