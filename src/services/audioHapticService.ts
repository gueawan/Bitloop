import { playCuteSfx, setBittySfxVolume } from './bittyVoice';

let audioCtx: AudioContext | null = null;
let masterGainNode: GainNode | null = null;
let masterVolumeScale = 0.7;
let lastSliderHapticAt = 0;

export const DEFAULT_SFX_VOLUME = 70;
const SLIDER_HAPTIC_THROTTLE_MS = 55;

export function clampSfxVolume(volumePercent: number): number {
  if (!Number.isFinite(volumePercent)) return DEFAULT_SFX_VOLUME;
  return Math.max(0, Math.min(100, Math.round(volumePercent)));
}

function getAudioNodes(): { ctx: AudioContext; master: GainNode } | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    audioCtx = new Ctor();
    masterGainNode = audioCtx.createGain();
    masterGainNode.gain.setValueAtTime(masterVolumeScale, audioCtx.currentTime);
    masterGainNode.connect(audioCtx.destination);
  }
  if (!masterGainNode) {
    masterGainNode = audioCtx.createGain();
    masterGainNode.gain.setValueAtTime(masterVolumeScale, audioCtx.currentTime);
    masterGainNode.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return { ctx: audioCtx, master: masterGainNode };
}

/**
 * Sets the master SFX volume (0..100). 0 completely mutes audio, 70 = 0.7 gain scaling.
 */
export function setSfxMasterVolume(volumePercent: number): void {
  const clamped = clampSfxVolume(volumePercent);
  masterVolumeScale = clamped / 100;
  setBittySfxVolume(clamped);
  if (audioCtx && masterGainNode) {
    try {
      masterGainNode.gain.setTargetAtTime(masterVolumeScale, audioCtx.currentTime, 0.01);
    } catch {
      masterGainNode.gain.value = masterVolumeScale;
    }
  }
}

export function getSfxMasterVolume(): number {
  return Math.round(masterVolumeScale * 100);
}

function playTone(
  frequency: number,
  durationSec: number,
  type: OscillatorType,
  gainPeak: number,
  delaySec = 0,
  endFrequency?: number
): void {
  if (masterVolumeScale <= 0) return;
  try {
    const nodes = getAudioNodes();
    if (!nodes) return;
    const { ctx, master } = nodes;
    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);
    if (typeof endFrequency === 'number' && endFrequency > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFrequency, now + durationSec);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
    osc.connect(gain);
    gain.connect(master);
    osc.start(now);
    osc.stop(now + durationSec + 0.025);
  } catch {
    // Graceful no-op when audio is unavailable
  }
}

function vibrateSafe(pattern: number | number[]): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore unsupported vibrate
    }
  }
}

/** Light crisp tap (8ms): code chips, symbol helpers, nav tabs, toggles, avatar options, Bitty tap */
export function hapticTapLight(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe(8);
}

/** Medium tactile pop (16ms): 3D folder popups, path nodes, bottom sheets, onboarding/tour steps */
export function hapticPopMedium(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe(16);
}

/** Subtle throttled tick (6ms, max once per 55ms): SFX volume slider scrubbing */
export function hapticSliderTick(enabled: boolean, nowMs: number = Date.now()): boolean {
  if (!enabled) return false;
  if (nowMs - lastSliderHapticAt < SLIDER_HAPTIC_THROTTLE_MS) {
    return false;
  }
  lastSliderHapticAt = nowMs;
  vibrateSafe(6);
  return true;
}

/** Crisp double-pulse: correct answer or successful token redeem */
export function hapticSuccess(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([14, 35, 22]);
}

/** Heavier double-thud: wrong answer, invalid redeem code, or 0 hearts/clues */
export function hapticError(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([35, 45, 50]);
}

/** Rhythmic triple-pulse: combo streak milestone, bonus chest (+30 Poin), earned stars */
export function hapticCombo(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([12, 30, 14, 30, 26]);
}

/** Fanfare pulse: Lesson Complete, Unit Checkpoint, Final Boss victory, League promotion */
export function hapticCelebration(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([18, 40, 22, 40, 38]);
}

/** Firm alert pulse: opening destructive Wipe App Data confirmation dialog */
export function hapticWarning(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([40, 60, 40]);
}

/** Playful double-poke when tapping Bitty */
export function hapticBittyPoke(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([10, 28, 12]);
}

/** Bouncy rapid-tap Easter egg pattern when poking Bitty 3+ times quickly */
export function hapticBittyRapidTap(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([8, 22, 8, 22, 18]);
}

/** Crisp ascending fill sensation when a multi-part circular progress ring advances */
export function hapticRingFill(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([10, 25, 20]);
}

/** Tactile paper-lift pulse when opening a 3D folder popup */
export function hapticFolderOpen(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([12, 20, 16]);
}

/** Soft tuck-back pulse when closing a 3D folder popup */
export function hapticFolderClose(enabled: boolean): void {
  if (!enabled) return;
  vibrateSafe([14, 18, 8]);
}

/** Soft preview click played when releasing the SFX volume slider */
export function triggerVolumePreviewClick(volumePercent: number, soundEnabled: boolean): void {
  setSfxMasterVolume(volumePercent);
  if (!soundEnabled || volumePercent <= 0) return;
  playTone(620, 0.065, 'sine', 0.055, 0, 740);
}

