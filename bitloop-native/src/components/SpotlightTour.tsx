import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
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
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { OverlayPortal } from '../context/OverlayPortalContext';
import { useTheme } from '../context/ThemeContext';
import { AppStrings } from '../l10n/strings';
import { triggerNativeHaptic } from '../services/audioService';
import { AppText } from './AppText';
import { TactilePressable } from './TactileButton';

export interface NativeTourTargetRect {
  left: number;
  top: number;
  width: number;
  height: number;
  isPill?: boolean;
}

export interface NativeSpotlightStep {
  targetId: string;
  title: string;
  description: string;
}

interface SpotlightTourProps {
  visible: boolean;
  steps: NativeSpotlightStep[];
  measureTarget: (targetId: string) => Promise<NativeTourTargetRect | null>;
  strings: AppStrings;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

interface ComputedCutout {
  left: number;
  top: number;
  width: number;
  height: number;
  radius: number;
  isPill: boolean;
}

const PAD = 8;
const STEP_DIP_MS = 80;
const STEP_REVEAL_MS = 140;

/**
 * Builds a single static even-odd SVG path string: full-screen outer rect minus an exact
 * rounded inner cutout matching the highlight ring (computed once per step, 0% CPU per-frame morphing).
 */
function buildRoundedCutoutPath(
  outerW: number,
  outerH: number,
  x: number,
  y: number,
  rw: number,
  rh: number,
  radius: number
): string {
  const r = Math.max(0, Math.min(radius, rw / 2, rh / 2));
  const x2 = x + rw;
  const y2 = y + rh;
  return (
    `M0 0H${outerW}V${outerH}H0Z ` +
    `M${x + r} ${y}` +
    `H${x2 - r}` +
    `Q${x2} ${y} ${x2} ${y + r}` +
    `V${y2 - r}` +
    `Q${x2} ${y2} ${x2 - r} ${y2}` +
    `H${x + r}` +
    `Q${x} ${y2} ${x} ${y2 - r}` +
    `V${y + r}` +
    `Q${x} ${y} ${x + r} ${y}Z`
  );
}

/**
 * Lightweight 60fps 6-step Spotlight Guided Tour (`1/6` to `6/6`):
 * - Static `<Path fillRule="evenodd">` for perfectly rounded cutout corners (ZERO `<Mask>`,
 *   ZERO per-frame SVG `d` morphing, ZERO animated layout props).
 * - Pre-measures and caches all 6 target rects once on open so `Lanjut`/`Kembali` never stalls.
 * - Step transitions run strictly on the GPU: `opacity: 1 -> 0.15` (80ms) -> swap static cutout
 *   & ring once -> `opacity: 0.15 -> 1` + micro `translateY` (140ms, `Easing.out(Easing.cubic)`).
 */
export const SpotlightTour: React.FC<SpotlightTourProps> = React.memo(
  ({
    visible,
    steps,
    measureTarget,
    strings,
    hapticsEnabled,
    animationsEnabled,
    onComplete,
    onSkip,
  }) => {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();
    const { width: winW, height: winH } = useWindowDimensions();

    const [mounted, setMounted] = useState(visible);
    const mountedRef = useRef(visible);
    const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const stepTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const [overlaySize, setOverlaySize] = useState({ width: winW, height: winH });
    const [stepIndex, setStepIndex] = useState(0);
    const [cardHeight, setCardHeight] = useState(192);
    const [cachedRects, setCachedRects] = useState<Record<string, NativeTourTargetRect | null>>({});

    const wasVisibleRef = useRef(visible);
    const pendingStepRef = useRef<number | null>(null);

    // Strictly GPU-only shared values (zero animated width/height/top/left/SVG path)
    const overlayOpacity = useSharedValue(0);
    const stepOpacity = useSharedValue(1);
    const cardShiftY = useSharedValue(0);

    const finishUnmount = useCallback(() => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      if (stepTimerRef.current) {
        clearTimeout(stepTimerRef.current);
        stepTimerRef.current = null;
      }
      pendingStepRef.current = null;
      mountedRef.current = false;
      setMounted(false);
      setStepIndex(0);
      setCachedRects({});
    }, []);

    // Synchronous reset before first frame of a fresh open so step 6/6 never flashes
    const isFreshOpen = visible && !wasVisibleRef.current;
    if (isFreshOpen && stepIndex !== 0) {
      setStepIndex(0);
    }
    const effectiveStepIndex = isFreshOpen ? 0 : stepIndex;

    const overlayW = overlaySize.width || winW;
    const overlayH = overlaySize.height || winH;

    useEffect(() => {
      return () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        if (stepTimerRef.current) clearTimeout(stepTimerRef.current);
        cancelAnimation(overlayOpacity);
        cancelAnimation(stepOpacity);
        cancelAnimation(cardShiftY);
      };
    }, [overlayOpacity, stepOpacity, cardShiftY]);

