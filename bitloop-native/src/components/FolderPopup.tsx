import React, { useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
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

export interface NativeOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface FolderPopupProps {
  visible: boolean;
  originRect: NativeOriginRect | null;
  animationsEnabled?: boolean;
  onFlightStateChange?: (ejected: boolean) => void;
  onClose: () => void;
  children: React.ReactNode;
}

const OPEN_DURATION_MS = 240;
const CLOSE_DURATION_MS = 190;
const FLAP_STAGGER_MS = 35;
const COLLAPSED_SCALE = 0.3;

/**
 * Clean GPU-only origin-to-center Folder Popup Morph (`Daftar Kursus` & `Ringkasan Sintaks`):
 * - Animates ONLY the clean `theme.surface` popup card expanding from the tapped folder icon
 *   (`scale: 0.3 -> 1`, `translateX/Y: folderCenter -> screenCenter`, `opacity: 0 -> 1`,
 *   240ms `Easing.out(Easing.cubic)`) with zero giant tinted overlay sheet.
 * - Reverses smoothly back into the folder icon (`190ms`, `Easing.in(Easing.cubic)`) before
 *   unmounting while `FolderIcon3D` tucks its paper back inside.
 */
export const FolderPopup: React.FC<FolderPopupProps> = React.memo(
  ({
    visible,
    originRect,
    animationsEnabled = true,
    onFlightStateChange,
    onClose,
    children,
  }) => {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();
    const { width: winW, height: winH } = useWindowDimensions();

    const [mounted, setMounted] = useState(visible);
    const mountedRef = useRef(visible);
    const savedOriginRef = useRef<NativeOriginRect | null>(originRect);
    const rootSizeRef = useRef({ width: winW, height: winH });
    const [rootH, setRootH] = useState(winH);

    const onFlightRef = useRef(onFlightStateChange);
    onFlightRef.current = onFlightStateChange;
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const tuckTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const rafRef = useRef<number | null>(null);

    if (visible && originRect && originRect.width > 0 && originRect.height > 0) {
      savedOriginRef.current = originRect;
    }

    const tx = useSharedValue(0);
    const ty = useSharedValue(0);
    const scale = useSharedValue(COLLAPSED_SCALE);
    const panelOpacity = useSharedValue(0);
    const scrimOpacity = useSharedValue(0);

    const computeOriginDelta = () => {
      const origin = savedOriginRef.current;
      const rw = rootSizeRef.current.width || winW;
      const rh = rootSizeRef.current.height || winH;
      if (!origin || origin.width <= 0 || origin.height <= 0) {
        return { dx: 0, dy: 20 };
      }
      const slotCenterX = origin.left + origin.width * 0.5;
      const slotCenterY = origin.top + origin.height * 0.44;
      return {
        dx: slotCenterX - rw * 0.5,
        dy: slotCenterY - rh * 0.5,
      };
    };

    const finishUnmount = () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      mountedRef.current = false;
      setMounted(false);
    };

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
        if (tuckTimerRef.current) clearTimeout(tuckTimerRef.current);
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        cancelAnimation(tx);
        cancelAnimation(ty);
        cancelAnimation(scale);
        cancelAnimation(panelOpacity);
        cancelAnimation(scrimOpacity);
      };
    }, [tx, ty, scale, panelOpacity, scrimOpacity]);

    useEffect(() => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      if (tuckTimerRef.current) {
        clearTimeout(tuckTimerRef.current);
        tuckTimerRef.current = null;
      }
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      cancelAnimation(tx);
      cancelAnimation(ty);
      cancelAnimation(scale);
      cancelAnimation(panelOpacity);
      cancelAnimation(scrimOpacity);

      const { dx, dy } = computeOriginDelta();

      if (visible) {
        onFlightRef.current?.(true);

        if (!mountedRef.current) {
          mountedRef.current = true;
          setMounted(true);
        }

        tx.value = dx;
        ty.value = dy;
        scale.value = COLLAPSED_SCALE;
        panelOpacity.value = 0;
        scrimOpacity.value = 0;

        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          if (!animationsEnabled) {
            tx.value = 0;
            ty.value = 0;
            scale.value = 1;
            panelOpacity.value = withTiming(1, { duration: 110 });
            scrimOpacity.value = withTiming(1, { duration: 110 });
            return;
          }

          const openEase = Easing.out(Easing.cubic);
          scrimOpacity.value = withTiming(1, {
            duration: 220,
            easing: Easing.out(Easing.quad),
          });
          panelOpacity.value = withDelay(
            FLAP_STAGGER_MS,
            withTiming(1, { duration: 160, easing: Easing.out(Easing.quad) })
          );
          tx.value = withDelay(
            FLAP_STAGGER_MS,
            withTiming(0, { duration: OPEN_DURATION_MS, easing: openEase })
          );
          ty.value = withDelay(
            FLAP_STAGGER_MS,
            withTiming(0, { duration: OPEN_DURATION_MS, easing: openEase })
          );
          scale.value = withDelay(
            FLAP_STAGGER_MS,
            withTiming(1, { duration: OPEN_DURATION_MS, easing: openEase })
          );
        });
      } else if (mountedRef.current) {
        if (!animationsEnabled) {
          onFlightRef.current?.(false);
          scrimOpacity.value = 0;
          panelOpacity.value = 0;
          finishUnmount();
          return;
        }

        const closeEase = Easing.in(Easing.cubic);

        tuckTimerRef.current = setTimeout(() => {
          onFlightRef.current?.(false);
        }, 115);

        scrimOpacity.value = withTiming(0, {
          duration: CLOSE_DURATION_MS,
          easing: Easing.in(Easing.quad),
        });
        panelOpacity.value = withTiming(0, {
          duration: CLOSE_DURATION_MS,
          easing: Easing.in(Easing.quad),
        });
        tx.value = withTiming(dx, { duration: CLOSE_DURATION_MS, easing: closeEase });
        ty.value = withTiming(dy, { duration: CLOSE_DURATION_MS, easing: closeEase });
        scale.value = withTiming(
          COLLAPSED_SCALE,
          { duration: CLOSE_DURATION_MS, easing: closeEase },
          (finished) => {
            if (finished) {
              runOnJS(finishUnmount)();
            }
          }
        );

        closeTimerRef.current = setTimeout(() => {
          onFlightRef.current?.(false);
          finishUnmount();
        }, CLOSE_DURATION_MS + 40);
      }
    }, [visible, animationsEnabled, tx, ty, scale, panelOpacity, scrimOpacity]);

    const handleRootLayout = (e: LayoutChangeEvent) => {
      const { width, height } = e.nativeEvent.layout;
      if (width > 0 && height > 0) {
        rootSizeRef.current = { width, height };
        if (Math.abs(height - rootH) > 4) {
          setRootH(height);
        }
      }
    };

    const scrimStyle = useAnimatedStyle(() => ({
      opacity: scrimOpacity.value,
    }));

    const panelStyle = useAnimatedStyle(() => ({
      opacity: panelOpacity.value,
      transform: [
        { translateX: tx.value },
        { translateY: ty.value },
        { scale: scale.value },
      ],
    }));

    const cardHeight = Math.min(Math.round(rootH * 0.8), 640);

    return (
      <OverlayPortal active={mounted} zIndex={125}>
        <View
          onLayout={handleRootLayout}
          style={[
            styles.root,
            {
              paddingTop: Math.max(insets.top + 12, 20),
              paddingBottom: Math.max(insets.bottom + 14, 20),
            },
          ]}
          pointerEvents={visible ? 'auto' : 'none'}
        >
          {/* Full-screen dimmed backdrop covering entire screen including behind Bottom Nav */}
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: theme.scrim },
              scrimStyle,
            ]}
          >
            <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
          </Animated.View>

          {/* Clean Surface Popup Card morphing directly from/to the tapped 3D folder */}
          <Animated.View
            renderToHardwareTextureAndroid
            style={[
              styles.panel,
              panelStyle,
              {
                height: cardHeight,
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
            ]}
          >
            {children}
          </Animated.View>
        </View>
      </OverlayPortal>
    );
  }
);

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  panel: {
    width: '100%',
    maxWidth: 540,
    borderRadius: 24,
    borderWidth: 1,
    overflow: 'hidden',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.24,
    shadowRadius: 24,
  },
});
