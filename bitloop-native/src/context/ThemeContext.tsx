import React, { createContext, startTransition, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { UiFontId } from '../models/types';
import {
  ALL_THEME_PRESETS,
  DARK_PRESETS,
  DEFAULT_THEME_PRESET_ID,
  getThemePresetById,
  LIGHT_PRESETS,
  ThemePreset,
} from '../theme/presets';
import { BitloopFontTokens, resolveFontTokens } from '../theme/typography';
import { playNativeSfxAuto } from '../services/audioService';
import { haptics } from '../services/hapticService';
import { ThemeRevealOverlay, ThemeRippleSpec } from '../components/ThemeRevealOverlay';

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
  const [rippleSpec, setRippleSpec] = useState<ThemeRippleSpec | null>(null);
  const waveSeqRef = useRef(0);
  const onChangePresetRef = useRef(onChangePreset);
  onChangePresetRef.current = onChangePreset;

  // Crisp 160ms subtle surface crossfade (`0.88 -> 1`, never blank, 0% blur)
  const surfaceOpacity = useSharedValue(1);
  const surfaceFadeStyle = useAnimatedStyle(() => ({
    opacity: surfaceOpacity.value,
  }));

  const handleSetThemePresetId = useCallback(
    (nextId: string, origin?: ThemeTransitionOrigin) => {
      if (nextId === presetId) return;

      const nextPreset = getThemePresetById(nextId);
      playNativeSfxAuto('themeSwitch');
      haptics.themeSwitch();

      // Apply the new theme immediately inside startTransition so visible UI stays crisp in 1 frame
      startTransition(() => {
        onChangePresetRef.current(nextId);
      });

      if (!animationsEnabled) {
        return;
      }

      // Subtle 160ms surface settle (`0.88 -> 1`)
      cancelAnimation(surfaceOpacity);
      surfaceOpacity.value = 0.88;
      surfaceOpacity.value = withTiming(1, {
        duration: 160,
        easing: Easing.out(Easing.cubic),
      });

      // Expanding translucent radial ripple from exact tap coordinates `(pageX, pageY)`
      if (origin && Number.isFinite(origin.x) && Number.isFinite(origin.y)) {
        const nextWaveId = waveSeqRef.current + 1;
        waveSeqRef.current = nextWaveId;
        setRippleSpec({
          id: nextWaveId,
          x: origin.x,
          y: origin.y,
          accentColor: nextPreset.accent,
        });
      }
    },
    [presetId, animationsEnabled, surfaceOpacity]
  );

  const handleRippleFinished = useCallback((waveId: number) => {
    setRippleSpec((curr) => (curr && curr.id === waveId ? null : curr));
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
        <Animated.View style={[styles.container, surfaceFadeStyle]}>
          {children}
        </Animated.View>
        <ThemeRevealOverlay spec={rippleSpec} onFinished={handleRippleFinished} />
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