    // Open/close fade + pre-measure all 6 targets once on open
    useEffect(() => {
      wasVisibleRef.current = visible;
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      if (stepTimerRef.current) {
        clearTimeout(stepTimerRef.current);
        stepTimerRef.current = null;
      }
      cancelAnimation(overlayOpacity);
      cancelAnimation(stepOpacity);
      cancelAnimation(cardShiftY);

      if (visible) {
        if (!mountedRef.current) {
          mountedRef.current = true;
          setMounted(true);
        }
        pendingStepRef.current = null;
        setStepIndex(0);
        stepOpacity.value = 1;
        cardShiftY.value = 0;
        overlayOpacity.value = 0;
        overlayOpacity.value = animationsEnabled
          ? withTiming(1, { duration: 180, easing: Easing.out(Easing.cubic) })
          : 1;

        let alive = true;
        const raf = requestAnimationFrame(() => {
          void Promise.all(
            steps.map(async (s) => [s.targetId, await measureTarget(s.targetId)] as const)
          ).then((pairs) => {
            if (!alive) return;
            const nextMap: Record<string, NativeTourTargetRect | null> = {};
            for (const [id, rect] of pairs) {
              nextMap[id] = rect;
            }
            setCachedRects(nextMap);
          });
        });

        return () => {
          alive = false;
          cancelAnimationFrame(raf);
        };
      } else if (mountedRef.current) {
        if (animationsEnabled) {
          overlayOpacity.value = withTiming(
            0,
            { duration: 150, easing: Easing.in(Easing.quad) },
            (finished) => {
              if (finished) runOnJS(finishUnmount)();
            }
          );
          closeTimerRef.current = setTimeout(finishUnmount, 190);
        } else {
          overlayOpacity.value = 0;
          finishUnmount();
        }
      }
    }, [
      visible,
      steps,
      measureTarget,
      animationsEnabled,
      overlayOpacity,
      stepOpacity,
      cardShiftY,
      finishUnmount,
    ]);

    const commitStepSwap = useCallback(
      (nextIdx: number) => {
        if (stepTimerRef.current) {
          clearTimeout(stepTimerRef.current);
          stepTimerRef.current = null;
        }
        pendingStepRef.current = null;
        setStepIndex(nextIdx);
        if (!animationsEnabled) {
          stepOpacity.value = 1;
          cardShiftY.value = 0;
          return;
        }
        cardShiftY.value = 8;
        stepOpacity.value = withTiming(1, {
          duration: STEP_REVEAL_MS,
          easing: Easing.out(Easing.cubic),
        });
        cardShiftY.value = withTiming(0, {
          duration: STEP_REVEAL_MS,
          easing: Easing.out(Easing.cubic),
        });
      },
      [animationsEnabled, stepOpacity, cardShiftY]
    );

    const transitionToStep = useCallback(
      (nextIdx: number) => {
        if (stepTimerRef.current) {
          clearTimeout(stepTimerRef.current);
          stepTimerRef.current = null;
        }
        cancelAnimation(stepOpacity);
        cancelAnimation(cardShiftY);

        if (!animationsEnabled) {
          commitStepSwap(nextIdx);
          return;
        }

        pendingStepRef.current = nextIdx;
        cardShiftY.value = withTiming(-4, { duration: STEP_DIP_MS, easing: Easing.in(Easing.quad) });
        stepOpacity.value = withTiming(
          0.15,
          { duration: STEP_DIP_MS, easing: Easing.in(Easing.quad) },
          (finished) => {
            if (finished) {
              runOnJS(commitStepSwap)(nextIdx);
            }
          }
        );
        stepTimerRef.current = setTimeout(() => {
          if (pendingStepRef.current === nextIdx) {
            commitStepSwap(nextIdx);
          }
        }, STEP_DIP_MS + 45);
      },
      [animationsEnabled, stepOpacity, cardShiftY, commitStepSwap]
    );

