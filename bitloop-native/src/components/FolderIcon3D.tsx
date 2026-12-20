import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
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

/**
 * True 3-Layer Sandwich 3D Folder Icon (Reanimated UI-thread GPU transforms only):
 * - Layer 1 (zIndex 1): Backplate + shadow
 * - Layer 2 (zIndex 2): Paper sheet tucked inside the pocket (physically slides UP
 *   out of the pocket on open and slides straight DOWN back inside the pocket on close)
 * - Layer 3 (zIndex 3): Front flap with bottom-edge perspective hinge (`rotateX`)
 *   tilting open while the paper emerges and settling shut after the paper lands inside.
 */
export const FolderIcon3D: React.FC<FolderIcon3DProps> = React.memo(
  ({ variant, size = 50, isOpen = false, isEjected = false, animationsEnabled = true }) => {
    const activeOpen = isOpen || isEjected;
    const { theme } = useTheme();

    // Whole-folder subtle squash & settle bounce
    const bodyScaleX = useSharedValue(1);
    const bodyScaleY = useSharedValue(1);
    const bodyLiftY = useSharedValue(0);

    // Layer 2: Inner paper sheet vertical pocket slide + handoff opacity
    const paperY = useSharedValue(activeOpen ? -18 : 0);
    const paperScale = useSharedValue(activeOpen ? 1.06 : 1);
    const paperOpacity = useSharedValue(activeOpen ? 0 : 1);

    // Layer 3: Front flap hinge rotation (perspective + rotateX around bottom lip)
    const flapRotateX = useSharedValue(activeOpen ? -24 : 0);
    const flapScaleY = useSharedValue(activeOpen ? 0.88 : 1);
    const flapShiftY = useSharedValue(activeOpen ? 2.5 : 0);

    const prevOpenRef = useRef(activeOpen);

    useEffect(() => {
      const wasOpen = prevOpenRef.current;
      prevOpenRef.current = activeOpen;
      if (wasOpen === activeOpen) return;

      cancelAnimation(bodyScaleX);
      cancelAnimation(bodyScaleY);
      cancelAnimation(bodyLiftY);
      cancelAnimation(paperY);
      cancelAnimation(paperScale);
      cancelAnimation(paperOpacity);
      cancelAnimation(flapRotateX);
      cancelAnimation(flapScaleY);
      cancelAnimation(flapShiftY);

      if (!animationsEnabled) {
        paperY.value = activeOpen ? -16 : 0;
        paperScale.value = 1;
        paperOpacity.value = activeOpen ? 0 : 1;
        flapRotateX.value = activeOpen ? -22 : 0;
        flapScaleY.value = activeOpen ? 0.9 : 1;
        flapShiftY.value = activeOpen ? 2 : 0;
        bodyScaleX.value = 1;
        bodyScaleY.value = 1;
        bodyLiftY.value = 0;
        return;
      }

      if (activeOpen) {
        // OPEN Stage 1 (0ms-140ms): Front flap tilts open while inner paper slides UP out of the pocket
        flapRotateX.value = withTiming(-25, { duration: 130, easing: Easing.out(Easing.cubic) });
        flapScaleY.value = withTiming(0.86, { duration: 130, easing: Easing.out(Easing.cubic) });
        flapShiftY.value = withTiming(3, { duration: 130, easing: Easing.out(Easing.cubic) });

        paperOpacity.value = 1;
        paperY.value = withTiming(-19, { duration: 135, easing: Easing.out(Easing.cubic) });
        paperScale.value = withTiming(1.08, { duration: 135, easing: Easing.out(Easing.cubic) });
        // Hand off smoothly to FolderPopup emerging paper at 105ms
        paperOpacity.value = withDelay(105, withTiming(0, { duration: 45 }));

        bodyScaleX.value = withSequence(
          withTiming(0.95, { duration: 110, easing: Easing.out(Easing.cubic) }),
          withSpring(1, { damping: 14, stiffness: 260 })
        );
        bodyScaleY.value = withSequence(
          withTiming(1.06, { duration: 110, easing: Easing.out(Easing.cubic) }),
          withSpring(1, { damping: 14, stiffness: 260 })
        );
        bodyLiftY.value = withSequence(
          withTiming(-2.5, { duration: 110, easing: Easing.out(Easing.cubic) }),
          withSpring(0, { damping: 14, stiffness: 260 })
        );
      } else {
        // CLOSE Stage 2 (160ms-280ms): Catch paper above mouth, slide DOWN inside pocket behind front flap, close flap
        paperY.value = -18;
        paperScale.value = 1.06;
        paperOpacity.value = 1;
        paperY.value = withTiming(0, { duration: 135, easing: Easing.inOut(Easing.cubic) });
        paperScale.value = withTiming(1, { duration: 135, easing: Easing.inOut(Easing.cubic) });

        flapRotateX.value = withDelay(
          35,
          withSpring(0, { damping: 16, stiffness: 280, mass: 0.8 })
        );
        flapScaleY.value = withDelay(
          35,
          withSpring(1, { damping: 16, stiffness: 280, mass: 0.8 })
        );
        flapShiftY.value = withDelay(
          35,
          withSpring(0, { damping: 16, stiffness: 280, mass: 0.8 })
        );

        bodyScaleX.value = withDelay(
          60,
          withSequence(
            withTiming(1.06, { duration: 95, easing: Easing.out(Easing.cubic) }),
            withSpring(1, { damping: 14, stiffness: 260 })
          )
        );
        bodyScaleY.value = withDelay(
          60,
          withSequence(
            withTiming(0.92, { duration: 95, easing: Easing.out(Easing.cubic) }),
            withSpring(1, { damping: 14, stiffness: 260 })
          )
        );
        bodyLiftY.value = withDelay(
          60,
          withSequence(
            withTiming(2, { duration: 95, easing: Easing.out(Easing.cubic) }),
            withSpring(0, { damping: 14, stiffness: 260 })
          )
        );
      }
    }, [
      activeOpen,
      animationsEnabled,
      bodyScaleX,
      bodyScaleY,
      bodyLiftY,
      paperY,
      paperScale,
      paperOpacity,
      flapRotateX,
      flapScaleY,
      flapShiftY,
    ]);

    const bodyStyle = useAnimatedStyle(() => ({
      transform: [
        { translateY: bodyLiftY.value },
        { scaleX: bodyScaleX.value },
        { scaleY: bodyScaleY.value },
      ],
    }));

    const paperStyle = useAnimatedStyle(() => ({
      opacity: paperOpacity.value,
      transform: [{ translateY: paperY.value }, { scale: paperScale.value }],
    }));

    const flapStyle = useAnimatedStyle(() => ({
      transform: [
        { perspective: 220 },
        { translateY: flapShiftY.value },
        { rotateX: `${flapRotateX.value}deg` },
        { scaleY: flapScaleY.value },
      ],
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
                <Stop offset="100%" stopColor={theme.accent} stopOpacity={0.74} />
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

        {/* LAYER 2 (zIndex 2): Paper Sheet Tucked Inside Pocket (slides UP out & DOWN back in) */}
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

        {/* LAYER 3 (zIndex 3): Front Flap with Perspective Hinge */}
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
