import React, { useCallback, useEffect, useRef } from 'react';
import {
  Dimensions,
  Image,
  NativeModules,
  StyleSheet,
  TurboModuleRegistry,
  UIManager,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

type MaskedViewComponentType = React.ComponentType<{
  style?: unknown;
  pointerEvents?: 'none' | 'box-none' | 'box-only' | 'auto';
  maskElement: React.ReactElement;
  children?: React.ReactNode;
}>;

let cachedMaskedView: MaskedViewComponentType | null | undefined;

function getNativeMaskedView(): MaskedViewComponentType | null {
  if (cachedMaskedView !== undefined) return cachedMaskedView;
  try {
    const hasConfig =
      typeof UIManager?.getViewManagerConfig === 'function' &&
      Boolean(UIManager.getViewManagerConfig('RNCMaskedView'));
    if (!hasConfig) {
      cachedMaskedView = null;
      return null;
    }
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mod = require('@react-native-masked-view/masked-view') as {
      default?: MaskedViewComponentType;
    };
    cachedMaskedView = mod?.default ?? null;
    return cachedMaskedView;
  } catch {
    cachedMaskedView = null;
    return null;
  }
}

export interface ThemeRevealSnapshotSpec {
  id: number;
  presetId: string;
  oldUri: string;
  newUri: string | null;
  x: number;
  y: number;
}

interface ThemeRevealOverlayProps {
  spec: ThemeRevealSnapshotSpec | null;
  onOldCoverPainted: (waveId: number, presetId: string) => void;
  onFinished: (waveId: number) => void;
}

const MASK_BASE_DIAMETER = 96;
const REVEAL_DURATION_MS = 360;
const REVEAL_EASING = Easing.out(Easing.cubic);

/**
 * Checks safely whether BOTH native `RNCMaskedView` and `RNViewShot` (TurboModule or legacy bridge)
 * are linked in this binary. Always `true` in Release APK / Dev Client, safely `false` in Expo Go if unlinked.
 */
export function isNativeCircularRevealAvailable(): boolean {
  try {
    const hasMaskedView = Boolean(getNativeMaskedView());
    const hasTurboViewShot =
      typeof TurboModuleRegistry?.get === 'function' &&
      Boolean(TurboModuleRegistry.get('RNViewShot'));
    const hasLegacyViewShot = Boolean(
      (NativeModules as Record<string, unknown> | undefined)?.RNViewShot
    );
    return hasMaskedView && (hasTurboViewShot || hasLegacyViewShot);
  } catch {
    return false;
  }
}

/**
 * Locked-60fps GPU-Only Circular Theme Reveal (Release APK):
 * - Zero SVG path string re-parsing per frame, zero width/height/borderRadius mutations,
 *   and ZERO React re-renders during the 360ms sweep.
 * - Stage 1: Holds static `oldUri` snapshot full-screen (`fadeDuration={0}`) while the new
 *   theme renders cleanly underneath and captures lightweight `newUri` (`jpg`, `quality: 0.72`).
 * - Stage 2: Reveals `newUri` inside `<MaskedView>` using ONLY a GPU `transform: [{ scale }]`
 *   on a fixed 96x96 circle centered at `(pageX, pageY)` (`0.001 -> maxScale`, `360ms`, `Easing.out(Easing.cubic)`).
 * - Stage 3: Unmounts overlay cleanly to expose the identical live new theme underneath.
 */
export const ThemeRevealOverlay: React.FC<ThemeRevealOverlayProps> = React.memo(
  ({ spec, onOldCoverPainted, onFinished }) => {
    const { width: winW, height: winH } = useWindowDimensions();
    const screenDims = Dimensions.get('screen');
    const fullW = Math.max(winW, screenDims.width);
    const fullH = Math.max(winH, screenDims.height);

    const maskScale = useSharedValue(0.001);

    const onOldPaintedRef = useRef(onOldCoverPainted);
    const onFinishedRef = useRef(onFinished);
    onOldPaintedRef.current = onOldCoverPainted;
    onFinishedRef.current = onFinished;

    const oldNotifiedIdRef = useRef(-1);
    const sweepStartedIdRef = useRef(-1);
    const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const rafRef = useRef<number | null>(null);

    const finishOnJs = useCallback((waveId: number) => {
      onFinishedRef.current(waveId);
    }, []);

    const notifyOldPainted = useCallback((activeSpec: ThemeRevealSnapshotSpec) => {
      if (oldNotifiedIdRef.current === activeSpec.id) return;
      oldNotifiedIdRef.current = activeSpec.id;
      onOldPaintedRef.current(activeSpec.id, activeSpec.presetId);
    }, []);

    const startGpuSweep = useCallback(
      (activeSpec: ThemeRevealSnapshotSpec) => {
        if (!activeSpec.newUri || sweepStartedIdRef.current === activeSpec.id) return;
        sweepStartedIdRef.current = activeSpec.id;

        const cx = Math.max(0, Math.min(fullW, activeSpec.x));
        const cy = Math.max(0, Math.min(fullH, activeSpec.y));
        const maxRadius =
          Math.hypot(Math.max(cx, fullW - cx), Math.max(cy, fullH - cy)) + 40;
        const targetScale = (maxRadius * 2) / MASK_BASE_DIAMETER;

        maskScale.value = 0.001;
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = null;
          maskScale.value = withTiming(
            targetScale,
            { duration: REVEAL_DURATION_MS, easing: REVEAL_EASING },
            (finished) => {
              if (finished) {
                runOnJS(finishOnJs)(activeSpec.id);
              }
            }
          );
        });
      },
      [fullW, fullH, maskScale, finishOnJs]
    );

    useEffect(() => {
      if (safetyTimerRef.current) {
        clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }

      if (!spec) {
        cancelAnimation(maskScale);
        maskScale.value = 0.001;
        return;
      }

      // Reset scale when a brand new wave begins (before newUri arrives)
      if (!spec.newUri) {
        cancelAnimation(maskScale);
        maskScale.value = 0.001;
      }

      const waveId = spec.id;
      const presetId = spec.presetId;
      safetyTimerRef.current = setTimeout(() => {
        if (oldNotifiedIdRef.current !== waveId) {
          onOldPaintedRef.current(waveId, presetId);
        }
        onFinishedRef.current(waveId);
      }, REVEAL_DURATION_MS + 650);

      return () => {
        if (safetyTimerRef.current) {
          clearTimeout(safetyTimerRef.current);
          safetyTimerRef.current = null;
        }
      };
    }, [spec, maskScale]);

    const maskCircleStyle = useAnimatedStyle(() => ({
      transform: [{ scale: maskScale.value }],
    }));

    if (!spec) return null;

    const NativeMaskedView = getNativeMaskedView();
    if (!NativeMaskedView) return null;

    const cx = Math.max(0, Math.min(fullW, spec.x));
    const cy = Math.max(0, Math.min(fullH, spec.y));

    return (
      <View pointerEvents="none" style={styles.host}>
        {/* Bottom layer: static OLD theme snapshot */}
        <Image
          source={{ uri: spec.oldUri }}
          style={styles.snapshotImage}
          resizeMode="cover"
          fadeDuration={0}
          onLoadEnd={() => notifyOldPainted(spec)}
          onError={() => {
            notifyOldPainted(spec);
            onFinishedRef.current(spec.id);
          }}
        />

        {/* Top layer: NEW theme snapshot revealed by pure GPU scale on fixed 96px circle */}
        {spec.newUri ? (
          <NativeMaskedView
            pointerEvents="none"
            style={StyleSheet.absoluteFill}
            maskElement={
              <View style={styles.maskCanvas}>
                <Animated.View
                  style={[
                    styles.maskCircle,
                    {
                      left: cx - MASK_BASE_DIAMETER / 2,
                      top: cy - MASK_BASE_DIAMETER / 2,
                    },
                    maskCircleStyle,
                  ]}
                />
              </View>
            }
          >
            <Image
              source={{ uri: spec.newUri }}
              style={styles.snapshotImage}
              resizeMode="cover"
              fadeDuration={0}
              onLoadEnd={() => startGpuSweep(spec)}
              onError={() => onFinishedRef.current(spec.id)}
            />
          </NativeMaskedView>
        ) : null}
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
  snapshotImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  maskCanvas: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  maskCircle: {
    position: 'absolute',
    width: MASK_BASE_DIAMETER,
    height: MASK_BASE_DIAMETER,
    borderRadius: MASK_BASE_DIAMETER / 2,
    backgroundColor: '#000000',
  },
});