    const currentStep = steps[effectiveStepIndex];
    const isLastStep = effectiveStepIndex >= steps.length - 1;
    const rawRect = currentStep ? cachedRects[currentStep.targetId] ?? null : null;

    const cutout = useMemo<ComputedCutout | null>(() => {
      if (!rawRect || rawRect.width <= 0 || rawRect.height <= 0) return null;
      const padX = rawRect.isPill ? 7 : PAD;
      const padY = rawRect.isPill ? 7 : PAD;
      const desiredW = rawRect.width + padX * 2;
      const desiredH = rawRect.height + padY * 2;

      const left = Math.max(4, Math.min(overlayW - desiredW - 4, rawRect.left - padX));
      const top = Math.max(4, Math.min(overlayH - desiredH - 4, rawRect.top - padY));
      const width = Math.min(overlayW - 8, desiredW);
      const height = Math.min(overlayH - 8, desiredH);
      const radius = rawRect.isPill ? Math.round(height / 2) : 16;

      return { left, top, width, height, radius, isPill: Boolean(rawRect.isPill) };
    }, [rawRect, overlayW, overlayH]);

    // Static rounded even-odd SVG path string (computed ONCE per step, zero per-frame morphing)
    const staticCutoutPathD = useMemo(() => {
      if (!cutout) return null;
      return buildRoundedCutoutPath(
        overlayW,
        overlayH,
        cutout.left,
        cutout.top,
        cutout.width,
        cutout.height,
        cutout.radius
      );
    }, [cutout, overlayW, overlayH]);

    const cardTopY = useMemo(() => {
      const topSafeY = Math.max(insets.top + 18, 36);
      if (!cutout) return topSafeY;
      const targetCenterY = cutout.top + cutout.height / 2;
      const placeCardAtTop = Boolean(cutout.isPill || targetCenterY > overlayH * 0.5);
      const bottomSafeY = Math.max(
        topSafeY,
        overlayH - Math.max(insets.bottom + 94, 108) - cardHeight
      );
      return placeCardAtTop ? topSafeY : bottomSafeY;
    }, [cutout, overlayH, insets.top, insets.bottom, cardHeight]);

    const handleOverlayLayout = useCallback((e: LayoutChangeEvent) => {
      const { width, height } = e.nativeEvent.layout;
      if (width > 0 && height > 0) {
        setOverlaySize((prev) =>
          Math.abs(width - prev.width) > 2 || Math.abs(height - prev.height) > 2
            ? { width, height }
            : prev
        );
      }
    }, []);

    const handleCardLayout = useCallback((e: LayoutChangeEvent) => {
      const h = Math.round(e.nativeEvent.layout.height);
      if (h > 40) {
        setCardHeight((prev) => (Math.abs(h - prev) > 4 ? h : prev));
      }
    }, []);

    const rootFadeStyle = useAnimatedStyle(() => ({
      opacity: overlayOpacity.value,
    }));

    const spotlightStepStyle = useAnimatedStyle(() => ({
      opacity: stepOpacity.value,
    }));

    const cardAnimStyle = useAnimatedStyle(() => ({
      opacity: stepOpacity.value,
      transform: [{ translateY: cardShiftY.value }],
    }));

    if (!mounted || !currentStep) return null;

