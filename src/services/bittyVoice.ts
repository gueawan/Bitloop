import { AppLocale, BittyPersonality, LanguageKey } from '../models/types';

export type BittyVoiceClipId =
  | 'onboarding_intro'
  | 'onboarding_avatar'
  | 'onboarding_personality'
  | 'onboarding_goal'
  | 'onboarding_level'
  | 'onboarding_daily_goal'
  | 'welcome_back'
  | `onboarding_lang_${LanguageKey}`;

export type CuteSfxKind = 'correct' | 'wrong' | 'streak' | 'complete' | 'bitty_tap';

export interface BittyVoicePlayOptions {
  locale: AppLocale;
  personality?: BittyPersonality;
  enabled: boolean;
  volumePercent?: number;
  baseUrl?: string;
}

export interface CuteSfxPlayOptions {
  enabled: boolean;
  volumePercent?: number;
  baseUrl?: string;
}

export const ALL_BITTY_LANGUAGE_CLIP_IDS: Record<LanguageKey, BittyVoiceClipId> = {
  python: 'onboarding_lang_python',
  javascript: 'onboarding_lang_javascript',
  typescript: 'onboarding_lang_typescript',
  cpp: 'onboarding_lang_cpp',
  web: 'onboarding_lang_web',
  java: 'onboarding_lang_java',
  sql: 'onboarding_lang_sql',
  go: 'onboarding_lang_go',
};

let activeVoiceAudio: HTMLAudioElement | null = null;
let playbackSeq = 0;
let welcomeVoicePlayedThisSession = false;

const missingAudioUrls = new Set<string>();
const sfxOverrideStatus = new Map<CuteSfxKind, 'ready' | 'missing'>();
const sfxAudioCache = new Map<CuteSfxKind, HTMLAudioElement>();
const MAX_CACHED_SFX_ELEMENTS = 5;

let synthCtx: AudioContext | null = null;
let synthMasterGain: GainNode | null = null;
let synthVolumeScale = 0.7;

function clampVolumePercent(volumePercent?: number): number {
  if (typeof volumePercent !== 'number' || !Number.isFinite(volumePercent)) {
    return 70;
  }
  return Math.max(0, Math.min(100, Math.round(volumePercent)));
}

function resolveBaseUrl(overrideBase?: string): string {
  const raw =
    overrideBase ??
    (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL
      ? (import.meta as { env?: { BASE_URL?: string } }).env!.BASE_URL!
      : '/');
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export function getOnboardingLanguageClipId(languageKey: LanguageKey): BittyVoiceClipId {
  return ALL_BITTY_LANGUAGE_CLIP_IDS[languageKey];
}

/**
 * Returns `[personalityUrl, defaultFallbackUrl]` for a spoken Bitty clip.
 */
export function resolveBittyVoiceUrls(
  clipId: BittyVoiceClipId,
  locale: AppLocale,
  personality: BittyPersonality = 'normal',
  baseUrl?: string
): [string, string] {
  const base = resolveBaseUrl(baseUrl);
  const primary = `${base}audio/bitty/${locale}/${personality}/${clipId}.mp3`;
  const fallback = `${base}audio/bitty/${locale}/default/${clipId}.mp3`;
  return [primary, fallback];
}

export function resolveCuteSfxOverrideUrl(kind: CuteSfxKind, baseUrl?: string): string {
  const base = resolveBaseUrl(baseUrl);
  return `${base}audio/bitty/sfx/${kind}.mp3`;
}

export function isAudioUrlMarkedMissing(url: string): boolean {
  return missingAudioUrls.has(url);
}

export function markAudioUrlMissing(url: string): void {
  missingAudioUrls.add(url);
}

export function hasPlayedWelcomeVoiceThisSession(): boolean {
  return welcomeVoicePlayedThisSession;
}

export function markWelcomeVoicePlayedThisSession(): void {
  welcomeVoicePlayedThisSession = true;
}

export function resetBittyVoiceSessionState(): void {
  stopBittyVoice();
  welcomeVoicePlayedThisSession = false;
  missingAudioUrls.clear();
  sfxOverrideStatus.clear();
  sfxAudioCache.forEach((audio) => {
    try {
      audio.pause();
      audio.src = '';
    } catch {
      // Ignore cleanup errors
    }
  });
  sfxAudioCache.clear();
}

/**
 * Immediately stops and resets any currently playing spoken Bitty voice line.
 */
export function stopBittyVoice(): void {
  playbackSeq += 1;
  const current = activeVoiceAudio;
  activeVoiceAudio = null;
  if (!current) return;
  try {
    current.onended = null;
    current.onerror = null;
    current.pause();
    current.currentTime = 0;
    current.removeAttribute('src');
    current.load();
  } catch {
    // Ignore audio teardown errors in restricted environments
  }
}

function isAutoplayBlockedError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const name = (err as { name?: string }).name ?? '';
  return name === 'NotAllowedError' || name === 'AbortError';
}

