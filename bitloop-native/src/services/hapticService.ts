export type HapticPatternKind =
  | 'tap'
  | 'selection'
  | 'tabSwitch'
  | 'sliderTick'
  | 'toggleOn'
  | 'toggleOff'
  | 'folderOpen'
  | 'folderClose'
  | 'themeSwitch'
  | 'blockPick'
  | 'blockRemove'
  | 'bittyBoop'
  | 'correct'
  | 'combo'
  | 'wrong'
  | 'levelComplete'
  | 'reward';

export interface NativeHapticsModule {
  impactAsync: (style: string) => Promise<void>;
  notificationAsync: (type: string) => Promise<void>;
  selectionAsync: () => Promise<void>;
  performAndroidHapticsAsync?: (type: string) => Promise<void>;
  ImpactFeedbackStyle: {
    Light: string;
    Medium: string;
    Heavy: string;
    Soft?: string;
    Rigid?: string;
  };
  NotificationFeedbackType: {
    Success: string;
    Warning: string;
    Error: string;
  };
  AndroidHaptics?: {
    Confirm?: string;
    Reject?: string;
    Toggle_On?: string;
    Toggle_Off?: string;
    Clock_Tick?: string;
    Segment_Frequent_Tick?: string;
    Context_Click?: string;
    Keyboard_Tap?: string;
  };
}

export interface HapticRuntimeOverride {
  platformOs?: 'android' | 'ios' | 'web';
  androidApiLevel?: number;
  hapticsModule?: NativeHapticsModule | null;
  delayMs?: (ms: number) => Promise<void>;
  nowMs?: () => number;
}

const SLIDER_TICK_MIN_INTERVAL_MS = 24;

let globalHapticsEnabled = true;
let lastSliderTickMs = 0;

export function syncGlobalHapticsEnabled(enabled: boolean): void {
  globalHapticsEnabled = Boolean(enabled);
}

export function isHapticsEnabled(): boolean {
  return globalHapticsEnabled;
}

export function resetHapticServiceForTests(): void {
  globalHapticsEnabled = true;
  lastSliderTickMs = 0;
}

function defaultDelay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getDetectedPlatform(): { os: 'android' | 'ios' | 'web'; apiLevel: number } {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const RN = require('react-native') as {
      Platform?: { OS?: string; Version?: number | string };
    };
    const rawOs = RN?.Platform?.OS;
    const os: 'android' | 'ios' | 'web' =
      rawOs === 'android' ? 'android' : rawOs === 'ios' ? 'ios' : 'web';
    const rawVer = RN?.Platform?.Version;
    const apiLevel =
      os === 'android'
        ? typeof rawVer === 'number'
          ? rawVer
          : Number.parseInt(String(rawVer ?? '0'), 10) || 0
        : 0;
    return { os, apiLevel };
  } catch {
    return { os: 'web', apiLevel: 0 };
  }
}

function getExpoHapticsModule(): NativeHapticsModule | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('expo-haptics') as NativeHapticsModule;
    if (mod && typeof mod.impactAsync === 'function') {
      return mod;
    }
  } catch {
    // Outside React Native runtime (e.g., Node.js unit tests)
  }
  return null;
}

async function tryAndroidPrimitive(
  hapticsMod: NativeHapticsModule,
  primitive: string | undefined,
  canUseAndroidHaptics: boolean,
  fallback: () => Promise<void>
): Promise<void> {
  if (
    canUseAndroidHaptics &&
    primitive &&
    typeof hapticsMod.performAndroidHapticsAsync === 'function'
  ) {
    try {
      await hapticsMod.performAndroidHapticsAsync(primitive);
      return;
    } catch {
      // Gracefully fall back on devices whose vibrator driver rejects the primitive
    }
  }
  await fallback();
}

async function safeImpact(
  hapticsMod: NativeHapticsModule,
  preferred: string | undefined,
  fallbackStyle: string
): Promise<void> {
  try {
    await hapticsMod.impactAsync(preferred ?? fallbackStyle);
  } catch {
    try {
      await hapticsMod.impactAsync(fallbackStyle);
    } catch {
      // Ignore hardware errors
    }
  }
}

/**
 * Fires a hardware-aware, non-annoying tactile haptic signature:
 * - Modern Android (API 30+ / API 34+) gets crisp native `AndroidHaptics` linear-motor waveforms.
 * - Android 7.0-10 (API 24-29) and iOS fall back cleanly to `impactAsync`, `notificationAsync`,
 *   and `selectionAsync` with zero crashes.
 * - Strictly respects `Getaran Haptik` (`isHapticsEnabled()` / explicit `enabledOverride`).
 */
