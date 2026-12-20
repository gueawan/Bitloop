import React, { useEffect, useRef } from 'react';
import { Dimensions, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

export interface ThemeRevealWaveSpec {
  id: number;
  presetId: string;
  x: number;
  y: number;
  bgColor: string;
}

interface ThemeRevealOverlayProps {
  wave: ThemeRevealWaveSpec | null;
  onCovered: (waveId: number, presetId: string) => void;
  onFinished: (waveId: number) => void;
}

const BASE_DIAMETER = 48;
const EXPAND_MS = 280;
const SETTLE_HOLD_MS = 25;
const FADE_OUT_MS = 160;

/**
 * Seamless 60fps root-level GPU circular theme reveal (zero border, zero flash):
 * 1. 0ms -> 280ms: Clean solid circle (`bgColor`, zero border) expands from `(pageX, pageY)`
 *    across 100% of the full screen diagonal (`Easing.inOut(Easing.cubic)`).
 * 2. At 280ms (100% covered): Calls `onCovered` via `runOnJS` to commit the new theme state
 *    while the entire viewport is covered.
 * 3. 305ms -> 465ms: Fades `opacity: 1 -> 0` (`Easing.out(Easing.quad)`), cleanly revealing
 *    the already-switched theme underneath with ZERO flicker or hard-snap.
 */
export const ThemeRevealOverlay: React.FC<ThemeRevealOverlayProps> = React.memo(
  ({ wave, onCovered, onFinished }) => {
    const { width: winW, height: winH } = useWindowDimensions();
    const scale = useSharedValue(0);
    const opacity = useSharedValue(0);

    const onCoveredRef = useRef(onCovered);
    const onFinishedRef = useRef(onFinished);
    onCoveredRef.current = onCovered;
    onFinishedRef.current = onFinished;

    const committedWaveIdRef = useRef<number>(-1);
    const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
      cancelAnimation(scale);
      cancelAnimation(opacity);

      if (!wave) {
        scale.value = 0;
        opacity.value = 0;
        return;
      }

      const screenDims = Dimensions.get('screen');
      const fullW = Math.max(winW, screenDims.width);
      const fullH = Math.max(winH, screenDims.height);
      const cx = Math.max(0, Math.min(fullW, wave.x));
      const cy = Math.max(0, Math.min(fullH, wave.y));
      const maxRadius = Math.hypot(Math.max(cx, fullW - cx), Math.max(cy, fullH - cy)) + 64;
      const targetScale = (maxRadius * 2) / BASE_DIAMETER;

      const currentId = wave.id;
      const targetPresetId = wave.presetId;

      const commitOnce = (id: number, presetId: string) => {
        if (committedWaveIdRef.current === id) return;
        committedWaveIdRef.current = id;
        onCoveredRef.current(id, presetId);
      };

      scale.value = 0.01;
      opacity.value = 1;

      // Stage 1 (0ms -> 280ms): Expand solid circle to cover 100% of viewport
      scale.value = withTiming(
        targetScale,
        { duration: EXPAND_MS, easing: Easing.inOut(Easing.cubic) },
        (finished) => {
          if (finished) {
            // Stage 2 (280ms): Switch theme while 100% covered
            runOnJS(commitOnce)(currentId, targetPresetId);
            // Stage 3 (305ms -> 465ms): Smoothly reveal already-switched theme underneath
            opacity.value = withDelay(
              SETTLE_HOLD_MS,
              withTiming(
                0,
                { duration: FADE_OUT_MS, easing: Easing.out(Easing.quad) },
                (fadeDone) => {
                  if (fadeDone) {
                    runOnJS(onFinishedRef.current)(currentId);
                  }
                }
              )
            );
          }
        }
      );

      // Guaranteed safety fallback in case an animation callback is interrupted
      safetyTimerRef.current = setTimeout(() => {
        commitOnce(currentId, targetPresetId);
        onFinishedRef.current(currentId);
      }, EXPAND_MS + SETTLE_HOLD_MS + FADE_OUT_MS + 100);

      return () => {
        if (safetyTimerRef.current) {
          clearTimeout(safetyTimerRef.current);
          safetyTimerRef.current = null;
        }
      };
    }, [wave, winW, winH, scale, opacity]);

    const circleStyle = useAnimatedStyle(() => ({
      opacity: opacity.value,
      transform: [{ scale: scale.value }],
    }));

    if (!wave) return null;

    return (
      <View pointerEvents="none" style={styles.host}>
        <Animated.View
          renderToHardwareTextureAndroid
          style={[
            styles.circle,
            {
              left: wave.x - BASE_DIAMETER / 2,
              top: wave.y - BASE_DIAMETER / 2,
              backgroundColor: wave.bgColor,
            },
            circleStyle,
          ]}
        />
      </View>
    );
  }
);

const styles = StyleSheet.create({
  host: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 9999,
    elevation: 9999,
  },
  circle: {
    position: 'absolute',
    width: BASE_DIAMETER,
    height: BASE_DIAMETER,
    borderRadius: BASE_DIAMETER / 2,
  },
});