function attemptPlayCandidate(
  urls: string[],
  index: number,
  seq: number,
  volumeGain: number
): void {
  if (seq !== playbackSeq || index >= urls.length) return;
  const url = urls[index];
  if (missingAudioUrls.has(url)) {
    attemptPlayCandidate(urls, index + 1, seq, volumeGain);
    return;
  }

  try {
    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = volumeGain;

    let handledFailure = false;
    const handleMissing = () => {
      if (handledFailure) return;
      handledFailure = true;
      missingAudioUrls.add(url);
      if (activeVoiceAudio === audio) {
        activeVoiceAudio = null;
      }
      audio.onended = null;
      audio.onerror = null;
      if (seq === playbackSeq) {
        attemptPlayCandidate(urls, index + 1, seq, volumeGain);
      }
    };

    audio.onerror = handleMissing;
    audio.onended = () => {
      if (activeVoiceAudio === audio) {
        activeVoiceAudio = null;
      }
    };

    audio.src = url;
    activeVoiceAudio = audio;

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err: unknown) => {
        if (seq !== playbackSeq) return;
        if (isAutoplayBlockedError(err)) {
          // Keep URL uncached on autoplay block so a later gesture can play it
          if (activeVoiceAudio === audio) {
            activeVoiceAudio = null;
          }
          return;
        }
        handleMissing();
      });
    }
  } catch {
    missingAudioUrls.add(url);
    attemptPlayCandidate(urls, index + 1, seq, volumeGain);
  }
}

/**
 * Plays a single-channel spoken Bitty voice line lazily with automatic silent
 * fallback from `${personality}/${clipId}.mp3` to `default/${clipId}.mp3`.
 * Never overlaps clips and memoizes missing URLs to prevent repeat network spam.
 */
export function playBittyVoice(
  clipId: BittyVoiceClipId,
  options: BittyVoicePlayOptions
): boolean {
  stopBittyVoice();
  if (!options.enabled) return false;
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return false;

  const volPercent = clampVolumePercent(options.volumePercent);
  if (volPercent <= 0) return false;

  const personality = options.personality ?? 'normal';
  const [primaryUrl, fallbackUrl] = resolveBittyVoiceUrls(
    clipId,
    options.locale,
    personality,
    options.baseUrl
  );

  const candidates = [primaryUrl, fallbackUrl].filter((u) => !missingAudioUrls.has(u));
  if (candidates.length === 0) return false;

  const seq = playbackSeq;
  attemptPlayCandidate(candidates, 0, seq, volPercent / 100);
  return true;
}

/**
 * Plays `welcome_back` at most once per session for returning learners.
 */
export function playWelcomeBackVoiceOnce(options: BittyVoicePlayOptions): boolean {
  if (!options.enabled || welcomeVoicePlayedThisSession) return false;
  welcomeVoicePlayedThisSession = true;
  return playBittyVoice('welcome_back', options);
}

// --- Cute Duolingo-Style Web Audio SFX Engine (0 KB, optional .mp3 override) ---

export function setBittySfxVolume(volumePercent: number): void {
  synthVolumeScale = clampVolumePercent(volumePercent) / 100;
  if (synthCtx && synthMasterGain) {
    try {
      synthMasterGain.gain.setTargetAtTime(synthVolumeScale, synthCtx.currentTime, 0.01);
    } catch {
      synthMasterGain.gain.value = synthVolumeScale;
    }
  }
}

function getSynthNodes(): { ctx: AudioContext; master: GainNode } | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  if (!synthCtx) {
    synthCtx = new Ctor();
    synthMasterGain = synthCtx.createGain();
    synthMasterGain.gain.setValueAtTime(synthVolumeScale, synthCtx.currentTime);
    synthMasterGain.connect(synthCtx.destination);
  }
  if (!synthMasterGain) {
    synthMasterGain = synthCtx.createGain();
    synthMasterGain.gain.setValueAtTime(synthVolumeScale, synthCtx.currentTime);
    synthMasterGain.connect(synthCtx.destination);
  }
  if (synthCtx.state === 'suspended') {
    void synthCtx.resume().catch(() => {});
  }
  return { ctx: synthCtx, master: synthMasterGain };
}

function scheduleSynthNote(
  startFreq: number,
  durationSec: number,
  type: OscillatorType,
  peakGain: number,
  delaySec = 0,
  endFreq?: number
): void {
  if (synthVolumeScale <= 0) return;
  try {
    const nodes = getSynthNodes();
    if (!nodes) return;
    const { ctx, master } = nodes;
    const startAt = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startAt);
    if (typeof endFreq === 'number' && endFreq > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, startAt + durationSec);
    }

    const attack = Math.min(0.014, durationSec * 0.25);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(peakGain, startAt + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

    osc.connect(gain);
    gain.connect(master);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Ignore already-disconnected nodes
      }
    };
    osc.start(startAt);
    osc.stop(startAt + durationSec + 0.02);
  } catch {
    // Graceful no-op when Web Audio is unavailable
  }
}

