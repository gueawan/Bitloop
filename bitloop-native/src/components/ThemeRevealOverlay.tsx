import React, { useCallback, useEffect, useRef } from 'react';
import { Dimensions, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

export interface ThemeRippleSpec {
  id: number;
  x: number;
  y: number;
  accentColor: string;
}

interface ThemeRevealOverlayProps {
  spec: ThemeRippleSpec | null;
  onFinished: (waveId: number) => void;
}

const BASE_RING_DIAMETER = 80;
const RIPPLE_DURATION_MS = 280;
const RIPPLE_EASING = Easing.out(Easing.cubic);

/**
 * Ultra-lightweight, zero-blur GPU Theme Switch Radial Ripple:
 * - Zero screenshots (`captureRef`), zero `MaskedView`, 0% blur, zero RAM spike.
 * - Fires a crisp, translucent radial ring expanding from the exact tap point `(pageX, pageY)`
 *   (`scale: 0.1 -> maxRadius`, `opacity: 0.35 -> 0`, `280ms`, `Easing.out(Easing.cubic)`).
 */
export const ThemeRevealOverlay: React.FC<ThemeRevealOverlayProps> = React.memo(
  ({ spec, onFinished }) => {
    const { width: winW, height: winH } = useWindowDimensions();
    const screenDims = Dimensions.get('screen');
    const fullW = Math.max(winW, screenDims.width);
    const fullH = Math.max(winH, screenDims.height);

    const ringScale = useSharedValue(0.1);
    const ringOpacity = useSharedValue(0);

    const onFinishedRef = useRef(onFinished);
    onFinishedRef.current = onFinished;
    const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const finishOnJs = useCallback((waveId: number) => {
      onFinishedRef.current(waveId);
    }, []);

    useEffect(() => {
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
      cancelAnimation(ringScale);
      cancelAnimation(ringOpacity);

      if (!spec) {
        ringScale.value = 0.1;
        ringOpacity.value = 0;
        return;
      }

      const cx = Math.max(0, Math.min(fullW, spec.x));
      const cy = Math.max(0, Math.min(fullH, spec.y));
      const maxRadius =
        Math.hypot(Math.max(cx, fullW - cx), Math.max(cy, fullH - cy)) + 32;
      const targetScale = (maxRadius * 2) / BASE_RING_DIAMETER;
      const waveId = spec.id;

      ringScale.value = 0.1;
      ringOpacity.value = 0.35;

      ringScale.value = withTiming(targetScale, {
        duration: RIPPLE_DURATION_MS,
        easing: RIPPLE_EASING,
      });
      ringOpacity.value = withTiming(
        0,
        { duration: RIPPLE_DURATION_MS, easing: RIPPLE_EASING },
        (finished) => {
          if (finished) {
            runOnJS(finishOnJs)(waveId);
          }
        }
      );

      safetyTimerRef.current = setTimeout(() => {
        onFinishedRef.current(waveId);
      }, RIPPLE_DURATION_MS + 100);

      return () => {
        if (safetyTimerRef.current) {
          clearTimeout(safetyTimerRef.current);
          safetyTimerRef.current = null;
        }
      };
    }, [spec, fullW, fullH, ringScale, ringOpacity, finishOnJs]);

    const ringStyle = useAnimatedStyle(() => ({
      opacity: ringOpacity.value,
      transform: [{ scale: ringScale.value }],
    }));

    if (!spec) return null;

    const cx = Math.max(0, Math.min(fullW, spec.x));
    const cy = Math.max(0, Math.min(fullH, spec.y));

    return (
      <View pointerEvents="none" style={styles.host}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.rippleCircle,
            {
              left: cx - BASE_RING_DIAMETER / 2,
              top: cy - BASE_RING_DIAMETER / 2,
              backgroundColor: spec.accentColor,
              borderColor: spec.accentColor,
            },
            ringStyle,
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
    overflow: 'hidden',
  },
  rippleCircle: {
    position: 'absolute',
    width: BASE_RING_DIAMETER,
    height: BASE_RING_DIAMETER,
    borderRadius: BASE_RING_DIAMETER / 2,
    borderWidth: 2,
  },
});
