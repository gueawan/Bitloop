import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';
import { AppLocale } from '../models/types';
import { playNativeSfx, triggerNativeHaptic } from '../services/audioService';
import { UpdateOffer } from '../services/remoteSyncService';
import { OverlayPortal } from '../context/OverlayPortalContext';
import { AppText } from './AppText';
import { BitloopLogoSvg, CheckIcon, CloseIcon } from './Icons';
import { TactilePressable } from './TactileButton';

interface UpdateOfferPopupProps {
  offer: UpdateOffer | null;
  visible: boolean;
  locale: AppLocale;
  soundEnabled: boolean;
  sfxVolume: number;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  onDismiss: () => void;
}

/**
 * Smooth GPU-animated GitHub Release update prompt (`Update Sekarang` / `Nanti Dulu`).
 * Never blocks app usage and dismisses smoothly.
 */
export const UpdateOfferPopup: React.FC<UpdateOfferPopupProps> = React.memo(
  ({
    offer,
    visible,
    locale,
    soundEnabled,
    sfxVolume,
    hapticsEnabled,
    animationsEnabled,
    onDismiss,
  }) => {
    const { theme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [renderedOffer, setRenderedOffer] = useState<UpdateOffer | null>(offer);

    const progress = useSharedValue(0);
    const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const unmountCleanly = useCallback(() => {
      setMounted(false);
    }, []);

    useEffect(() => {
      if (offer) setRenderedOffer(offer);
    }, [offer]);

    useEffect(() => {
      if (safetyRef.current) {
        clearTimeout(safetyRef.current);
        safetyRef.current = null;
      }
      cancelAnimation(progress);

      if (visible && offer) {
        setMounted(true);
        if (!animationsEnabled) {
          progress.value = 1;
          return;
        }
        progress.value = 0;
        progress.value = withTiming(1, { duration: 220, easing: Easing.out(Easing.cubic) });
      } else if (mounted) {
        if (!animationsEnabled) {
          progress.value = 0;
          setMounted(false);
          return;
        }
        progress.value = withTiming(
          0,
          { duration: 170, easing: Easing.in(Easing.cubic) },
          (finished) => {
            if (finished) runOnJS(unmountCleanly)();
          }
        );
        safetyRef.current = setTimeout(unmountCleanly, 220);
      }

      return () => {
        if (safetyRef.current) clearTimeout(safetyRef.current);
      };
    }, [visible, offer, mounted, animationsEnabled, progress, unmountCleanly]);

    const backdropStyle = useAnimatedStyle(() => ({
      opacity: progress.value,
    }));

    const cardStyle = useAnimatedStyle(() => ({
      opacity: progress.value,
      transform: [
        { scale: 0.94 + progress.value * 0.06 },
        { translateY: (1 - progress.value) * 14 },
      ],
    }));

    if (!mounted || !renderedOffer) return null;

    const isId = locale === 'id';
    const title = isId ? 'Pembaruan Tersedia' : 'Update Available';
    const subtitle = isId
      ? `Bitloop v${renderedOffer.latestVersion} sudah rilis di GitHub.`
      : `Bitloop v${renderedOffer.latestVersion} is now available on GitHub.`;
    const updateNowLabel = isId ? 'Update Sekarang' : 'Update Now';
    const laterLabel = isId ? 'Nanti Dulu' : 'Later';

    return (
      <OverlayPortal active={mounted} zIndex={260}>
        <View style={styles.root} pointerEvents={visible ? 'auto' : 'none'}>
          <Animated.View style={[styles.backdrop, backdropStyle]}>
            <Pressable style={StyleSheet.absoluteFill} onPress={onDismiss} />
          </Animated.View>

          <Animated.View
            style={[
              styles.card,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
              },
              cardStyle,
            ]}
          >
            <View style={styles.headerRow}>
              <View style={[styles.logoBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                <BitloopLogoSvg size={26} accent={theme.accent} glyph={theme.text} />
              </View>
              <View style={styles.headerText}>
                <View style={styles.versionRow}>
                  <View style={[styles.verPill, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                    <AppText mono weight="semiBold" tabular style={{ fontSize: 11, color: theme.textMuted }}>
                      v{renderedOffer.currentVersion}
                    </AppText>
                  </View>
                  <AppText mono weight="bold" style={{ fontSize: 11, color: theme.textMuted }}>
                    -&gt;
                  </AppText>
                  <View style={[styles.verPill, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}>
                    <AppText mono weight="bold" tabular style={{ fontSize: 11, color: theme.accent }}>
                      v{renderedOffer.latestVersion}
                    </AppText>
                  </View>
                </View>
                <AppText weight="extraBold" style={{ fontSize: 17, color: theme.text, marginTop: 4 }}>
                  {title}
                </AppText>
              </View>
              <Pressable
                onPress={() => {
                  void triggerNativeHaptic('selection', hapticsEnabled);
                  playNativeSfx('tap', soundEnabled, sfxVolume);
                  onDismiss();
                }}
                style={[styles.closeBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
              >
                <CloseIcon size={16} color={theme.text} />
              </Pressable>
            </View>

            <AppText style={{ fontSize: 13, lineHeight: 19, color: theme.textMuted, marginTop: 10 }}>
              {subtitle}
            </AppText>

            <ScrollView
              style={styles.highlightsScroll}
              contentContainerStyle={styles.highlightsList}
              showsVerticalScrollIndicator={false}
            >
              {renderedOffer.changelog.slice(0, 5).map((item, idx) => (
                <View
                  key={idx}
                  style={[styles.bulletRow, { backgroundColor: theme.bg, borderColor: theme.border }]}
                >
                  <CheckIcon size={13} color={theme.accent} />
                  <AppText style={{ flex: 1, fontSize: 12.5, lineHeight: 18, color: theme.text }}>
                    {item}
                  </AppText>
                </View>
              ))}
            </ScrollView>

            <View style={styles.actionsRow}>
              <TactilePressable
                containerStyle={styles.flexOne}
                onPress={() => {
                  void triggerNativeHaptic('selection', hapticsEnabled);
                  playNativeSfx('tap', soundEnabled, sfxVolume);
                  onDismiss();
                }}
                style={[
                  styles.secondaryBtn,
                  { backgroundColor: theme.bg, borderColor: theme.border },
                ]}
              >
                <AppText weight="bold" style={{ fontSize: 13.5, color: theme.text }}>
                  {laterLabel}
                </AppText>
              </TactilePressable>

              <TactilePressable
                containerStyle={styles.flexOne}
                onPress={() => {
                  void triggerNativeHaptic('tap', hapticsEnabled);
                  playNativeSfx('tap', soundEnabled, sfxVolume);
                  void Linking.openURL(renderedOffer.downloadUrl);
                  onDismiss();
                }}
                style={[
                  styles.primaryBtn,
                  { backgroundColor: theme.accent, borderColor: theme.accentDepth },
                ]}
              >
                <AppText weight="bold" style={{ fontSize: 13.5, color: theme.onAccent }}>
                  {updateNowLabel}
                </AppText>
              </TactilePressable>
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
    zIndex: 880,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.56)',
  },
  card: {
    width: '100%',
    maxWidth: 380,
    borderRadius: 24,
    borderWidth: 1,
    padding: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  logoBox: {
    width: 44,
    height: 44,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  versionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  verPill: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightsScroll: {
    maxHeight: 200,
    marginTop: 12,
  },
  highlightsList: {
    gap: 7,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 16,
  },
  flexOne: { flex: 1 },
  secondaryBtn: {
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  primaryBtn: {
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderBottomWidth: 3.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
});