    return (
      <OverlayPortal active={mounted} zIndex={140}>
        <Animated.View
          onLayout={handleOverlayLayout}
          style={[styles.overlayRoot, rootFadeStyle]}
          pointerEvents={visible ? 'auto' : 'none'}
        >
          {/* Tap anywhere outside card to skip */}
          <Pressable style={StyleSheet.absoluteFill} onPress={onSkip} />

          {/* Static Rounded SVG Cutout Overlay + Highlight Ring (100% GPU opacity swap, 0% CPU path morphing) */}
          <Animated.View
            pointerEvents="none"
            style={[StyleSheet.absoluteFill, spotlightStepStyle]}
          >
            {cutout && staticCutoutPathD ? (
              <>
                <Svg
                  width={overlayW}
                  height={overlayH}
                  style={StyleSheet.absoluteFill}
                  pointerEvents="none"
                >
                  <Path
                    d={staticCutoutPathD}
                    fill="rgba(8, 6, 8, 0.72)"
                    fillRule="evenodd"
                  />
                </Svg>

                <View
                  pointerEvents="none"
                  style={[
                    styles.highlightRing,
                    {
                      borderColor: theme.accent,
                      left: cutout.left,
                      top: cutout.top,
                      width: cutout.width,
                      height: cutout.height,
                      borderRadius: cutout.radius,
                    },
                  ]}
                />
              </>
            ) : (
              <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.fullScrim]} />
            )}
          </Animated.View>

          {/* Tooltip Card positioned cleanly with GPU-only opacity + translateY */}
          <Animated.View
            onLayout={handleCardLayout}
            style={[
              styles.card,
              {
                top: cardTopY,
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
              cardAnimStyle,
            ]}
          >
            <View style={styles.counterRow}>
              <AppText weight="bold" tabular style={[styles.counterText, { color: theme.accent }]}>
                {effectiveStepIndex + 1}/{steps.length}
              </AppText>
              <View style={styles.dotsRow}>
                {steps.map((s, idx) => (
                  <View
                    key={s.targetId}
                    style={[
                      styles.stepDot,
                      {
                        width: idx === effectiveStepIndex ? 16 : 6,
                        backgroundColor: idx === effectiveStepIndex ? theme.accent : theme.border,
                      },
                    ]}
                  />
                ))}
              </View>
            </View>

            <View>
              <AppText weight="bold" style={[styles.title, { color: theme.text }]}>
                {currentStep.title}
              </AppText>
              <AppText weight="regular" style={[styles.desc, { color: theme.textMuted }]}>
                {currentStep.description}
              </AppText>
            </View>

            <View style={styles.actionsRow}>
              <Pressable
                onPress={() => {
                  onSkip();
                  if (hapticsEnabled) {
                    queueMicrotask(() => void triggerNativeHaptic('selection', true));
                  }
                }}
                style={styles.skipBtn}
              >
                <AppText weight="semiBold" style={[styles.skipText, { color: theme.textMuted }]}>
                  {strings.tourSkip}
                </AppText>
              </Pressable>

              <View style={styles.rightBtns}>
                {effectiveStepIndex > 0 && (
                  <TactilePressable
                    onPress={() => {
                      transitionToStep(Math.max(0, effectiveStepIndex - 1));
                      if (hapticsEnabled) {
                        queueMicrotask(() => void triggerNativeHaptic('selection', true));
                      }
                    }}
                    style={[
                      styles.backBtn,
                      { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
                    ]}
                  >
                    <AppText weight="semiBold" style={[styles.btnLabel, { color: theme.text }]}>
                      {strings.tourBack}
                    </AppText>
                  </TactilePressable>
                )}

                <TactilePressable
                  onPress={() => {
                    if (isLastStep) {
                      onComplete();
                    } else {
                      transitionToStep(Math.min(steps.length - 1, effectiveStepIndex + 1));
                    }
                    if (hapticsEnabled) {
                      queueMicrotask(() => void triggerNativeHaptic('tap', true));
                    }
                  }}
                  style={[
                    styles.nextBtn,
                    { backgroundColor: theme.accent, borderColor: theme.accentDepth },
                  ]}
                >
                  <AppText weight="bold" style={[styles.btnLabel, { color: theme.onAccent }]}>
                    {isLastStep ? strings.tourFinish : strings.tourNext}
                  </AppText>
                </TactilePressable>
              </View>
            </View>
          </Animated.View>
        </Animated.View>
      </OverlayPortal>
    );
  }
);

const styles = StyleSheet.create({
  overlayRoot: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 100,
    elevation: 24,
  },
  fullScrim: {
    backgroundColor: 'rgba(8, 6, 8, 0.72)',
  },
  highlightRing: {
    position: 'absolute',
    borderWidth: 2,
  },
  card: {
    position: 'absolute',
    left: 16,
    right: 16,
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.22,
    shadowRadius: 16,
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  counterText: { fontSize: 12 },
  dotsRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  stepDot: { height: 6, borderRadius: 999 },
  title: { fontSize: 16, lineHeight: 22, marginTop: 10 },
  desc: { fontSize: 13.5, lineHeight: 20, marginTop: 6 },
  actionsRow: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  skipBtn: {
    minHeight: 42,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  skipText: { fontSize: 13.5 },
  rightBtns: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  backBtn: {
    minHeight: 42,
    paddingHorizontal: 15,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtn: {
    minHeight: 42,
    paddingHorizontal: 18,
    borderRadius: 999,
    borderWidth: 1,
    borderBottomWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnLabel: { fontSize: 13.5 },
});
