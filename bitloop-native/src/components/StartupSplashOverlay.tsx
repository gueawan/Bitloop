import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';
import { APP_NAME, APP_SEMVER } from '../l10n/strings';
import { AppLocale } from '../models/types';
import { AppText } from './AppText';
import { BitloopLogoSvg } from './Icons';

interface StartupSplashOverlayProps {
  ready: boolean;
  locale: AppLocale;
  animationsEnabled: boolean;
  onFinished: () => void;
}

/**
 * Lightweight animated `{>_}` Bitloop startup boot splash.
 * Displays during initial storage hydration, SFX preloading, and fast update check,
 * then smoothly dissolves (`opacity: 1 -> 0`, `scale: 1 -> 1.04`) on the UI thread.
 */
export const StartupSplashOverlay: React.FC<StartupSplashOverlayProps> = React.memo(
  ({ ready, locale, animationsEnabled, onFinished }) => {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(true);
    const [minElapsed, setMinElapsed] = useState(false);

    const overlayOpacity = useSharedValue(1);
    const logoScale = useSharedValue(0.92);
    const logoPulse = useSharedValue(1);
    const barProgress = useSharedValue(0.18);

    const onFinishedRef = useRef(onFinished);
    onFinishedRef.current = onFinished;
    const finishedOnceRef = useRef(false);

    const completeExit = useCallback(() => {
      if (finishedOnceRef.current) return;
      finishedOnceRef.current = true;
      setMounted(false);
      onFinishedRef.current();
    }, []);

    // Brief minimum settle window (~420ms) so the boot logo reads cleanly without flickering
    useEffect(() => {
      const minTimer = setTimeout(() => setMinElapsed(true), animationsEnabled ? 420 : 120);
      return () => clearTimeout(minTimer);
    }, [animationsEnabled]);

    // Gentle GPU entrance & subtle progress bar sweep
    useEffect(() => {
      if (!animationsEnabled) {
        logoScale.value = 1;
        barProgress.value = 0.85;
        return;
      }
      logoScale.value = withTiming(1, { duration: 280, easing: Easing.out(Easing.cubic) });
      logoPulse.value = withRepeat(
        withSequence(
          withTiming(1.04, { duration: 680, easing: Easing.inOut(Easing.sin) }),
          withTiming(1, { duration: 680, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        true
      );
      barProgress.value = withTiming(0.84, {
        duration: 850,
        easing: Easing.out(Easing.cubic),
      });

      return () => {
        cancelAnimation(logoScale);
        cancelAnimation(logoPulse);
        cancelAnimation(barProgress);
      };
    }, [animationsEnabled, logoScale, logoPulse, barProgress]);

    // Dismiss smoothly once BOTH appReady and minElapsed are true
    useEffect(() => {
      if (!ready || !minElapsed) return;

      cancelAnimation(logoPulse);
      barProgress.value = withTiming(1, { duration: 140, easing: Easing.out(Easing.quad) });

      if (!animationsEnabled) {
        completeExit();
        return;
      }

      const exitTimer = setTimeout(() => {
        logoScale.value = withTiming(1.05, { duration: 240, easing: Easing.out(Easing.cubic) });
        overlayOpacity.value = withTiming(
          0,
          { duration: 240, easing: Easing.out(Easing.cubic) },
          (finished) => {
            if (finished) {
              runOnJS(completeExit)();
            }
          }
        );
      }, 110);

      const safetyTimer = setTimeout(completeExit, 520);

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(safetyTimer);
      };
    }, [ready, minElapsed, animationsEnabled, logoPulse, logoScale, overlayOpacity, barProgress, completeExit]);

    const overlayStyle = useAnimatedStyle(() => ({
      opacity: overlayOpacity.value,
    }));

    const logoWrapStyle = useAnimatedStyle(() => ({
      transform: [{ scale: logoScale.value * logoPulse.value }],
    }));

    const barFillStyle = useAnimatedStyle(() => ({
      transform: [{ scaleX: barProgress.value }],
    }));

    if (!mounted) return null;

    const statusLine =
      locale === 'en'
        ? `init bitloop.os v${APP_SEMVER}`
        : `memuat bitloop.os v${APP_SEMVER}`;

    return (
      <Animated.View
        pointerEvents="auto"
        style={[
          styles.overlay,
          { backgroundColor: theme.bg },
          overlayStyle,
        ]}
      >
        <View style={styles.center}>
          <Animated.View
            style={[
              styles.logoFrame,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
              logoWrapStyle,
            ]}
          >
            <BitloopLogoSvg size={54} accent={theme.accent} glyph={theme.text} />
          </Animated.View>

          <AppText weight="extraBold" style={[styles.brandText, { color: theme.text }]}>
            {APP_NAME}
          </AppText>

          <View style={[styles.progressTrack, { backgroundColor: theme.border }]}>
            <Animated.View
              style={[
                styles.progressFill,
                { backgroundColor: theme.accent },
                barFillStyle,
              ]}
            />
          </View>

          <AppText mono weight="medium" style={[styles.statusText, { color: theme.textMuted }]}>
            {`> ${statusLine}`}
          </AppText>
        </View>
      </Animated.View>
    );
  }
);

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 950,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  logoFrame: {
    width: 88,
    height: 88,
    borderRadius: 24,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandText: {
    fontSize: 22,
    letterSpacing: -0.4,
    marginTop: 14,
  },
  progressTrack: {
    width: 148,
    height: 4,
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: 18,
  },
  progressFill: {
    width: '100%',
    height: '100%',
    borderRadius: 999,
    transformOrigin: '0% 50%',
  },
  statusText: {
    fontSize: 11.5,
    marginTop: 10,
    opacity: 0.8,
  },
});
