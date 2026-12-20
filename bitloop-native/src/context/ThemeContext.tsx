import React, { createContext, startTransition, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { UiFontId } from '../models/types';

type CaptureRefFn = (
  viewRef: React.RefObject<React.ComponentRef<typeof View> | null>,
  options?: {
    format?: 'jpg' | 'png';
    quality?: number;
    width?: number;
    height?: number;
    result?: 'tmpfile' | 'base64' | 'data-uri';
  }
) => Promise<string>;

function getNativeCaptureRef(): CaptureRefFn | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('react-native-view-shot') as { captureRef?: CaptureRefFn };
    return typeof mod?.captureRef === 'function' ? mod.captureRef : null;
  } catch {
    return null;
  }
}

import {
  ALL_THEME_PRESETS,
  DARK_PRESETS,
  DEFAULT_THEME_PRESET_ID,
  getThemePresetById,
  LIGHT_PRESETS,
  ThemePreset,
} from '../theme/presets';
import { BitloopFontTokens, resolveFontTokens } from '../theme/typography';
import {
  isNativeCircularRevealAvailable,
  ThemeRevealOverlay,
  ThemeRevealSnapshotSpec,
} from '../components/ThemeRevealOverlay';

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

interface ThemeContextValue {
  theme: ThemePreset;
  presetId: string;
  setThemePresetId: (id: string, origin?: ThemeTransitionOrigin) => void;
  fonts: BitloopFontTokens;
  fontsLoaded: boolean;
  uiFont: UiFontId;
  darkPresets: ThemePreset[];
  lightPresets: ThemePreset[];
  allPresets: ThemePreset[];
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: getThemePresetById(DEFAULT_THEME_PRESET_ID),
  presetId: DEFAULT_THEME_PRESET_ID,
  setThemePresetId: () => {},
  fonts: resolveFontTokens('plus-jakarta', false),
  fontsLoaded: false,
  uiFont: 'plus-jakarta',
  darkPresets: DARK_PRESETS,
  lightPresets: LIGHT_PRESETS,
  allPresets: ALL_THEME_PRESETS,
});

function getHalfResCaptureOpts() {
  const screen = Dimensions.get('screen');
  return {
    format: 'jpg' as const,
    quality: 0.6,
    width: Math.max(180, Math.round(screen.width * 0.5)),
    height: Math.max(320, Math.round(screen.height * 0.5)),
    result: 'tmpfile' as const,
  };
}

export const ThemeProvider: React.FC<{
  presetId: string;
  uiFont?: UiFontId;
  fontsLoaded?: boolean;
  animationsEnabled?: boolean;
  onChangePreset: (id: string) => void;
  children: React.ReactNode;
}> = ({
  presetId,
  uiFont = 'plus-jakarta',
  fontsLoaded = false,
  animationsEnabled = true,
  onChangePreset,
  children,
}) => {
  const rootCaptureRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const [revealSpec, setRevealSpec] = useState<ThemeRevealSnapshotSpec | null>(null);
  const waveSeqRef = useRef(0);
  const onChangePresetRef = useRef(onChangePreset);
  onChangePresetRef.current = onChangePreset;

  // Lightweight Expo Go fallback opacity pulse (zero solid colored disc!)
  const fallbackOpacity = useSharedValue(1);
  const fallbackFadeStyle = useAnimatedStyle(() => ({
    opacity: fallbackOpacity.value,
  }));

  const runSubtleFallbackSwitch = useCallback(
    (nextId: string) => {
      if (animationsEnabled) {
        fallbackOpacity.value = 0.92;
        startTransition(() => {
          onChangePresetRef.current(nextId);
        });
        fallbackOpacity.value = withTiming(1, {
          duration: 160,
          easing: Easing.out(Easing.quad),
        });
      } else {
        onChangePresetRef.current(nextId);
      }
    },
    [animationsEnabled, fallbackOpacity]
  );

  const handleSetThemePresetId = useCallback(
    (nextId: string, origin?: ThemeTransitionOrigin) => {
      if (nextId === presetId) return;

      if (
        !animationsEnabled ||
        !origin ||
        !Number.isFinite(origin.x) ||
        !Number.isFinite(origin.y) ||
        !rootCaptureRef.current ||
        !isNativeCircularRevealAvailable()
      ) {
        runSubtleFallbackSwitch(nextId);
        return;
      }

      const captureFn = getNativeCaptureRef();
      if (!captureFn) {
        runSubtleFallbackSwitch(nextId);
        return;
      }

      const nextWaveId = waveSeqRef.current + 1;
      waveSeqRef.current = nextWaveId;

      // Half-resolution (<15ms, 4x less GPU memory) JPG snapshot of OLD theme screen
      void captureFn(rootCaptureRef, getHalfResCaptureOpts())
        .then((oldUri) => {
          if (waveSeqRef.current !== nextWaveId) return;
          if (!oldUri) {
            runSubtleFallbackSwitch(nextId);
            return;
          }
          setRevealSpec({
            id: nextWaveId,
            presetId: nextId,
            oldUri,
            newUri: null,
            x: origin.x,
            y: origin.y,
          });
        })
        .catch(() => {
          if (waveSeqRef.current === nextWaveId) {
            runSubtleFallbackSwitch(nextId);
          }
        });
    },
    [presetId, animationsEnabled, runSubtleFallbackSwitch]
  );

  // Stage 2: Once oldUri covers the screen, switch theme cleanly underneath inside startTransition,
  // wait 2 frames, capture lightweight half-res newUri (<15ms), then let MaskedView sweep at 60fps!
  const handleOldCoverPainted = useCallback((waveId: number, targetPresetId: string) => {
    if (waveSeqRef.current !== waveId) return;
    startTransition(() => {
      onChangePresetRef.current(targetPresetId);
    });

    const captureFn = getNativeCaptureRef();
    if (!captureFn || !rootCaptureRef.current) {
      setRevealSpec(null);
      return;
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (waveSeqRef.current !== waveId || !rootCaptureRef.current) return;
        void captureFn(rootCaptureRef, getHalfResCaptureOpts())
          .then((newUri) => {
            if (waveSeqRef.current !== waveId) return;
            if (!newUri) {
              setRevealSpec(null);
              return;
            }
            setRevealSpec((curr) =>
              curr && curr.id === waveId ? { ...curr, newUri } : curr
            );
          })
          .catch(() => {
            if (waveSeqRef.current === waveId) setRevealSpec(null);
          });
      });
    });
  }, []);

  const handleRevealFinished = useCallback((waveId: number) => {
    setRevealSpec((curr) => (curr && curr.id === waveId ? null : curr));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: getThemePresetById(presetId),
      presetId,
      setThemePresetId: handleSetThemePresetId,
      fonts: resolveFontTokens(uiFont, fontsLoaded),
      fontsLoaded,
      uiFont,
      darkPresets: DARK_PRESETS,
      lightPresets: LIGHT_PRESETS,
      allPresets: ALL_THEME_PRESETS,
    }),
    [presetId, uiFont, fontsLoaded, handleSetThemePresetId]
  );

  return (
    <ThemeContext.Provider value={value}>
      <View style={styles.container}>
        <Animated.View
          ref={rootCaptureRef}
          collapsable={false}
          style={[styles.container, fallbackFadeStyle]}
        >
          {children}
        </Animated.View>
        <ThemeRevealOverlay
          spec={revealSpec}
          onOldCoverPainted={handleOldCoverPainted}
          onFinished={handleRevealFinished}
        />
      </View>
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