function playSynthesizedCuteSfx(kind: CuteSfxKind): void {
  switch (kind) {
    case 'correct':
      // Cheerful bright ascending 2-note chime + tiny playful chirp
      scheduleSynthNote(659.25, 0.11, 'triangle', 0.072, 0);
      scheduleSynthNote(880.0, 0.16, 'sine', 0.075, 0.072);
      scheduleSynthNote(1108.73, 0.085, 'sine', 0.042, 0.135, 1318.51);
      return;

    case 'wrong':
      // Gentle, soft descending "boop-aww" tone (warm sine, never harsh buzzer)
      scheduleSynthNote(311.13, 0.13, 'sine', 0.064, 0, 246.94);
      scheduleSynthNote(220.0, 0.18, 'triangle', 0.048, 0.095, 174.61);
      return;

    case 'streak':
      // Sparkly 3-note upbeat arpeggio + top twinkle
      scheduleSynthNote(523.25, 0.095, 'triangle', 0.068, 0);
      scheduleSynthNote(659.25, 0.095, 'triangle', 0.07, 0.062);
      scheduleSynthNote(783.99, 0.11, 'triangle', 0.074, 0.124);
      scheduleSynthNote(1046.5, 0.22, 'sine', 0.072, 0.186, 1174.66);
      return;

    case 'complete':
      // Celebratory mini fanfare resolving into a warm C-major chord
      scheduleSynthNote(523.25, 0.13, 'triangle', 0.068, 0);
      scheduleSynthNote(659.25, 0.13, 'triangle', 0.068, 0.078);
      scheduleSynthNote(783.99, 0.15, 'triangle', 0.072, 0.156);
      scheduleSynthNote(1046.5, 0.34, 'sine', 0.078, 0.234);
      scheduleSynthNote(659.25, 0.32, 'sine', 0.04, 0.234);
      scheduleSynthNote(783.99, 0.32, 'sine', 0.04, 0.234);
      return;

    case 'bitty_tap':
      // Adorable tiny robot chirp when tapping Bitty or switching expressions
      scheduleSynthNote(783.99, 0.058, 'sine', 0.056, 0, 1046.5);
      scheduleSynthNote(1174.66, 0.072, 'triangle', 0.044, 0.046, 1396.91);
      return;
  }
}

function probeSfxMp3Override(kind: CuteSfxKind, url: string): void {
  if (typeof Audio === 'undefined' || missingAudioUrls.has(url) || sfxOverrideStatus.has(kind)) {
    return;
  }
  try {
    const probe = new Audio();
    probe.preload = 'metadata';
    probe.oncanplaythrough = () => {
      sfxOverrideStatus.set(kind, 'ready');
      probe.oncanplaythrough = null;
      probe.onerror = null;
    };
    probe.onerror = () => {
      missingAudioUrls.add(url);
      sfxOverrideStatus.set(kind, 'missing');
      probe.oncanplaythrough = null;
      probe.onerror = null;
    };
    probe.src = url;
  } catch {
    missingAudioUrls.add(url);
    sfxOverrideStatus.set(kind, 'missing');
  }
}

/**
 * Plays a cute Duolingo-style interaction sound.
 * Uses instant 0 KB Web Audio synthesis by default, and transparently plays
 * `public/audio/bitty/sfx/<kind>.mp3` if an optional override file is present.
 */
export function playCuteSfx(kind: CuteSfxKind, options: CuteSfxPlayOptions): void {
  if (!options.enabled) return;
  if (typeof options.volumePercent === 'number') {
    setBittySfxVolume(options.volumePercent);
  }
  if (synthVolumeScale <= 0) return;

  const overrideUrl = resolveCuteSfxOverrideUrl(kind, options.baseUrl);
  const status = sfxOverrideStatus.get(kind);

  if (status === 'ready' && typeof Audio !== 'undefined') {
    try {
      let audio = sfxAudioCache.get(kind);
      if (!audio) {
        if (sfxAudioCache.size >= MAX_CACHED_SFX_ELEMENTS) {
          const oldestKey = sfxAudioCache.keys().next().value;
          if (oldestKey !== undefined) {
            const oldest = sfxAudioCache.get(oldestKey);
            oldest?.pause();
            sfxAudioCache.delete(oldestKey);
          }
        }
        audio = new Audio(overrideUrl);
        audio.preload = 'auto';
        sfxAudioCache.set(kind, audio);
      }
      audio.volume = synthVolumeScale;
      audio.currentTime = 0;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          playSynthesizedCuteSfx(kind);
        });
      }
      return;
    } catch {
      playSynthesizedCuteSfx(kind);
      return;
    }
  }

  // Instant 0ms synthesized playback; check optional .mp3 override lazily once
  playSynthesizedCuteSfx(kind);
  if (status === undefined && !missingAudioUrls.has(overrideUrl)) {
    probeSfxMp3Override(kind, overrideUrl);
  }
}
