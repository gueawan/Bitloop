import React, { useEffect, useRef, useState } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface AnimatedPresenceProps {
  visible: boolean;
  animationsEnabled?: boolean;
  enterMs?: number;
  exitMs?: number;
  offsetY?: number;
  startScale?: number;
  pointerEvents?: 'auto' | 'none' | 'box-none' | 'box-only';
  style?: StyleProp<ViewStyle>;
  children: React.ReactNode;
}

/**
 * Lightweight GPU-only enter/exit presence wrapper for toasts, speech bubbles, inline
 * confirmations, and small popovers:
 * - Never snap-unmounts on close; stays mounted until `withTiming` exit finishes via `runOnJS`.
 * - Animates strictly `opacity` + `scale` + `translateY` on the UI thread (160ms enter / 130ms exit).
 */
export const AnimatedPresence: React.FC<AnimatedPresenceProps> = React.memo(
  ({
    visible,
    animationsEnabled = true,
    enterMs = 160,
    exitMs = 130,
    offsetY = 6,
    startScale = 0.94,
    pointerEvents = 'auto',
    style,
    children,
  }) => {
    const [mounted, setMounted] = useState(visible);
    const mountedRef = useRef(visible);
    const lastChildrenRef = useRef<React.ReactNode>(children);
    if (visible && children != null) {
      lastChildrenRef.current = children;
    }

    const progress = useSharedValue(visible ? 1 : 0);
    const rafRef = useRef<number | null>(null);
    const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const finishUnmount = () => {
      if (safetyRef.current) {
        clearTimeout(safetyRef.current);
        safetyRef.current = null;
      }
      mountedRef.current = false;
      setMounted(false);
    };

    useEffect(() => {
      return () => {
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        if (safetyRef.current) clearTimeout(safetyRef.current);
        cancelAnimation(progress);
      };
    }, [progress]);

    useEffect(() => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (safetyRef.current) {
        clearTimeout(safetyRef.current);
        safetyRef.current = null;
      }
      cancelAnimation(progress);

      if (visible) {
        if (!mountedRef.current) {
          mountedRef.current = true;
          setMounted(true);
          progress.value = 0;
        }
        if (!animationsEnabled) {
          progress.value = 1;
          return;
        }
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          progress.value = withTiming(1, {
            duration: enterMs,
            easing: Easing.out(Easing.cubic),
          });
        });
      } else if (mountedRef.current) {
        if (!animationsEnabled) {
          progress.value = 0;
          finishUnmount();
          return;
        }
        progress.value = withTiming(
          0,
          { duration: exitMs, easing: Easing.in(Easing.quad) },
          (finished) => {
            if (finished) runOnJS(finishUnmount)();
          }
        );
        safetyRef.current = setTimeout(finishUnmount, exitMs + 45);
      }
    }, [visible, animationsEnabled, enterMs, exitMs, progress]);

    const animStyle = useAnimatedStyle(() => {
      const p = progress.value;
      return {
        opacity: p,
        transform: [
          { translateY: (1 - p) * offsetY },
          { scale: startScale + (1 - startScale) * p },
        ],
      };
    });

    if (!mounted) return null;

    return (
      <Animated.View
        pointerEvents={visible ? pointerEvents : 'none'}
        style={[style, animStyle]}
      >
        {visible ? children : lastChildrenRef.current}
      </Animated.View>
    );
  }
);
