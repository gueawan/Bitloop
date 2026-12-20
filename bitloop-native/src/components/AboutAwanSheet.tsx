import React, { useEffect, useMemo, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Path, Polyline, Rect } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { GITHUB_CONFIG } from '../config/githubConfig';
import { APP_NAME, APP_SEMVER, AppStrings } from '../l10n/strings';
import { AppLocale } from '../models/types';
import { triggerNativeHaptic } from '../services/audioService';
import {
  fetchRemoteAboutData,
  loadCachedAboutData,
  RemoteAboutData,
  RemoteAboutSocialLink,
} from '../services/remoteSyncService';
import { AppText } from './AppText';
import { SlideUpSheet } from './SlideUpSheet';
import { TactilePressable } from './TactileButton';
import { BitloopLogoSvg, CloseIcon } from './Icons';

interface AboutAwanSheetProps {
  visible: boolean;
  locale: AppLocale;
  strings: AppStrings;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  onClose: () => void;
}

const GithubMarkSvg: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      fill={color}
    />
  </Svg>
);

const TikTokMarkSvg: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z"
      fill={color}
    />
  </Svg>
);

const InstagramMarkSvg: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke={color} strokeWidth={2} />
    <Circle cx="12" cy="12" r="4.5" stroke={color} strokeWidth={2} />
    <Circle cx="17.5" cy="6.5" r="1.15" fill={color} />
  </Svg>
);

const ExternalLinkSmallSvg: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Polyline points="15 3 21 3 21 9" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Line x1="10" y1="14" x2="21" y2="3" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const FALLBACK_SOCIAL_LINKS: readonly RemoteAboutSocialLink[] = [
  {
    platform: 'github',
    label: 'GitHub',
    handle: '@gueawan',
    url: 'https://github.com/gueawan',
  },
  {
    platform: 'tiktok',
    label: 'TikTok',
    handle: '@gueawan',
    url: 'https://tiktok.com/@gueawan',
  },
  {
    platform: 'instagram',
    label: 'Instagram',
    handle: '@gueawan',
    url: 'https://instagram.com/gueawan',
  },
] as const;

function resolveLocalizedAboutText(
  field: { id?: string; en?: string } | string | undefined,
  locale: AppLocale,
  fallback: string
): string {
  if (typeof field === 'string' && field.trim()) return field.trim();
  if (field && typeof field === 'object') {
    const primary = field[locale];
    if (typeof primary === 'string' && primary.trim()) return primary.trim();
    const other = field[locale === 'id' ? 'en' : 'id'];
    if (typeof other === 'string' && other.trim()) return other.trim();
  }
  return fallback;
}

/**
 * Live GitHub-synced About sheet (`about.json` from `gueawan/Bitloop` branch `main`) inside `SlideUpSheet`.
 * Paints immediately from cached/fallback data (0ms) and silently refreshes fresh `about.json` on open.
 */
