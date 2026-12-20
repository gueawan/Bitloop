import { Platform, TextStyle } from 'react-native';
import { useFonts } from 'expo-font';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
} from '@expo-google-fonts/inter';
import {
  Nunito_400Regular,
  Nunito_500Medium,
  Nunito_600SemiBold,
  Nunito_700Bold,
  Nunito_800ExtraBold,
} from '@expo-google-fonts/nunito';
import {
  IBMPlexMono_400Regular,
  IBMPlexMono_500Medium,
  IBMPlexMono_600SemiBold,
} from '@expo-google-fonts/ibm-plex-mono';
import { UiFontId } from '../models/types';

export type FontWeightKey = 'regular' | 'medium' | 'semiBold' | 'bold' | 'extraBold';

export interface BitloopFontTokens {
  regular: string | undefined;
  medium: string | undefined;
  semiBold: string | undefined;
  bold: string | undefined;
  extraBold: string | undefined;
  mono: string;
  monoMedium: string;
  monoSemiBold: string;
  monoBold: string;
  usesCustomSans: boolean;
  usesCustomMono: boolean;
}

const FALLBACK_MONO = Platform.select({
  ios: 'Menlo',
  android: 'monospace',
  default: 'monospace',
})!;

export function useBitloopFonts(): { fontsLoaded: boolean; fontError: Error | null } {
  const [fontsLoaded, fontError] = useFonts({
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    Nunito_400Regular,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
    Nunito_800ExtraBold,
    IBMPlexMono_400Regular,
    IBMPlexMono_500Medium,
    IBMPlexMono_600SemiBold,
  });
  return { fontsLoaded, fontError };
}

export function resolveFontTokens(
  uiFont: UiFontId | undefined | null,
  fontsLoaded: boolean
): BitloopFontTokens {
  const mono = fontsLoaded ? 'IBMPlexMono_400Regular' : FALLBACK_MONO;
  const monoMedium = fontsLoaded ? 'IBMPlexMono_500Medium' : FALLBACK_MONO;
  const monoSemiBold = fontsLoaded ? 'IBMPlexMono_600SemiBold' : FALLBACK_MONO;
  const monoBold = fontsLoaded ? 'IBMPlexMono_600SemiBold' : FALLBACK_MONO;

  if (!fontsLoaded || uiFont === 'device') {
    return {
      regular: undefined,
      medium: undefined,
      semiBold: undefined,
      bold: undefined,
      extraBold: undefined,
      mono,
      monoMedium,
      monoSemiBold,
      monoBold,
      usesCustomSans: false,
      usesCustomMono: fontsLoaded,
    };
  }

  if (uiFont === 'inter') {
    return {
      regular: 'Inter_400Regular',
      medium: 'Inter_500Medium',
      semiBold: 'Inter_600SemiBold',
      bold: 'Inter_700Bold',
      extraBold: 'Inter_800ExtraBold',
      mono,
      monoMedium,
      monoSemiBold,
      monoBold,
      usesCustomSans: true,
      usesCustomMono: true,
    };
  }

  if (uiFont === 'nunito') {
    return {
      regular: 'Nunito_400Regular',
      medium: 'Nunito_500Medium',
      semiBold: 'Nunito_600SemiBold',
      bold: 'Nunito_700Bold',
      extraBold: 'Nunito_800ExtraBold',
      mono,
      monoMedium,
      monoSemiBold,
      monoBold,
      usesCustomSans: true,
      usesCustomMono: true,
    };
  }

  return {
    regular: 'PlusJakartaSans_400Regular',
    medium: 'PlusJakartaSans_500Medium',
    semiBold: 'PlusJakartaSans_600SemiBold',
    bold: 'PlusJakartaSans_700Bold',
    extraBold: 'PlusJakartaSans_800ExtraBold',
    mono,
    monoMedium,
    monoSemiBold,
    monoBold,
    usesCustomSans: true,
    usesCustomMono: true,
  };
}

const FALLBACK_NUMERIC_WEIGHT: Record<FontWeightKey, TextStyle['fontWeight']> = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
  extraBold: '800',
};

/**
 * Returns Android-safe font style: when a custom font family is loaded,
 * `fontWeight` MUST be `undefined` on Android so React Native does not
 * silently fall back to the device's system font.
 */
export function resolveTextFontStyle(
  fonts: BitloopFontTokens,
  weight: FontWeightKey = 'regular',
  mono = false
): TextStyle {
  if (mono) {
    const family =
      weight === 'regular'
        ? fonts.mono
        : weight === 'medium'
        ? fonts.monoMedium
        : fonts.monoSemiBold;
    return {
      fontFamily: family,
      fontWeight: fonts.usesCustomMono ? undefined : FALLBACK_NUMERIC_WEIGHT[weight],
    };
  }

  const family = fonts[weight];
  if (family && fonts.usesCustomSans) {
    return {
      fontFamily: family,
      fontWeight: undefined,
    };
  }

  return {
    fontFamily: undefined,
    fontWeight: FALLBACK_NUMERIC_WEIGHT[weight],
  };
}
