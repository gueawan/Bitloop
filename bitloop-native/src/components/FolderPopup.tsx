import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BackHandler,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import Animated, {
  cancelAnimation,
  runOnJS,
  useAnimatedReaction,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OverlayPortal, useOverlayPortal } from '../context/OverlayPortalContext';
import { useTheme } from '../context/ThemeContext';
import { playNativeSfxAuto } from '../services/audioService';
import { haptics } from '../services/hapticService';
import {
  computeFolderSlotGeometry,
  evaluateFolderFlightFrame,
  FOLDER_CLOSE_SPRING,
  FOLDER_OPEN_SPRING,
  FOLDER_OPEN_STAGGER_MS,
  FOLDER_TOUCHDOWN_THRESHOLD,
} from '../utils/folderMotion';

export interface NativeOriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface FolderPopupProps {
  visible: boolean;
  variant?: 'courses' | 'syntax';
  originRect: NativeOriginRect | null;
  animationsEnabled?: boolean;
  onFlightStateChange?: (ejected: boolean) => void;
  onClose: () => void;
  children: React.ReactNode;
}

const POCKET_LIP_Y_RATIO = 0.4;
const POCKET_CLIP_RELEASE_U = 0.26;

/**
 * Clean single-element GPU-only Folder Popup (`Daftar Kursus` & `Ringkasan Sintaks`):
 * - Uses the exact full-screen `rootSize` from `OverlayPortalContext` so the paper emerges
 *   strictly from the 48x48 `FolderIcon3D` mouth on Frame 0 (never hovering over the label).
 * - Wraps the flying card in an exact pocket-lip clip layer (`bottom: rootH - folderLipY` while
 *   `u < 0.26`, `bottom: 0` once `u >= 0.26`) so the paper emerges cleanly from BEHIND the
 *   front flap and tucks back BEHIND it with ZERO piercing and ZERO duplicate folder icon.
 * - Crossfades inner content cleanly to `opacity: 0` while small so ONLY a solid blank paper
 *   sheet travels into/out of the folder pocket.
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
    const { rootSize } = useOverlayPortal();

    const [mounted, setMounted] = useState(visible);
    const mountedRef = useRef(visible);
    const savedOriginRef = useRef<NativeOriginRect | null>(originRect);

    const onFlightRef = useRef(onFlightStateChange);
    onFlightRef.current = onFlightStateChange;
    const touchdownFiredRef = useRef(false);
    const closeSafetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const rafRef = useRef<number | null>(null);

    if (visible && originRect && originRect.width > 0 && originRect.height > 0) {
      savedOriginRef.current = originRect;
    }

    const progress = useSharedValue(0);
    const isClosingSv = useSharedValue(false);
    const geomDx = useSharedValue(0);
    const geomDy = useSharedValue(20);
    const geomSx = useSharedValue(0.08);
    const geomSy = useSharedValue(0.04);
    const geomHasOrigin = useSharedValue(false);
    const isCompactSv = useSharedValue(rootSize.width < 640);
    const pocketClipBottomSv = useSharedValue(0);

    const padTop = Math.max(insets.top + 12, 20);
    const padBottom = Math.max(insets.bottom + 14, 20);
    const cardHeight = Math.min(Math.round(rootSize.height * 0.8), 640);

    const syncGeometry = useCallback(() => {
      const rw = rootSize.width;
      const rh = rootSize.height;
      const panelW = Math.min(rw - 28, 540);
      const panelH = Math.min(Math.round(rh * 0.8), 640);
      const panelLeft = (rw - panelW) * 0.5;
      const availH = rh - padTop - padBottom;
      const panelTop = padTop + (availH - panelH) * 0.5;

      const geom = computeFolderSlotGeometry(savedOriginRef.current, {
        left: panelLeft,
        top: panelTop,
        width: panelW,
        height: panelH,
      });

      geomDx.value = geom.dx;
      geomDy.value = geom.dy;
      geomSx.value = geom.sx;
      geomSy.value = geom.sy;
      geomHasOrigin.value = geom.hasOrigin;
      isCompactSv.value = rw < 640;

      const orig = savedOriginRef.current;
      if (geom.hasOrigin && orig) {
        const folderLipY = orig.top + orig.height * POCKET_LIP_Y_RATIO;
        pocketClipBottomSv.value = Math.max(0, rh - folderLipY);
      } else {
        pocketClipBottomSv.value = 0;
      }
    }, [rootSize.width, rootSize.height, padTop, padBottom, geomDx, geomDy, geomSx, geomSy, geomHasOrigin, isCompactSv, pocketClipBottomSv]);

    const fireTouchdown = useCallback(() => {
      if (touchdownFiredRef.current) return;
      touchdownFiredRef.current = true;
      onFlightRef.current?.(false);
    }, []);

    const finishUnmount = useCallback(() => {
      if (closeSafetyTimerRef.current) {
        clearTimeout(closeSafetyTimerRef.current);
        closeSafetyTimerRef.current = null;
      }
      fireTouchdown();
      mountedRef.current = false;
      setMounted(false);
    }, [fireTouchdown]);

    useAnimatedReaction(
      () => isClosingSv.value && progress.value <= FOLDER_TOUCHDOWN_THRESHOLD,
      (hitTouchdown, prevHit) => {
        if (hitTouchdown && !prevHit) {
          runOnJS(fireTouchdown)();
        }
      },
      [fireTouchdown]
    );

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
        if (closeSafetyTimerRef.current) clearTimeout(closeSafetyTimerRef.current);
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        cancelAnimation(progress);
      };
    }, [progress]);

    useEffect(() => {
      if (closeSafetyTimerRef.current) {
        clearTimeout(closeSafetyTimerRef.current);
        closeSafetyTimerRef.current = null;
      }
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      cancelAnimation(progress);

      if (visible) {
        playNativeSfxAuto('folderOpen');
        haptics.folderOpen();
        touchdownFiredRef.current = false;
        onFlightRef.current?.(true);
        syncGeometry();
        isClosingSv.value = false;

        if (!mountedRef.current) {
          mountedRef.current = true;
          setMounted(true);
          progress.value = 0;
        }

        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          if (!animationsEnabled) {
            progress.value = withTiming(1, { duration: 120 });
            return;
          }
          const stagger = progress.value < 0.05 ? FOLDER_OPEN_STAGGER_MS : 0;
          progress.value = withDelay(stagger, withSpring(1, FOLDER_OPEN_SPRING));
        });
      } else if (mountedRef.current) {
        playNativeSfxAuto('folderClose');
        haptics.folderClose();
        syncGeometry();
        isClosingSv.value = true;

        if (!animationsEnabled) {
          progress.value = 0;
          finishUnmount();
          return;
        }

        progress.value = withSpring(0, FOLDER_CLOSE_SPRING, (finished) => {
          if (finished) {
            runOnJS(finishUnmount)();
          }
        });

        closeSafetyTimerRef.current = setTimeout(finishUnmount, 520);
      }
    }, [visible, animationsEnabled, progress, isClosingSv, syncGeometry, finishUnmount]);

    const scrimStyle = useAnimatedStyle(() => {
      const frame = evaluateFolderFlightFrame(
        progress.value,
        geomDx.value,
        geomDy.value,
        geomSx.value,
        geomSy.value,
        geomHasOrigin.value,
        isClosingSv.value,
        isCompactSv.value
      );
      return { opacity: frame.scrimOpacity };
    });

    const panelStyle = useAnimatedStyle(() => {
      const frame = evaluateFolderFlightFrame(
        progress.value,
        geomDx.value,
        geomDy.value,
        geomSx.value,
        geomSy.value,
        geomHasOrigin.value,
        isClosingSv.value,
        isCompactSv.value
      );
      return {
        opacity: frame.panelOpacity,
        transform: [
          { translateX: frame.tx },
          { translateY: frame.ty },
          { scaleX: frame.scaleX },
          { scaleY: frame.scaleY },
        ],
      };
    });

    const contentStyle = useAnimatedStyle(() => {
      const frame = evaluateFolderFlightFrame(
        progress.value,
        geomDx.value,
        geomDy.value,
        geomSx.value,
        geomSy.value,
        geomHasOrigin.value,
        isClosingSv.value,
        isCompactSv.value
      );
      return { opacity: frame.contentOpacity };
    });

    const pocketClipStyle = useAnimatedStyle(() => {
      const clipActive = geomHasOrigin.value && progress.value < POCKET_CLIP_RELEASE_U;
      return {
        bottom: clipActive ? pocketClipBottomSv.value : 0,
      };
    });

    const paperLayerStyle = useAnimatedStyle(() => {
      const frame = evaluateFolderFlightFrame(
        progress.value,
        geomDx.value,
        geomDy.value,
        geomSx.value,
        geomSy.value,
        geomHasOrigin.value,
        isClosingSv.value,
        isCompactSv.value
      );
      return { opacity: frame.paperOpacity };
    });

    return (
      <OverlayPortal active={mounted} zIndex={210}>
        <View
          style={styles.root}
          pointerEvents={visible ? 'auto' : 'none'}
        >
          {/* Full-screen dimmed backdrop cleanly covering the Bottom Navigation bar */}
          <Animated.View
            style={[
              StyleSheet.absoluteFill,
              styles.backdrop,
              scrimStyle,
            ]}
          >
            <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
          </Animated.View>

          {/* Pocket-lip clip container: clips strictly at folderLipY while u < 0.26 so paper emerges from / tucks BEHIND the front flap */}
          <Animated.View
            pointerEvents="box-none"
            style={[styles.pocketClipLayer, pocketClipStyle]}
          >
            <View
              pointerEvents="box-none"
              style={[
                styles.panelStage,
                {
                  height: rootSize.height,
                  paddingTop: padTop,
                  paddingBottom: padBottom,
                },
              ]}
            >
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
                <Animated.View style={[styles.contentWrap, contentStyle]}>
                  {children}
                </Animated.View>

                {/* Clean blank paper surface (theme.surface) while small so text never shrinks into a sticker */}
                <Animated.View
                  pointerEvents="none"
                  style={[
                    StyleSheet.absoluteFill,
                    styles.paperOverlay,
                    paperLayerStyle,
                    { backgroundColor: theme.surface },
                  ]}
                />
              </Animated.View>
            </View>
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
  },
  pocketClipLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
  },
  panelStage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  backdrop: {
    backgroundColor: 'rgba(8, 10, 14, 0.56)',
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
  contentWrap: {
    flex: 1,
  },
  paperOverlay: {
    borderRadius: 24,
  },
});
