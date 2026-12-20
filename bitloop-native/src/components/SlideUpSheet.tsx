import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OverlayPortal } from '../context/OverlayPortalContext';
import { useTheme } from '../context/ThemeContext';
import { playNativeSfxAuto } from '../services/audioService';

interface SlideUpSheetProps {
  visible: boolean;
  onClose: () => void;
  animationsEnabled?: boolean;
  maxHeightRatio?: number;
  openDelayMs?: number;
  zIndex?: number;
  children: React.ReactNode;
}

const OPEN_MS = 370;
const OPEN_BACKDROP_MS = 320;
const CLOSE_MS = 260;
const CLOSE_BACKDROP_MS = 220;
const OPEN_EASING = Easing.bezier(0.22, 1, 0.36, 1);
const CLOSE_EASING = Easing.bezier(0.4, 0, 0.8, 1);

/**
 * Unified GPU-only flush-to-bottom sheet (`Pengaturan`, `Edit Profil`, `Ganti Bagian`,
 * `Impor`, `Badge Detail`, `Legal`, `CheatSheet`, `About`, `Release Notes`):
 * - Anchored flush to `bottom: 0` strictly ABOVE Bottom Nav (ZERO dark bottom gap).
 * - Uses `mountedRef` + `requestAnimationFrame` start so Frame 0 always paints offscreen
 *   before gliding smoothly up (`370ms`, `Easing.bezier(0.22, 1, 0.36, 1)`) and stays mounted
 *   until the full exit slide (`260ms`, `Easing.bezier(0.4, 0, 0.8, 1)`) completes.
 */
export const SlideUpSheet: React.FC<SlideUpSheetProps> = ({
  visible,
  onClose,
  animationsEnabled = true,
  maxHeightRatio = 0.88,
  openDelayMs = 0,
  zIndex = 120,
  children,
}) => {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  const { height: winH } = useWindowDimensions();

  const [mounted, setMounted] = useState(visible);
  const mountedRef = useRef(visible);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number | null>(null);

  const sheetMaxH = Math.round(winH * maxHeightRatio);
  const sheetOffscreenY = sheetMaxH + Math.max(insets.bottom, 24) + 56;
  const translateY = useSharedValue(sheetOffscreenY);
  const scrimOpacity = useSharedValue(0);

  const finishUnmount = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    mountedRef.current = false;
    setMounted(false);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => sub.remove();
  }, [visible, onClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      cancelAnimation(translateY);
      cancelAnimation(scrimOpacity);
    };
  }, [translateY, scrimOpacity]);

  useEffect(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    cancelAnimation(translateY);
    cancelAnimation(scrimOpacity);

    if (visible) {
      if (!mountedRef.current) {
        mountedRef.current = true;
        setMounted(true);
        playNativeSfxAuto('sheetOpen');
      }
      translateY.value = sheetOffscreenY;
      scrimOpacity.value = 0;

      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (animationsEnabled) {
          scrimOpacity.value = withDelay(
            openDelayMs,
            withTiming(1, { duration: OPEN_BACKDROP_MS, easing: Easing.out(Easing.cubic) })
          );
          translateY.value = withDelay(
            openDelayMs,
            withTiming(0, { duration: OPEN_MS, easing: OPEN_EASING })
          );
        } else {
          scrimOpacity.value = withTiming(1, { duration: 100 });
          translateY.value = 0;
        }
      });
    } else if (mountedRef.current) {
      playNativeSfxAuto('sheetClose');
      if (animationsEnabled) {
        scrimOpacity.value = withTiming(0, { duration: CLOSE_BACKDROP_MS, easing: Easing.in(Easing.quad) });
        translateY.value = withTiming(
          sheetOffscreenY,
          { duration: CLOSE_MS, easing: CLOSE_EASING },
          (finished) => {
            if (finished) runOnJS(finishUnmount)();
          }
        );
        closeTimerRef.current = setTimeout(finishUnmount, CLOSE_MS + 50);
      } else {
        scrimOpacity.value = 0;
        finishUnmount();
      }
    }
  }, [visible, animationsEnabled, sheetOffscreenY, openDelayMs, scrimOpacity, translateY, finishUnmount]);

  const dismissGesture = Gesture.Pan()
    .onUpdate((e) => {
      if (e.translationY > 0) {
        translateY.value = e.translationY;
      }
    })
    .onEnd((e) => {
      if (e.translationY > 85 || e.velocityY > 680) {
        runOnJS(onClose)();
      } else {
        translateY.value = withTiming(0, { duration: 260, easing: OPEN_EASING });
      }
    });

  const scrimStyle = useAnimatedStyle(() => ({
    opacity: scrimOpacity.value,
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <OverlayPortal active={mounted} zIndex={zIndex}>
      <View style={styles.root} pointerEvents={visible ? 'auto' : 'none'}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: theme.scrim },
            scrimStyle,
          ]}
        >
          <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        </Animated.View>

        <Animated.View
          renderToHardwareTextureAndroid
          style={[
            styles.sheet,
            sheetStyle,
            {
              maxHeight: sheetMaxH,
              backgroundColor: theme.surface,
              borderColor: theme.border,
              paddingBottom: Math.max(insets.bottom, 14),
            },
          ]}
        >
          <GestureDetector gesture={dismissGesture}>
            <View style={styles.handleHitArea}>
              <View style={[styles.handlePill, { backgroundColor: theme.border }]} />
            </View>
          </GestureDetector>

          <View style={styles.bodyWrap}>{children}</View>
        </Animated.View>
      </View>
    </OverlayPortal>
  );
};

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: 'flex-end',
  },
  sheet: {
    width: '100%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 0,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
  },
  handleHitArea: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 11,
    paddingBottom: 7,
  },
  handlePill: {
    width: 40,
    height: 5,
    borderRadius: 999,
  },
  bodyWrap: {
    flexShrink: 1,
  },
});
