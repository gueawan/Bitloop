import React, { useId } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Path, Pattern, Rect } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';

interface CrosshairGridBackdropProps {
  opacityMultiplier?: number;
}

/**
 * Exact 1:1 native port of `../src/components/CrosshairGridBackdrop.tsx`:
 * Single-SVG 40x40 technical studio grid lines, center dots, and crisp `+` crosshairs.
 */
export const CrosshairGridBackdrop: React.FC<CrosshairGridBackdropProps> = React.memo(
  ({ opacityMultiplier = 1 }) => {
    const { theme } = useTheme();
    const uid = useId().replace(/:/g, '');
    const isLight = theme.brightness === 'light';
    const gridOpacity = (isLight ? 0.1 : 0.14) * opacityMultiplier;
    const crossOpacity = (isLight ? 0.24 : 0.28) * opacityMultiplier;

    return (
      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%">
          <Defs>
            <Pattern
              id={`grid-combo-${uid}`}
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <Path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke={theme.text}
                strokeWidth={1}
                strokeOpacity={gridOpacity}
              />
              <Circle
                cx="20"
                cy="20"
                r="1.25"
                fill={theme.text}
                fillOpacity={gridOpacity * 0.9}
              />
              <Path
                d="M 0 -4.5 V 4.5 M -4.5 0 H 4.5 M 40 -4.5 V 4.5 M 35.5 0 H 44.5 M 0 35.5 V 44.5 M -4.5 40 H 4.5 M 40 35.5 V 44.5 M 35.5 40 H 44.5"
                fill="none"
                stroke={theme.accent}
                strokeWidth={1.35}
                strokeLinecap="round"
                strokeOpacity={crossOpacity}
              />
            </Pattern>
          </Defs>
          <Rect width="100%" height="100%" fill={`url(#grid-combo-${uid})`} />
        </Svg>
      </View>
    );
  }
);
