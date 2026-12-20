import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { AppText } from './AppText';

interface MainLoopWireframeProps {
  badgeText: string;
  animationsEnabled: boolean;
  compact?: boolean;
}

/**
 * Exact 1:1 native port of WelcomeScreen's transparent Terminal / IDE Wireframe:
 * - Clean tonal border over transparent canvas
 * - Compact titlebar with 3 monochrome dots & `main.loop`
 * - Left monospace line-number gutter (`01`, `02`, `03`, `04`)
 * - Bold vector `{>_}` symbol with 1.1s Reanimated blinking `_` cursor
 * - Centered `STUDIO KODING` pill badge
 */
export const MainLoopWireframe: React.FC<MainLoopWireframeProps> = React.memo(
  ({ badgeText, animationsEnabled, compact = true }) => {
    const { theme } = useTheme();
    const cursorOpacity = useSharedValue(1);

    useEffect(() => {
      cancelAnimation(cursorOpacity);
      if (!animationsEnabled) {
        cursorOpacity.value = 1;
        return;
      }
      cursorOpacity.value = withRepeat(
        withSequence(
          withTiming(1, { duration: 480 }),
          withTiming(0.14, { duration: 130, easing: Easing.inOut(Easing.ease) }),
          withTiming(0.14, { duration: 370 }),
          withTiming(1, { duration: 120, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );
      return () => {
        cancelAnimation(cursorOpacity);
      };
    }, [animationsEnabled, cursorOpacity]);

    const cursorStyle = useAnimatedStyle(() => ({
      opacity: cursorOpacity.value,
    }));

    const glyphSize = compact ? 76 : 94;

    return (
      <View
        style={[
          styles.frame,
          {
            borderColor: theme.brightness === 'light' ? theme.border : theme.accentDepth,
          },
        ]}
      >
        <View style={[styles.titlebar, { borderBottomColor: theme.border }]}>
          <View style={styles.dotsRow}>
            <View style={[styles.dot, { backgroundColor: theme.text, opacity: 0.65 }]} />
            <View style={[styles.dot, { backgroundColor: theme.text, opacity: 0.45 }]} />
            <View style={[styles.dot, { backgroundColor: theme.text, opacity: 0.28 }]} />
          </View>
          <AppText
            mono
            weight="semiBold"
            style={[styles.filename, { color: theme.textMuted }]}
          >
            main.loop
          </AppText>
        </View>

        <View style={[styles.body, compact ? styles.bodyCompact : styles.bodyTall]}>
          <View pointerEvents="none" style={styles.gutter}>
            {['01', '02', '03', '04'].map((ln) => (
              <AppText
                key={ln}
                mono
                weight="medium"
                tabular
                style={[styles.lineNum, { color: theme.textMuted }]}
              >
                {ln}
              </AppText>
            ))}
          </View>

          <View style={{ width: glyphSize, height: glyphSize, position: 'relative' }}>
            <Svg width={glyphSize} height={glyphSize} viewBox="0 0 160 160" fill="none">
              <Path
                d="M52 50C41.5 50 41.5 60.5 41.5 71.5C41.5 78 34 80 34 80C34 80 41.5 82 41.5 88.5C41.5 99.5 41.5 110 52 110"
                stroke={theme.accent}
                strokeWidth={12}
                strokeLinecap="round"
              />
              <Path
                d="M108 50C118.5 50 118.5 60.5 118.5 71.5C118.5 78 126 80 126 80C126 80 118.5 82 118.5 88.5C118.5 99.5 118.5 110 108 110"
                stroke={theme.accent}
                strokeWidth={12}
                strokeLinecap="round"
              />
              <Path
                d="M60.5 67L74.5 80L60.5 93"
                stroke={theme.text}
                strokeWidth={12}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>

            <Animated.View
              pointerEvents="none"
              style={[StyleSheet.absoluteFill, cursorStyle]}
            >
              <Svg width={glyphSize} height={glyphSize} viewBox="0 0 160 160" fill="none">
                <Path
                  d="M81 93H98.5"
                  stroke={theme.accent}
                  strokeWidth={12}
                  strokeLinecap="round"
                />
              </Svg>
            </Animated.View>
          </View>

          <View
            style={[
              styles.badge,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            <AppText
              weight="bold"
              style={[styles.badgeText, { color: theme.accent }]}
              numberOfLines={1}
            >
              {badgeText}
            </AppText>
          </View>
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  frame: {
    width: '100%',
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    backgroundColor: 'transparent',
  },
  titlebar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  filename: {
    fontSize: 10,
    opacity: 0.8,
  },
  body: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  bodyCompact: {
    minHeight: 126,
    paddingVertical: 14,
  },
  bodyTall: {
    minHeight: 156,
    paddingVertical: 20,
  },
  gutter: {
    position: 'absolute',
    left: 10,
    top: 12,
    bottom: 12,
    justifyContent: 'space-between',
    opacity: 0.45,
  },
  lineNum: {
    fontSize: 9.5,
    lineHeight: 11,
  },
  badge: {
    marginTop: 8,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 9.5,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
});
