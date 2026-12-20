import React, { useEffect, useRef, useState } from 'react';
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
  useAnimatedProps,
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

const AnimatedPath = Animated.createAnimatedComponent(Path);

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

const PAD = 8;
const GLIDE_MS = 280;
const CARD_GLIDE_MS = 260;

/**
 * Builds an even-odd SVG path string: outer full-screen rect minus an exact rounded
 * inner cutout matching the highlight ring's (x, y, width, height, radius) on the UI thread.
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
  'worklet';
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
 * Smooth GPU-gliding 6-step Spotlight Guided Tour (`1/6` to `6/6`):
 * - Single lightweight SVG `<Path fillRule="evenodd">` cutout driven via Reanimated
 *   `useAnimatedProps` so the dark mask matches the rounded accent border at all 4 corners
 *   with ZERO sharp 90-degree corners poking out.
 * - Uses the overlay root's REAL `onLayout` dimensions so bottom targets (`5/6` & `6/6`)
 *   align cleanly with full padding.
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
    const [overlaySize, setOverlaySize] = useState({ width: winW, height: winH });
    const [stepIndex, setStepIndex] = useState(0);
    const [hasTarget, setHasTarget] = useState(false);
    const [cardHeight, setCardHeight] = useState(192);
    const hasInitializedRectRef = useRef(false);
    const hasInitializedCardRef = useRef(false);
    const wasVisibleRef = useRef(visible);

    const finishUnmount = () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      mountedRef.current = false;
      setMounted(false);
      setStepIndex(0);
      setHasTarget(false);
      hasInitializedRectRef.current = false;
      hasInitializedCardRef.current = false;
    };

    // Synchronous reset before first frame of a fresh open so step 6/6 NEVER flashes
    const isFreshOpen = visible && !wasVisibleRef.current;
    if (isFreshOpen && stepIndex !== 0) {
      setStepIndex(0);
    }
    const effectiveStepIndex = isFreshOpen ? 0 : stepIndex;

    const overlayW = overlaySize.width || winW;
    const overlayH = overlaySize.height || winH;

    // UI-thread shared values for continuous spotlight cutout glide & morph
    const overlayOpacity = useSharedValue(0);
    const cutLeft = useSharedValue(16);
    const cutTop = useSharedValue(120);
    const cutW = useSharedValue(Math.max(120, winW - 32));
    const cutH = useSharedValue(80);
    const cutRadius = useSharedValue(16);

    // Continuous tooltip card vertical glide + subtle inner copy fade
    const cardY = useSharedValue(Math.max(insets.top + 18, 36));
    const textOpacity = useSharedValue(1);

    useEffect(() => {
      return () => {
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        cancelAnimation(overlayOpacity);
      };
    }, [overlayOpacity]);

    useEffect(() => {
      wasVisibleRef.current = visible;
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      cancelAnimation(overlayOpacity);

      if (visible) {
        if (!mountedRef.current) {
          mountedRef.current = true;
          setMounted(true);
        }
        setStepIndex(0);
        setHasTarget(false);
        hasInitializedRectRef.current = false;
        hasInitializedCardRef.current = false;
        overlayOpacity.value = 0;
        overlayOpacity.value = animationsEnabled
          ? withTiming(1, { duration: 180, easing: Easing.out(Easing.cubic) })
          : 1;
      } else if (mountedRef.current) {
        // Smooth fade-out before unmounting (never snap-disappear on Lewati/Selesai)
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
    }, [visible, animationsEnabled, overlayOpacity]);

    const currentStep = steps[effectiveStepIndex];
    const isLastStep = effectiveStepIndex >= steps.length - 1;

    useEffect(() => {
      if (!visible) return;
      if (!animationsEnabled) {
        textOpacity.value = 1;
        return;
      }
      textOpacity.value = 0.25;
      textOpacity.value = withTiming(1, {
        duration: 120,
        easing: Easing.out(Easing.quad),
      });
    }, [visible, effectiveStepIndex, animationsEnabled, textOpacity]);

    useEffect(() => {
      if (!visible || !currentStep) return;
      let active = true;

      const raf = requestAnimationFrame(() => {
        void measureTarget(currentStep.targetId).then((r) => {
          if (!active) return;

          if (r && r.width > 0 && r.height > 0) {
            const padX = r.isPill ? 7 : PAD;
            const padY = r.isPill ? 7 : PAD;
            const desiredW = r.width + padX * 2;
            const desiredH = r.height + padY * 2;

            const nextLeft = Math.max(4, Math.min(overlayW - desiredW - 4, r.left - padX));
            const nextTop = Math.max(4, Math.min(overlayH - desiredH - 4, r.top - padY));
            const nextW = Math.min(overlayW - 8, desiredW);
            const nextH = Math.min(overlayH - 8, desiredH);
            const nextRadius = r.isPill ? Math.round(nextH / 2) : 16;

            const shouldAnimateCutout = animationsEnabled && hasInitializedRectRef.current;
            hasInitializedRectRef.current = true;
            setHasTarget(true);

            if (shouldAnimateCutout) {
              const cfg = { duration: GLIDE_MS, easing: Easing.out(Easing.cubic) };
              cutLeft.value = withTiming(nextLeft, cfg);
              cutTop.value = withTiming(nextTop, cfg);
              cutW.value = withTiming(nextW, cfg);
              cutH.value = withTiming(nextH, cfg);
              cutRadius.value = withTiming(nextRadius, cfg);
            } else {
              cutLeft.value = nextLeft;
              cutTop.value = nextTop;
              cutW.value = nextW;
              cutH.value = nextH;
              cutRadius.value = nextRadius;
            }

            const targetCenterY = nextTop + nextH / 2;
            const placeCardAtTop = Boolean(r.isPill || targetCenterY > overlayH * 0.5);
            const topSafeY = Math.max(insets.top + 18, 36);
            const bottomSafeY = Math.max(
              topSafeY,
              overlayH - Math.max(insets.bottom + 94, 108) - cardHeight
            );
            const nextCardY = placeCardAtTop ? topSafeY : bottomSafeY;

            const shouldAnimateCard = animationsEnabled && hasInitializedCardRef.current;
            hasInitializedCardRef.current = true;
            if (shouldAnimateCard) {
              cardY.value = withTiming(nextCardY, {
                duration: CARD_GLIDE_MS,
                easing: Easing.out(Easing.cubic),
              });
            } else {
              cardY.value = nextCardY;
            }
          } else {
            const topSafeY = Math.max(insets.top + 18, 36);
            if (!hasInitializedCardRef.current) {
              hasInitializedCardRef.current = true;
              cardY.value = topSafeY;
            }
          }
        });
      });

      return () => {
        active = false;
        cancelAnimationFrame(raf);
      };
    }, [
      visible,
      currentStep,
      effectiveStepIndex,
      measureTarget,
      animationsEnabled,
      overlayW,
      overlayH,
      insets.top,
      insets.bottom,
      cardHeight,
      cutLeft,
      cutTop,
      cutW,
      cutH,
      cutRadius,
      cardY,
    ]);

    const handleOverlayLayout = (e: LayoutChangeEvent) => {
      const { width, height } = e.nativeEvent.layout;
      if (width > 0 && height > 0) {
        if (Math.abs(width - overlaySize.width) > 2 || Math.abs(height - overlaySize.height) > 2) {
          setOverlaySize({ width, height });
        }
      }
    };

    const handleCardLayout = (e: LayoutChangeEvent) => {
      const h = Math.round(e.nativeEvent.layout.height);
      if (h > 40 && Math.abs(h - cardHeight) > 4) {
        setCardHeight(h);
      }
    };

    const rootFadeStyle = useAnimatedStyle(() => ({
      opacity: overlayOpacity.value,
    }));

    const animatedCutoutProps = useAnimatedProps(() => ({
      d: buildRoundedCutoutPath(
        overlayW,
        overlayH,
        cutLeft.value,
        cutTop.value,
        cutW.value,
        cutH.value,
        cutRadius.value
      ),
    }));

    const ringStyle = useAnimatedStyle(() => ({
      left: cutLeft.value,
      top: cutTop.value,
      width: cutW.value,
      height: cutH.value,
      borderRadius: cutRadius.value,
    }));

    const cardPositionStyle = useAnimatedStyle(() => ({
      transform: [{ translateY: cardY.value }],
    }));

    const textFadeStyle = useAnimatedStyle(() => ({
      opacity: textOpacity.value,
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

          {/* Single GPU-Smooth Rounded SVG Cutout Overlay (zero 90-degree corners) */}
          {hasTarget ? (
            <>
              <Svg
                width={overlayW}
                height={overlayH}
                style={StyleSheet.absoluteFill}
                pointerEvents="none"
              >
                <AnimatedPath
                  animatedProps={animatedCutoutProps}
                  fill="rgba(8, 6, 8, 0.72)"
                  fillRule="evenodd"
                />
              </Svg>

              <Animated.View
                pointerEvents="none"
                style={[
                  styles.highlightRing,
                  { borderColor: theme.accent },
                  ringStyle,
                ]}
              />
            </>
          ) : (
            <View pointerEvents="none" style={[StyleSheet.absoluteFill, styles.fullScrim]} />
          )}

          {/* Continuously Mounted Tooltip Card */}
          <Animated.View
            onLayout={handleCardLayout}
            style={[
              styles.card,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
              cardPositionStyle,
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

            <Animated.View style={textFadeStyle}>
              <AppText weight="bold" style={[styles.title, { color: theme.text }]}>
                {currentStep.title}
              </AppText>
              <AppText weight="regular" style={[styles.desc, { color: theme.textMuted }]}>
                {currentStep.description}
              </AppText>
            </Animated.View>

            <View style={styles.actionsRow}>
              <Pressable
                onPress={() => {
                  setStepIndex(0);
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
                      setStepIndex((i) => Math.max(0, i - 1));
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
                      setStepIndex(0);
                      onComplete();
                    } else {
                      setStepIndex((i) => Math.min(steps.length - 1, i + 1));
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
    top: 0,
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
