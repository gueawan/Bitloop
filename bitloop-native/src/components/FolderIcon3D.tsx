import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Defs,
  Ellipse,
  G,
  Line,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';

interface FolderIcon3DProps {
  variant: 'courses' | 'syntax';
  size?: number;
  isOpen?: boolean;
  isEjected?: boolean;
  animationsEnabled?: boolean;
}

const EASE_OUT_EXPO_LIKE = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * Exact 1:1 native port of `../src/components/FolderIcon3D.tsx` + `../src/index.css:756-846`:
 * - Layer 1 (zIndex 1): Backplate + shadow
 * - Layer 2 (zIndex 2): Paper sheet tucked inside the pocket (`translateY: -10`, `opacity: 0` with 60ms delay on open)
 * - Layer 3 (zIndex 3): Front flap hinged strictly from the BOTTOM lip (`transformOrigin: '50% 100%'`)
 *   rotating `perspective(180) rotateX(-38deg)` over 460ms on open and settling over 360ms on close.
 * - Outer motion group matches exact `folderIconBounceOpen` (460ms) & `folderIconBounceClose` (360ms).
 */
export const FolderIcon3D: React.FC<FolderIcon3DProps> = React.memo(
  ({ variant, size = 50, isOpen = false, isEjected = false, animationsEnabled = true }) => {
    const activeOpen = isOpen || isEjected;
    const { theme } = useTheme();

    // Whole-folder squash & stretch bounce (`transformOrigin: '50% 85%'`)
    const bodyScaleX = useSharedValue(1);
    const bodyScaleY = useSharedValue(1);
    const bodyLiftY = useSharedValue(0);

    // Layer 2: Inner paper sheet (`translateY: 0 <-> -10`, `opacity: 1 <-> 0`)
    const paperY = useSharedValue(activeOpen ? -10 : 0);
    const paperOpacity = useSharedValue(activeOpen ? 0 : 1);

    // Layer 3: Front flap hinged at bottom lip (`transformOrigin: '50% 100%'`)
    const flapRotateX = useSharedValue(activeOpen ? -38 : 0);

    const prevOpenRef = useRef(activeOpen);

    useEffect(() => {
      const wasOpen = prevOpenRef.current;
      prevOpenRef.current = activeOpen;
      if (wasOpen === activeOpen) return;

      cancelAnimation(bodyScaleX);
      cancelAnimation(bodyScaleY);
      cancelAnimation(bodyLiftY);
      cancelAnimation(paperY);
      cancelAnimation(paperOpacity);
      cancelAnimation(flapRotateX);

      if (!animationsEnabled) {
        paperY.value = activeOpen ? -10 : 0;
        paperOpacity.value = activeOpen ? 0 : 1;
        flapRotateX.value = activeOpen ? -38 : 0;
        bodyScaleX.value = 1;
        bodyScaleY.value = 1;
        bodyLiftY.value = 0;
        return;
      }

      if (activeOpen) {
        // Exact web `.folder-3d-ejected` choreography:
        // Front flap tilts open from bottom lip over 460ms
        flapRotateX.value = withTiming(-38, { duration: 460, easing: EASE_OUT_EXPO_LIKE });

        // Paper lifts -10px and fades out with 60ms stagger (matching FolderPopup launch)
        paperY.value = withDelay(60, withTiming(-10, { duration: 460, easing: EASE_OUT_EXPO_LIKE }));
        paperOpacity.value = withDelay(60, withTiming(0, { duration: 220, easing: Easing.out(Easing.quad) }));

        // `folderIconBounceOpen` 460ms (0% -> 28% -> 64% -> 100%)
        bodyLiftY.value = withSequence(
          withTiming(-3, { duration: 129, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(1.5, { duration: 165, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(0, { duration: 166, easing: EASE_OUT_EXPO_LIKE })
        );
        bodyScaleX.value = withSequence(
          withTiming(0.95, { duration: 129, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(1.03, { duration: 165, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(1, { duration: 166, easing: EASE_OUT_EXPO_LIKE })
        );
        bodyScaleY.value = withSequence(
          withTiming(1.07, { duration: 129, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(0.97, { duration: 165, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(1, { duration: 166, easing: EASE_OUT_EXPO_LIKE })
        );
      } else {
        // Exact web close touchdown choreography (triggered at u <= 0.06):
        paperY.value = withTiming(0, { duration: 360, easing: EASE_OUT_EXPO_LIKE });
        paperOpacity.value = withTiming(1, { duration: 200, easing: Easing.out(Easing.quad) });
        flapRotateX.value = withTiming(0, { duration: 360, easing: EASE_OUT_EXPO_LIKE });

        // `folderIconBounceClose` 360ms (0% -> 34% -> 70% -> 100%)
        bodyLiftY.value = withSequence(
          withTiming(2.5, { duration: 122, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(-1.5, { duration: 130, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(0, { duration: 108, easing: EASE_OUT_EXPO_LIKE })
        );
        bodyScaleX.value = withSequence(
          withTiming(1.06, { duration: 122, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(0.98, { duration: 130, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(1, { duration: 108, easing: EASE_OUT_EXPO_LIKE })
        );
        bodyScaleY.value = withSequence(
          withTiming(0.92, { duration: 122, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(1.03, { duration: 130, easing: EASE_OUT_EXPO_LIKE }),
          withTiming(1, { duration: 108, easing: EASE_OUT_EXPO_LIKE })
        );
      }
    }, [
      activeOpen,
      animationsEnabled,
      bodyScaleX,
      bodyScaleY,
      bodyLiftY,
      paperY,
      paperOpacity,
      flapRotateX,
    ]);

    const bodyStyle = useAnimatedStyle(() => ({
      transformOrigin: '50% 85%',
      transform: [
        { translateY: bodyLiftY.value },
        { scaleX: bodyScaleX.value },
        { scaleY: bodyScaleY.value },
      ],
    }));

    const paperStyle = useAnimatedStyle(() => ({
      transformOrigin: '50% 100%',
      opacity: paperOpacity.value,
      transform: [{ translateY: paperY.value }],
    }));

    const flapStyle = useAnimatedStyle(() => ({
      transformOrigin: '50% 100%',
      transform: [{ perspective: 180 }, { rotateX: `${flapRotateX.value}deg` }],
    }));

    const backId = `folderBack_${variant}`;
    const frontId = `folderFront_${variant}`;
    const paperFill = theme.brightness === 'light' ? '#FFFFFF' : '#F7EFF1';

    return (
      <Animated.View style={[styles.root, { width: size, height: size }, bodyStyle]}>
        {/* LAYER 1 (zIndex 1): Folder Backplate + Ground Shadow */}
        <View style={[styles.layer, styles.layerBack]} pointerEvents="none">
          <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <Defs>
              <LinearGradient id={backId} x1="8" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
                <Stop offset="0%" stopColor={theme.accentDepth} />
                <Stop offset="100%" stopColor={theme.accent} stopOpacity={0.72} />
              </LinearGradient>
            </Defs>
            <Ellipse cx="32" cy="57.5" rx="21" ry="3.2" fill="#000000" fillOpacity={0.22} />
            <Path
              d="M8 17C8 13.7 10.7 11 14 11H24.6C26.5 11 28.3 11.9 29.4 13.5L31.6 16.5H50C53.3 16.5 56 19.2 56 22.5V48C56 51.3 53.3 54 50 54H14C10.7 54 8 51.3 8 48V17Z"
              fill={`url(#${backId})`}
              stroke={theme.accentDepth}
              strokeWidth={1.4}
            />
          </Svg>
        </View>

        {/* LAYER 2 (zIndex 2): Paper Sheet Tucked Inside Pocket */}
        <Animated.View
          style={[styles.layer, styles.layerPaper, paperStyle]}
          pointerEvents="none"
        >
          <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <Rect
              x="13"
              y="17.5"
              width="38"
              height="27"
              rx="4.5"
              fill={paperFill}
              stroke="#D8D2D6"
              strokeWidth={1}
            />
            <Line x1="19" y1="23.5" x2="36" y2="23.5" stroke="#C9C1C6" strokeWidth={2.2} strokeLinecap="round" />
            <Line x1="19" y1="28.5" x2="44" y2="28.5" stroke="#DCD5DA" strokeWidth={1.8} strokeLinecap="round" />
            <Line x1="19" y1="33" x2="39" y2="33" stroke="#E4DFE2" strokeWidth={1.6} strokeLinecap="round" />
          </Svg>
        </Animated.View>

        {/* LAYER 3 (zIndex 3): Front Flap with Bottom-Lip Hinge (50% 100%) */}
        <Animated.View
          style={[styles.layer, styles.layerFlap, flapStyle]}
          pointerEvents="none"
        >
          <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            <Defs>
              <LinearGradient id={frontId} x1="6" y1="22" x2="58" y2="58" gradientUnits="userSpaceOnUse">
                <Stop offset="0%" stopColor={theme.accent} />
                <Stop offset="100%" stopColor={theme.accentDepth} />
              </LinearGradient>
            </Defs>
            <Path
              d="M6.5 27.5C6.2 24.4 8.6 22 11.7 22H52.3C55.4 22 57.8 24.4 57.5 27.5L55.2 49C54.9 51.9 52.5 54 49.6 54H14.4C11.5 54 9.1 51.9 8.8 49L6.5 27.5Z"
              fill={`url(#${frontId})`}
              stroke={theme.accentDepth}
              strokeWidth={1.5}
            />
            <Path
              d="M11.5 24.2H52.5"
              stroke="#FFFFFF"
              strokeOpacity={0.34}
              strokeWidth={1.6}
              strokeLinecap="round"
            />
            {variant === 'courses' ? (
              <G
                stroke={theme.onAccent}
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <Path d="M25 34L20.5 38.5L25 43" />
                <Path d="M39 34L43.5 38.5L39 43" />
                <Path d="M34 32.5L30 44.5" />
              </G>
            ) : (
              <G
                stroke={theme.onAccent}
                strokeWidth={2.3}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <Path d="M32 33.5C29.5 32 25.5 31.8 22.5 32.8V44.2C25.5 43.2 29.5 43.4 32 45" />
                <Path d="M32 33.5C34.5 32 38.5 31.8 41.5 32.8V44.2C38.5 43.2 34.5 43.4 32 45" />
                <Line x1="32" y1="33.5" x2="32" y2="45" />
              </G>
            )}
          </Svg>
        </Animated.View>
      </Animated.View>
    );
  }
);

const styles = StyleSheet.create({
  root: {
    position: 'relative',
    overflow: 'visible',
  },
  layer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  layerBack: {
    zIndex: 1,
  },
  layerPaper: {
    zIndex: 2,
  },
  layerFlap: {
    zIndex: 3,
  },
});
