import React, { useCallback, useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';
import { APP_SEMVER } from '../l10n/strings';
import { AppLocale } from '../models/types';
import { playNativeSfx, triggerNativeHaptic } from '../services/audioService';
import { AppText } from './AppText';
import { BitloopLogoSvg } from './Icons';

interface BootUpWelcomeOverlayProps {
  visible: boolean;
  displayName: string;
  locale: AppLocale;
  soundEnabled: boolean;
  sfxVolume: number;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  onFinished: () => void;
}

/**
 * Crisp ~1.35s post-onboarding "Computer Boot-Up / Studio Koding" welcome sequence.
 * 100% GPU-only Reanimated (`opacity` + `transform`), zero heavy assets, smooth dissolve into Home.
 */
export const BootUpWelcomeOverlay: React.FC<BootUpWelcomeOverlayProps> = React.memo(
  ({
    visible,
    displayName,
    locale,
    soundEnabled,
    sfxVolume,
    hapticsEnabled,
    animationsEnabled,
    onFinished,
  }) => {
    const { theme } = useTheme();
    const containerOpacity = useSharedValue(1);
    const containerScale = useSharedValue(1);
    const scanlineY = useSharedValue(-40);
    const cursorOpacity = useSharedValue(1);
    const line1 = useSharedValue(0);
    const line2 = useSharedValue(0);
    const line3 = useSharedValue(0);
    const line4 = useSharedValue(0);
    const logoScale = useSharedValue(0.88);
    const logoOpacity = useSharedValue(0);

    const onFinishedRef = useRef(onFinished);
    onFinishedRef.current = onFinished;
    const completedRef = useRef(false);

    const finishOnJs = useCallback(() => {
      if (completedRef.current) return;
      completedRef.current = true;
      onFinishedRef.current();
    }, []);

    useEffect(() => {
      if (!visible) return;
      completedRef.current = false;

      if (!animationsEnabled) {
        line1.value = 1;
        line2.value = 1;
        line3.value = 1;
        line4.value = 1;
        logoOpacity.value = 1;
        logoScale.value = 1;
        const quickTimer = setTimeout(finishOnJs, 460);
        return () => clearTimeout(quickTimer);
      }

      containerOpacity.value = 1;
      containerScale.value = 1;
      scanlineY.value = -40;
      line1.value = 0;
      line2.value = 0;
      line3.value = 0;
      line4.value = 0;
      logoOpacity.value = 0;
      logoScale.value = 0.88;

      // Subtle scanline sweep + blinking cursor
      scanlineY.value = withTiming(240, { duration: 1050, easing: Easing.inOut(Easing.quad) });
      cursorOpacity.value = withRepeat(
        withSequence(
          withTiming(0.12, { duration: 240 }),
          withTiming(1, { duration: 240 })
        ),
        -1,
        true
      );

      // Fast sequential boot lines
      line1.value = withDelay(80, withTiming(1, { duration: 150, easing: Easing.out(Easing.quad) }));
      line2.value = withDelay(300, withTiming(1, { duration: 160, easing: Easing.out(Easing.quad) }));
      line3.value = withDelay(540, withTiming(1, { duration: 160, easing: Easing.out(Easing.quad) }));
      line4.value = withDelay(770, withTiming(1, { duration: 150, easing: Easing.out(Easing.quad) }));

      // {>_} logo pulse at ready climax
      logoOpacity.value = withDelay(820, withTiming(1, { duration: 180, easing: Easing.out(Easing.cubic) }));
      logoScale.value = withDelay(
        820,
        withSequence(
          withTiming(1.07, { duration: 170, easing: Easing.out(Easing.cubic) }),
          withTiming(1, { duration: 130, easing: Easing.out(Easing.quad) })
        )
      );

      const chimeTimer = setTimeout(() => {
        void triggerNativeHaptic('correct', hapticsEnabled);
        playNativeSfx('correct', soundEnabled, sfxVolume);
      }, 840);

      // Expand & dissolve smoothly into Home screen (~1.38s total)
      const exitTimer = setTimeout(() => {
        cancelAnimation(cursorOpacity);
        containerScale.value = withTiming(1.06, { duration: 260, easing: Easing.out(Easing.cubic) });
        containerOpacity.value = withTiming(
          0,
          { duration: 260, easing: Easing.out(Easing.cubic) },
          (finished) => {
            if (finished) runOnJS(finishOnJs)();
          }
        );
      }, 1140);

      const safetyTimer = setTimeout(finishOnJs, 1620);

      return () => {
        clearTimeout(chimeTimer);
        clearTimeout(exitTimer);
        clearTimeout(safetyTimer);
        cancelAnimation(containerOpacity);
        cancelAnimation(containerScale);
        cancelAnimation(scanlineY);
        cancelAnimation(cursorOpacity);
        cancelAnimation(line1);
        cancelAnimation(line2);
        cancelAnimation(line3);
        cancelAnimation(line4);
        cancelAnimation(logoScale);
        cancelAnimation(logoOpacity);
      };
    }, [
      visible,
      animationsEnabled,
      soundEnabled,
      sfxVolume,
      hapticsEnabled,
      containerOpacity,
      containerScale,
      scanlineY,
      cursorOpacity,
      line1,
      line2,
      line3,
      line4,
      logoScale,
      logoOpacity,
      finishOnJs,
    ]);

    const overlayStyle = useAnimatedStyle(() => ({
      opacity: containerOpacity.value,
      transform: [{ scale: containerScale.value }],
    }));

    const scanlineStyle = useAnimatedStyle(() => ({
      transform: [{ translateY: scanlineY.value }],
    }));

    const cursorStyle = useAnimatedStyle(() => ({
      opacity: cursorOpacity.value,
    }));

    const l1Style = useAnimatedStyle(() => ({
      opacity: line1.value,
      transform: [{ translateY: (1 - line1.value) * 6 }],
    }));

    const l2Style = useAnimatedStyle(() => ({
      opacity: line2.value,
      transform: [{ translateY: (1 - line2.value) * 6 }],
    }));

    const l3Style = useAnimatedStyle(() => ({
      opacity: line3.value,
      transform: [{ translateY: (1 - line3.value) * 6 }],
    }));

    const l4Style = useAnimatedStyle(() => ({
      opacity: line4.value,
      transform: [{ translateY: (1 - line4.value) * 6 }],
    }));

    const logoStyle = useAnimatedStyle(() => ({
      opacity: logoOpacity.value,
      transform: [{ scale: logoScale.value }],
    }));

    if (!visible) return null;

    const safeName = (displayName || '').trim() || 'Developer';
    const isId = locale === 'id';

    return (
      <Animated.View
        pointerEvents="auto"
        style={[
          styles.overlay,
          { backgroundColor: theme.bg },
          overlayStyle,
        ]}
      >
        <View
          style={[
            styles.terminalCard,
            {
              backgroundColor: theme.surface,
              borderColor: theme.border,
            },
          ]}
        >
          {/* Subtle GPU scanline bar */}
          <Animated.View
            pointerEvents="none"
            style={[
              styles.scanline,
              { backgroundColor: theme.accentSoft },
              scanlineStyle,
            ]}
          />

          {/* Compact studio titlebar */}
          <View style={[styles.titlebar, { borderBottomColor: theme.border }]}>
            <View style={styles.dotsRow}>
              <View style={[styles.dot, { backgroundColor: theme.textMuted }]} />
              <View style={[styles.dot, { backgroundColor: theme.textMuted }]} />
              <View style={[styles.dot, { backgroundColor: theme.accent }]} />
            </View>
            <AppText mono weight="medium" style={{ fontSize: 10.5, color: theme.textMuted }}>
              bitloop.os · boot
            </AppText>
          </View>

          {/* Sequential terminal lines */}
          <View style={styles.linesBody}>
            <Animated.View style={l1Style}>
              <AppText mono weight="semiBold" style={{ fontSize: 12.5, color: theme.text }}>
                {`> init bitloop.os v${APP_SEMVER}`}
              </AppText>
            </Animated.View>

            <Animated.View style={l2Style}>
              <AppText mono style={{ fontSize: 12.5, color: theme.textMuted }}>
                {isId
                  ? `> menyiapkan ruang kerja untuk ${safeName}...`
                  : `> loading workspace for ${safeName}...`}
              </AppText>
            </Animated.View>

            <Animated.View style={l3Style}>
              <AppText mono style={{ fontSize: 12.5, color: theme.textMuted }}>
                {isId
                  ? '> memuat modul koding & runtime bitty...'
                  : '> mounting studio modules & bitty runtime...'}
              </AppText>
            </Animated.View>

            <Animated.View style={[styles.readyRow, l4Style]}>
              <AppText mono weight="bold" style={{ fontSize: 13, color: theme.accent }}>
                {isId ? '> siap digunakan' : '> ready'}
              </AppText>
              <Animated.View
                style={[styles.cursorBlock, { backgroundColor: theme.accent }, cursorStyle]}
              />
            </Animated.View>
          </View>

          {/* Climax {>_} logo pulse */}
          <Animated.View style={[styles.logoRow, { borderTopColor: theme.border }, logoStyle]}>
            <View style={[styles.logoBadge, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <BitloopLogoSvg size={28} accent={theme.accent} glyph={theme.text} />
            </View>
            <View>
              <AppText weight="extraBold" style={{ fontSize: 15, color: theme.text }}>
                {isId ? `Selamat datang, ${safeName}` : `Welcome, ${safeName}`}
              </AppText>
              <AppText mono style={{ fontSize: 11, color: theme.textMuted }}>
                studio.ready()
              </AppText>
            </View>
          </Animated.View>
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
    zIndex: 920,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  terminalCard: {
    width: '100%',
    maxWidth: 360,
    borderRadius: 22,
    borderWidth: 1,
    overflow: 'hidden',
  },
  scanline: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 36,
    opacity: 0.45,
  },
  titlebar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    opacity: 0.65,
  },
  linesBody: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 8,
  },
  readyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  cursorBlock: {
    width: 8,
    height: 14,
    borderRadius: 2,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
  },
  logoBadge: {
    width: 44,
    height: 44,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
