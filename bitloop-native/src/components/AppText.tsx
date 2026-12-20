import React from 'react';
import { Text, TextProps } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FontWeightKey, resolveTextFontStyle } from '../theme/typography';

export interface AppTextProps extends TextProps {
  weight?: FontWeightKey;
  mono?: boolean;
  tabular?: boolean;
}

/**
 * Centralized typography component enforcing loaded Bitloop Google Fonts
 * (`Plus Jakarta Sans` / `Inter` / `Nunito` + `IBM Plex Mono`) across Android & iOS.
 * Explicitly clears `fontWeight` when a custom `fontFamily` is active so Android
 * never silently falls back to the device's system font.
 */
export const AppText: React.FC<AppTextProps> = ({
  weight = 'regular',
  mono = false,
  tabular = false,
  maxFontSizeMultiplier = 1.15,
  style,
  ...rest
}) => {
  const { fonts } = useTheme();
  const fontStyle = resolveTextFontStyle(fonts, weight, mono);

  return (
    <Text
      {...rest}
      maxFontSizeMultiplier={maxFontSizeMultiplier}
      style={[
        style,
        fontStyle,
        tabular ? { fontVariant: ['tabular-nums'] } : undefined,
      ]}
    />
  );
};
