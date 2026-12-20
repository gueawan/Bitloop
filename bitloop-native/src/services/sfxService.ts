import {
  computeNativeAudioVolume,
  NativeAudioBackend,
  NativeVoicePlayerHandle,
} from './audioService';

export type NativeSfxKind = 'tap' | 'correct' | 'combo' | 'wrong' | 'levelComplete';

const ALL_SFX_KINDS: readonly NativeSfxKind[] = [
  'tap',
  'correct',
  'combo',
  'wrong',
  'levelComplete',
];

const preloadedPlayers = new Map<NativeSfxKind, NativeVoicePlayerHandle>();
let sfxAudioModeReady = false;
let preloadPromise: Promise<void> | null = null;

export function resolveNativeSfxAsset(kind: NativeSfxKind): number | null {
  try {
    switch (kind) {
      case 'tap':
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        return require('../../assets/audio/sfx/sfx_tap.wav') as number;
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
 * Preloads all 5 lightweight Duolingo-style `.wav` SFX players into memory on app startup
 * so button taps, chimes, and fanfares fire with 0ms latency.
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