export async function triggerHaptic(
  kind: HapticPatternKind,
  enabledOverride?: boolean,
  runtime?: HapticRuntimeOverride
): Promise<boolean> {
  const allowed = enabledOverride !== undefined ? Boolean(enabledOverride) : isHapticsEnabled();
  if (!allowed) return false;

  const nowFn = runtime?.nowMs ?? Date.now;
  if (kind === 'sliderTick') {
    const now = nowFn();
    if (now - lastSliderTickMs < SLIDER_TICK_MIN_INTERVAL_MS) {
      return false;
    }
    lastSliderTickMs = now;
  }

  const hapticsMod =
    runtime?.hapticsModule !== undefined ? runtime.hapticsModule : getExpoHapticsModule();
  if (!hapticsMod) return false;

  const detected = getDetectedPlatform();
  const os = runtime?.platformOs ?? detected.os;
  const apiLevel = runtime?.androidApiLevel ?? detected.apiLevel;
  const delay = runtime?.delayMs ?? defaultDelay;

  const isAndroid30 = os === 'android' && apiLevel >= 30;
  const isAndroid34 = os === 'android' && apiLevel >= 34;

  const AH = hapticsMod.AndroidHaptics;
  const IF = hapticsMod.ImpactFeedbackStyle;
  const NF = hapticsMod.NotificationFeedbackType;

  const playConfirm = () =>
    tryAndroidPrimitive(hapticsMod, AH?.Confirm, isAndroid30, () =>
      hapticsMod.notificationAsync(NF.Success)
    );

  const playReject = () =>
    tryAndroidPrimitive(hapticsMod, AH?.Reject, isAndroid30, () =>
      hapticsMod.notificationAsync(NF.Error)
    );

  try {
    switch (kind) {
      case 'tap':
      case 'selection':
        await tryAndroidPrimitive(hapticsMod, AH?.Keyboard_Tap, isAndroid30, () =>
          safeImpact(hapticsMod, IF.Light, IF.Light)
        );
        return true;

      case 'tabSwitch':
        await tryAndroidPrimitive(hapticsMod, AH?.Clock_Tick, isAndroid30, () =>
          hapticsMod.selectionAsync()
        );
        return true;

      case 'sliderTick': {
        const primitive = isAndroid34
          ? AH?.Segment_Frequent_Tick ?? AH?.Clock_Tick
          : AH?.Clock_Tick;
        await tryAndroidPrimitive(hapticsMod, primitive, isAndroid30, () =>
          hapticsMod.selectionAsync()
        );
        return true;
      }

      case 'toggleOn': {
        const primitive = isAndroid34 ? AH?.Toggle_On : AH?.Context_Click;
        await tryAndroidPrimitive(hapticsMod, primitive, isAndroid30, () =>
          safeImpact(hapticsMod, IF.Light, IF.Light)
        );
        return true;
      }

      case 'toggleOff': {
        const primitive = isAndroid34 ? AH?.Toggle_Off : AH?.Clock_Tick;
        await tryAndroidPrimitive(hapticsMod, primitive, isAndroid30, () =>
          safeImpact(hapticsMod, IF.Soft, IF.Light)
        );
        return true;
      }

      case 'folderOpen':
        await tryAndroidPrimitive(hapticsMod, AH?.Context_Click, isAndroid30, () =>
          safeImpact(hapticsMod, IF.Light, IF.Light)
        );
        return true;

      case 'folderClose':
        await safeImpact(hapticsMod, IF.Soft, IF.Light);
        return true;

      case 'themeSwitch':
        await tryAndroidPrimitive(hapticsMod, AH?.Clock_Tick, isAndroid30, () =>
          hapticsMod.selectionAsync()
        );
        await delay(45);
        if (enabledOverride === undefined && !isHapticsEnabled()) return true;
        await safeImpact(hapticsMod, IF.Soft, IF.Light);
        return true;

      case 'blockPick':
        await safeImpact(hapticsMod, IF.Rigid, IF.Light);
        return true;

      case 'blockRemove':
        await safeImpact(hapticsMod, IF.Soft, IF.Light);
        return true;

      case 'bittyBoop':
        await safeImpact(hapticsMod, IF.Light, IF.Light);
        await delay(55);
        if (enabledOverride === undefined && !isHapticsEnabled()) return true;
        await safeImpact(hapticsMod, IF.Soft, IF.Light);
        return true;

      case 'correct':
        await playConfirm();
        return true;

      case 'combo':
        await safeImpact(hapticsMod, IF.Light, IF.Light);
        await delay(65);
        if (enabledOverride === undefined && !isHapticsEnabled()) return true;
        await playConfirm();
        return true;

      case 'wrong':
        await playReject();
        return true;

      case 'levelComplete':
      case 'reward':
        await safeImpact(hapticsMod, IF.Light, IF.Light);
        await delay(70);
        if (enabledOverride === undefined && !isHapticsEnabled()) return true;
        await safeImpact(hapticsMod, IF.Medium, IF.Medium);
        await delay(95);
        if (enabledOverride === undefined && !isHapticsEnabled()) return true;
        await playConfirm();
        return true;
    }
  } catch {
    return false;
  }
}

export const haptics = {
  tap: (enabled?: boolean) => void triggerHaptic('tap', enabled),
  tabSwitch: (enabled?: boolean) => void triggerHaptic('tabSwitch', enabled),
  sliderTick: (enabled?: boolean) => void triggerHaptic('sliderTick', enabled),
  toggleOn: (enabled?: boolean) => void triggerHaptic('toggleOn', enabled),
  toggleOff: (enabled?: boolean) => void triggerHaptic('toggleOff', enabled),
  folderOpen: (enabled?: boolean) => void triggerHaptic('folderOpen', enabled),
  folderClose: (enabled?: boolean) => void triggerHaptic('folderClose', enabled),
  themeSwitch: (enabled?: boolean) => void triggerHaptic('themeSwitch', enabled),
  blockPick: (enabled?: boolean) => void triggerHaptic('blockPick', enabled),
  blockRemove: (enabled?: boolean) => void triggerHaptic('blockRemove', enabled),
  bittyBoop: (enabled?: boolean) => void triggerHaptic('bittyBoop', enabled),
  correct: (enabled?: boolean) => void triggerHaptic('correct', enabled),
  combo: (enabled?: boolean) => void triggerHaptic('combo', enabled),
  wrong: (enabled?: boolean) => void triggerHaptic('wrong', enabled),
  levelComplete: (enabled?: boolean) => void triggerHaptic('levelComplete', enabled),
  reward: (enabled?: boolean) => void triggerHaptic('reward', enabled),
} as const;