/** Light tactile chip tap / UI button click */
export function triggerTapFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticTapLight(hapticsEnabled);
  if (soundEnabled) {
    playTone(540, 0.055, 'sine', 0.045, 0, 620);
  }
}

/** Medium pop for path nodes and bottom sheets */
export function triggerFolderPopFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticPopMedium(hapticsEnabled);
  if (soundEnabled) {
    playTone(480, 0.07, 'triangle', 0.048, 0, 660);
  }
}

/** 2-phase Paper-Sheet Morph 3D folder open feedback */
export function triggerFolderOpenFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticFolderOpen(hapticsEnabled);
  if (soundEnabled) {
    playTone(420, 0.06, 'triangle', 0.042, 0, 560);
    playTone(620, 0.08, 'sine', 0.046, 0.055, 760);
  }
}

/** 2-phase Paper-Sheet Morph 3D folder close feedback */
export function triggerFolderCloseFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticFolderClose(hapticsEnabled);
  if (soundEnabled) {
    playTone(640, 0.06, 'sine', 0.04, 0, 460);
    playTone(430, 0.07, 'triangle', 0.036, 0.045, 360);
  }
}

/** Playful Bitty poke chirp + double-poke haptic */
export function triggerBittyPokeFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticBittyPoke(hapticsEnabled);
  playCuteSfx('bitty_tap', { enabled: soundEnabled });
}

/** Rapid-tap Bitty Easter egg playful trill + triple bounce haptic */
export function triggerBittyEasterEggFeedback(
  soundEnabled: boolean,
  hapticsEnabled: boolean
): void {
  hapticBittyRapidTap(hapticsEnabled);
  if (soundEnabled) {
    playTone(587.33, 0.06, 'triangle', 0.05, 0, 740);
    playTone(783.99, 0.065, 'sine', 0.052, 0.055, 987.77);
    playTone(1046.5, 0.11, 'sine', 0.058, 0.11, 1174.66);
  }
}

/** Multi-part circular progress ring fill feedback */
export function triggerRingFillFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticRingFill(hapticsEnabled);
  if (soundEnabled) {
    playTone(493.88, 0.08, 'sine', 0.05, 0, 659.25);
    playTone(783.99, 0.14, 'triangle', 0.058, 0.065, 987.77);
  }
}

/** Destructive warning confirmation pulse + low alert tone */
export function triggerWarningFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticWarning(hapticsEnabled);
  if (soundEnabled) {
    playTone(260, 0.12, 'triangle', 0.055, 0, 190);
    playTone(220, 0.12, 'sine', 0.045, 0.08, 175);
  }
}

/** Correct answer cheerful chime + playful chirp */
export function triggerCorrectFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticSuccess(hapticsEnabled);
  playCuteSfx('correct', { enabled: soundEnabled });
}

/** Wrong answer gentle descending "boop-aww" tone */
export function triggerIncorrectFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticError(hapticsEnabled);
  playCuteSfx('wrong', { enabled: soundEnabled });
}

/** Combo milestone / Bonus chest sparkly arpeggio */
export function triggerComboMilestoneFeedback(
  soundEnabled: boolean,
  hapticsEnabled: boolean
): void {
  hapticCombo(hapticsEnabled);
  playCuteSfx('streak', { enabled: soundEnabled });
}

/** Star pop-in (ascending pitch per star 1 -> 2 -> 3) */
export function triggerStarPopFeedback(
  starNumber: 1 | 2 | 3,
  soundEnabled: boolean,
  hapticsEnabled: boolean
): void {
  if (starNumber === 3) {
    hapticCombo(hapticsEnabled);
  } else {
    hapticPopMedium(hapticsEnabled);
  }
  if (!soundEnabled) return;
  const pitches: Record<1 | 2 | 3, number> = {
    1: 659.25,
    2: 783.99,
    3: 1046.5,
  };
  const freq = pitches[starNumber];
  playTone(freq, 0.15, 'sine', 0.06, 0, freq * 1.06);
  playTone(freq * 1.5, 0.12, 'triangle', 0.032, 0.03);
}

/** Lesson complete / Unit cleared / League promotion celebratory chord */
export function triggerCompleteFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticCelebration(hapticsEnabled);
  playCuteSfx('complete', { enabled: soundEnabled });
}

/** Point exchange / token redeem celebratory chime */
export function triggerRewardRedeemFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticSuccess(hapticsEnabled);
  if (soundEnabled) {
    playTone(587.33, 0.1, 'sine', 0.06, 0);
    playTone(880.0, 0.14, 'triangle', 0.065, 0.065);
    playTone(1174.66, 0.22, 'sine', 0.065, 0.13);
  }
}

/** Tour / Onboarding step navigation pop */
export function triggerTourStepFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticPopMedium(hapticsEnabled);
  if (soundEnabled) {
    playTone(660, 0.05, 'sine', 0.04, 0, 740);
  }
}

/** Hint reveal gentle pop */
export function triggerHintRevealFeedback(soundEnabled: boolean, hapticsEnabled: boolean): void {
  hapticPopMedium(hapticsEnabled);
  if (soundEnabled) {
    playTone(440, 0.075, 'sine', 0.05, 0, 620);
    playTone(660, 0.1, 'triangle', 0.038, 0.055);
  }
}