export const AboutAwanSheet: React.FC<AboutAwanSheetProps> = React.memo(
  ({ visible, locale, strings, hapticsEnabled, animationsEnabled, onClose }) => {
    const { theme } = useTheme();
    const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
    const [remoteAbout, setRemoteAbout] = useState<RemoteAboutData | null>(null);

    useEffect(() => {
      if (!visible) return;
      let alive = true;
      void loadCachedAboutData().then((cached) => {
        if (alive && cached) setRemoteAbout(cached);
      });
      void fetchRemoteAboutData({
        bustCache: true,
        timeoutMs: GITHUB_CONFIG.requestTimeoutMs,
      })
        .then((res) => {
          if (alive && res.data) setRemoteAbout(res.data);
        })
        .catch(() => {
          // Keep cached/fallback content gracefully
        });
      return () => {
        alive = false;
      };
    }, [visible]);

    const creatorName =
      typeof remoteAbout?.creatorName === 'string' && remoteAbout.creatorName.trim()
        ? remoteAbout.creatorName.trim()
        : 'Awan';
    const subtitleText =
      locale === 'en' ? `Created by ${creatorName}` : `Dibuat oleh ${creatorName}`;
    const connectLabel =
      locale === 'en'
        ? `CONNECT WITH ${creatorName.toUpperCase()}`
        : `TERHUBUNG DENGAN ${creatorName.toUpperCase()}`;

    const fallbackBio =
      locale === 'en'
        ? 'Hi! I am Awan, I built Bitloop to help people learn coding for free.'
        : 'Halo! Aku Awan, kubuat Bitloop supaya bisa membantu belajar koding tanpa berbayar wwkkw.';
    const fallbackSubtext =
      locale === 'en'
        ? 'Zero ads, zero accounts, and all of your learning progress stays safely on your device.'
        : 'Tanpa iklan, tanpa akun, dan seluruh progres belajarmu tersimpan aman di perangkatmu.';

    const bioText = resolveLocalizedAboutText(remoteAbout?.bio, locale, fallbackBio);
    const subtext = resolveLocalizedAboutText(remoteAbout?.subtext, locale, fallbackSubtext);

    const socialLinks = useMemo<readonly RemoteAboutSocialLink[]>(() => {
      if (Array.isArray(remoteAbout?.socials) && remoteAbout.socials.length > 0) {
        const valid = remoteAbout.socials.filter(
          (item): item is RemoteAboutSocialLink =>
            Boolean(
              item &&
                typeof item.label === 'string' &&
                item.label.trim() &&
                typeof item.url === 'string' &&
                /^https?:\/\//i.test(item.url.trim())
            )
        );
        if (valid.length > 0) return valid;
      }
      return FALLBACK_SOCIAL_LINKS;
    }, [remoteAbout?.socials]);

    return (
      <>
        <SlideUpSheet
          visible={visible}
          onClose={onClose}
          animationsEnabled={animationsEnabled}
          maxHeightRatio={0.85}
        >
          {/* Header: {>_} logo + Bitloop v1.6.1 + Dibuat oleh Awan + X */}
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <View style={styles.headerLeft}>
              <View
                style={[
                  styles.logoBox,
                  { backgroundColor: theme.bg, borderColor: theme.border },
                ]}
              >
                <BitloopLogoSvg size={32} accent={theme.accent} glyph={theme.text} />
              </View>
              <View style={styles.flexOne}>
                <AppText
                  weight="extraBold"
                  numberOfLines={1}
                  style={{ fontSize: 16.5, color: theme.text }}
                >
                  {APP_NAME} v{APP_SEMVER}
                </AppText>
                <AppText
                  weight="medium"
                  numberOfLines={1}
                  style={{ fontSize: 12, color: theme.textMuted, marginTop: 1 }}
                >
                  {subtitleText}
                </AppText>
              </View>
            </View>

            <Pressable
              onPress={() => {
                void triggerNativeHaptic('selection', hapticsEnabled);
                onClose();
              }}
              accessibilityLabel={strings.close}
              style={[styles.closeBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              <CloseIcon size={18} color={theme.text} />
            </Pressable>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollBody}
          >
            {/* Bio Card */}
            <View style={[styles.bioCard, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <AppText style={{ fontSize: 14, lineHeight: 22, color: theme.text }}>
                {bioText}
              </AppText>
              <View style={[styles.bioDivider, { backgroundColor: theme.border }]} />
              <AppText weight="medium" style={{ fontSize: 12.5, lineHeight: 19, color: theme.textMuted }}>
                {subtext}
              </AppText>
            </View>

            {/* TERHUBUNG DENGAN AWAN */}
            <View style={styles.socialsSection}>
              <AppText
                weight="extraBold"
                style={{ fontSize: 11.5, letterSpacing: 0.9, color: theme.textMuted }}
              >
                {connectLabel}
              </AppText>

              <View style={styles.socialList}>
                {socialLinks.map((item, idx) => {
                  const platformKey = (item.platform || '').trim().toLowerCase();
                  return (
                  <TactilePressable
                    key={`${platformKey}-${idx}`}
                    onPress={() => {
                      void triggerNativeHaptic('selection', hapticsEnabled);
                      void Linking.openURL(item.url);
                    }}
                    style={[
                      styles.socialCard,
                      { backgroundColor: theme.bg, borderColor: theme.border },
                    ]}
                  >
                    <View style={styles.socialLeft}>
                      <View
                        style={[
                          styles.socialIconBox,
                          { backgroundColor: theme.surface, borderColor: theme.border },
                        ]}
                      >
                        {platformKey === 'github' ? (
                          <GithubMarkSvg color={theme.accent} />
                        ) : platformKey === 'tiktok' ? (
                          <TikTokMarkSvg color={theme.accent} />
                        ) : platformKey === 'instagram' ? (
                          <InstagramMarkSvg color={theme.accent} />
                        ) : (
                          <ExternalLinkSmallSvg color={theme.accent} />
                        )}
                      </View>
                      <View style={styles.flexOne}>
                        <AppText weight="bold" style={{ fontSize: 14, color: theme.text }}>
                          {item.label}
                        </AppText>
                        <AppText style={{ fontSize: 12, color: theme.textMuted, marginTop: 1 }}>
                          {item.handle || item.url}
                        </AppText>
                      </View>
                    </View>
                    <ExternalLinkSmallSvg color={theme.textMuted} />
                  </TactilePressable>
                  );
                })}
              </View>
            </View>

            {/* Footer: Privasi · Ketentuan */}
            <View style={[styles.footerRow, { borderTopColor: theme.border }]}>
              <Pressable
                onPress={() => {
                  void triggerNativeHaptic('selection', hapticsEnabled);
                  setLegalDoc('privacy');
                }}
                style={styles.footerLink}
              >
                <AppText weight="semiBold" style={{ fontSize: 12.5, color: theme.textMuted }}>
                  {strings.legalPrivacyShort}
                </AppText>
              </Pressable>
              <AppText style={{ fontSize: 12, color: theme.textMuted }}>·</AppText>
              <Pressable
                onPress={() => {
                  void triggerNativeHaptic('selection', hapticsEnabled);
                  setLegalDoc('terms');
                }}
                style={styles.footerLink}
              >
                <AppText weight="semiBold" style={{ fontSize: 12.5, color: theme.textMuted }}>
                  {strings.legalTermsShort}
                </AppText>
              </Pressable>
            </View>
          </ScrollView>
        </SlideUpSheet>

        {/* Nested Legal Bottom Sheet (Privasi / Ketentuan) */}
        <SlideUpSheet
          visible={Boolean(legalDoc)}
          onClose={() => setLegalDoc(null)}
          animationsEnabled={animationsEnabled}
          maxHeightRatio={0.72}
          zIndex={135}
        >
          <View style={[styles.header, { borderBottomColor: theme.border }]}>
            <AppText weight="extraBold" style={{ fontSize: 17, color: theme.text }}>
              {legalDoc === 'privacy' ? strings.legalPrivacyTitle : strings.legalTermsTitle}
            </AppText>
            <Pressable
              onPress={() => setLegalDoc(null)}
              style={[styles.closeBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              <CloseIcon size={18} color={theme.text} />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
            <AppText style={{ fontSize: 13.5, lineHeight: 21, color: theme.textMuted }}>
              {legalDoc === 'privacy'
                ? locale === 'id'
                  ? 'Bitloop menyimpan seluruh progres belajar, XP, streak, avatar, dan pengaturan secara lokal di perangkatmu tanpa akun wajib atau pelacakan iklan. Jika kamu mengikuti Liga Mingguan, hanya nama tampilan, username, konfigurasi avatar, dan XP mingguan yang disinkronkan ke papan liga anonim menggunakan ID perangkat acak.'
                  : 'Bitloop stores your learning progress, XP, streak, avatar, and settings locally on your device with no required account or ad tracking. If you participate in the Weekly League, only your display name, username, avatar config, and weekly XP are synced to the anonymous leaderboard using a random device ID.'
                : locale === 'id'
                  ? 'Bitloop disediakan gratis untuk belajar pemrograman di bawah lisensi CC BY-NC-SA 4.0 oleh gueawan (@gueawan). Kamu bebas memakai dan memodifikasi untuk kebutuhan non-komersial dengan atribusi yang jelas. Penggunaan komersial memerlukan izin tertulis.'
                  : 'Bitloop is provided free for coding practice under the CC BY-NC-SA 4.0 license by gueawan (@gueawan). You may use and modify it for non-commercial purposes with proper attribution. Commercial use requires written permission.'}
            </AppText>
            <TactilePressable
              onPress={() => void Linking.openURL(GITHUB_CONFIG.repoWebUrl)}
              style={[styles.githubBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              <AppText weight="bold" style={{ fontSize: 12.5, color: theme.accent }}>
                {strings.legalOpenGithub}
              </AppText>
            </TactilePressable>
          </ScrollView>
        </SlideUpSheet>
      </>
    );
  }
);

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBox: {
    width: 44,
    height: 44,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 26,
    gap: 18,
  },
  bioCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  bioDivider: {
    height: 1,
    width: '100%',
    marginVertical: 12,
  },
  socialsSection: { gap: 10 },
  socialList: { gap: 10 },
  socialCard: {
    minHeight: 58,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  socialLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  socialIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderTopWidth: 1,
    paddingTop: 12,
  },
  footerLink: {
    minHeight: 40,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  githubBtn: {
    minHeight: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
});
