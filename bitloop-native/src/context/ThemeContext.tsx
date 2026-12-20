import React, { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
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
import { ThemeRevealOverlay, ThemeRevealWaveSpec } from '../components/ThemeRevealOverlay';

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
  const [revealWave, setRevealWave] = useState<ThemeRevealWaveSpec | null>(null);
  const waveSeqRef = useRef(0);
  const onChangePresetRef = useRef(onChangePreset);
  onChangePresetRef.current = onChangePreset;

  const handleSetThemePresetId = useCallback(
    (nextId: string, origin?: ThemeTransitionOrigin) => {
      if (nextId === presetId) return;

      if (!animationsEnabled || !origin || !Number.isFinite(origin.x) || !Number.isFinite(origin.y)) {
        onChangePresetRef.current(nextId);
        return;
      }

      const incoming = getThemePresetById(nextId);
      const nextWaveId = waveSeqRef.current + 1;
      waveSeqRef.current = nextWaveId;

      setRevealWave({
        id: nextWaveId,
        presetId: nextId,
        x: origin.x,
        y: origin.y,
        bgColor: incoming.bg,
      });
    },
    [presetId, animationsEnabled]
  );

  const handleWaveCovered = useCallback((waveId: number, targetPresetId: string) => {
    if (waveSeqRef.current === waveId) {
      onChangePresetRef.current(targetPresetId);
    }
  }, []);

  const handleWaveFinished = useCallback((waveId: number) => {
    setRevealWave((curr) => (curr && curr.id === waveId ? null : curr));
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
        {children}
        <ThemeRevealOverlay
          wave={revealWave}
          onCovered={handleWaveCovered}
          onFinished={handleWaveFinished}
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
