import React, { useId } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Line,
  Path,
  Pattern,
  RadialGradient,
  Rect,
  Stop,
  Text as SvgText,
} from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';

/**
 * Exact 1:1 native port of `../src/components/BackgroundSchematics.tsx` and
 * `../src/theme/presets.ts` background layers.
 * Rendered ONCE behind the root container (`pointerEvents="none"`, `React.memo`),
 * edge-to-edge behind status bar & bottom navigation, with zero scroll/animation lag.
 */
export const AppBackground: React.FC = React.memo(() => {
  const { theme } = useTheme();
  const { width, height } = useWindowDimensions();
  const uid = useId().replace(/:/g, '');
  const isLight = theme.brightness === 'light';

  // Exact web preset opacities from `../src/theme/presets.ts`
  const dotGridOpacity = isLight ? 0.22 : 0.14;
  const motifOpacity = isLight ? 0.23 : 0.16;
  const motifStroke = theme.text;

  return (
    <View
      pointerEvents="none"
      style={[styles.root, { backgroundColor: theme.bg }]}
    >
      {/* Layer 1: Base ambient radial tint + 48x48 dual-dot technical grid */}
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id={`ambient-${uid}`} cx="50%" cy="32%" r="68%">
            <Stop
              offset="0%"
              stopColor={theme.accent}
              stopOpacity={isLight ? 0.08 : 0.04}
            />
            <Stop offset="70%" stopColor={theme.bg} stopOpacity={0} />
          </RadialGradient>

          <Pattern
            id={`dotgrid-${uid}`}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <Circle cx="12" cy="12" r="1.2" fill={motifStroke} fillOpacity={dotGridOpacity} />
            <Circle cx="36" cy="36" r="1.15" fill={motifStroke} fillOpacity={dotGridOpacity} />
            <Circle cx="36" cy="12" r="0.65" fill={theme.accent} fillOpacity={dotGridOpacity * 0.85} />
            <Circle cx="12" cy="36" r="0.65" fill={theme.accent} fillOpacity={dotGridOpacity * 0.85} />
          </Pattern>
        </Defs>

        <Rect width={width} height={height} fill={`url(#ambient-${uid})`} />
        <Rect width={width} height={height} fill={`url(#dotgrid-${uid})`} />
      </Svg>

      {/* Layer 2: Faint monochrome coding & circuit SVG watermarks (exact web mobile layer) */}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { opacity: motifOpacity }]}>
        {/* M1. Mid-left breathing space: mini desktop monitor with >_ */}
        <Svg
          width={56}
          height={48}
          viewBox="0 0 64 56"
          fill="none"
          style={[styles.watermark, { left: 10, top: Math.round(height * 0.45) }]}
        >
          <Rect x="6" y="6" width="52" height="34" rx="5" stroke={motifStroke} strokeWidth={1.3} />
          <Line x1="26" y1="40" x2="24" y2="48" stroke={motifStroke} strokeWidth={1.3} strokeLinecap="round" />
          <Line x1="38" y1="40" x2="40" y2="48" stroke={motifStroke} strokeWidth={1.3} strokeLinecap="round" />
          <Line x1="18" y1="48" x2="46" y2="48" stroke={motifStroke} strokeWidth={1.3} strokeLinecap="round" />
          <Path d="M18 18L25 23L18 28" stroke={motifStroke} strokeWidth={1.45} strokeLinecap="round" strokeLinejoin="round" />
          <Line x1="29" y1="28" x2="39" y2="28" stroke={motifStroke} strokeWidth={1.45} strokeLinecap="round" />
        </Svg>

        {/* M2. Lower-right margin: mini CPU / microchip outline */}
        <Svg
          width={48}
          height={48}
          viewBox="0 0 64 64"
          fill="none"
          style={[styles.watermark, { right: 8, bottom: Math.round(height * 0.16) }]}
        >
          <Rect x="18" y="18" width="28" height="28" rx="4" stroke={motifStroke} strokeWidth={1.3} />
          <Rect x="25" y="25" width="14" height="14" rx="2" stroke={motifStroke} strokeWidth={1.3} />
          <Path
            d="M24 10V18M32 10V18M40 10V18M24 46V54M32 46V54M40 46V54M10 24H18M10 32H18M10 40H18M46 24H54M46 32H54M46 40H54"
            stroke={motifStroke}
            strokeWidth={1.3}
            strokeLinecap="round"
          />
        </Svg>

        {/* M3. Mid-right breathing space: mini laptop / keyboard outline */}
        <Svg
          width={62}
          height={50}
          viewBox="0 0 72 56"
          fill="none"
          style={[styles.watermark, { right: 8, top: Math.round(height * 0.51) }]}
        >
          <Rect x="14" y="8" width="44" height="28" rx="4" stroke={motifStroke} strokeWidth={1.3} />
          <Path d="M8 38H64L60 46H12L8 38Z" stroke={motifStroke} strokeWidth={1.3} strokeLinejoin="round" />
          <Path d="M26 18L22 22L26 26M46 18L50 22L46 26M38 17L34 27" stroke={motifStroke} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" />
        </Svg>

        {/* M4. Lower-left breathing margin: compact curly braces { } */}
        <Svg
          width={48}
          height={48}
          viewBox="0 0 64 64"
          fill="none"
          style={[styles.watermark, { left: 8, bottom: Math.round(height * 0.22) }]}
        >
          <Path
            d="M22 14C17 14 16 18 16 23V27C16 30 13 32 10 32C13 32 16 34 16 37V41C16 46 17 50 22 50"
            stroke={motifStroke}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M42 14C47 14 48 18 48 23V27C48 30 51 32 54 32C51 32 48 34 48 37V41C48 46 47 50 42 50"
            stroke={motifStroke}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Circle cx="27" cy="32" r="1.8" fill={motifStroke} />
          <Circle cx="37" cy="32" r="1.8" fill={motifStroke} />
        </Svg>

        {/* M5. Lower backdrop: indexed array cells [0][1][2] */}
        <Svg
          width={144}
          height={48}
          viewBox="0 0 144 56"
          fill="none"
          style={[styles.watermark, { left: Math.round((width - 144) / 2), bottom: 18 }]}
        >
          <Rect x="8" y="8" width="42" height="28" rx="6" stroke={motifStroke} strokeWidth={1.25} />
          <Rect x="51" y="8" width="42" height="28" rx="6" stroke={motifStroke} strokeWidth={1.25} />
          <Rect x="94" y="8" width="42" height="28" rx="6" stroke={motifStroke} strokeWidth={1.25} />
          <SvgText x="29" y="26" textAnchor="middle" fill={motifStroke} fontSize="11" fontWeight="600">
            [0]
          </SvgText>
          <SvgText x="72" y="26" textAnchor="middle" fill={motifStroke} fontSize="11" fontWeight="600">
            [1]
          </SvgText>
          <SvgText x="115" y="26" textAnchor="middle" fill={motifStroke} fontSize="11" fontWeight="600">
            [2]
          </SvgText>
        </Svg>
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 0,
    overflow: 'hidden',
  },
  watermark: {
    position: 'absolute',
  },
});
