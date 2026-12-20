import React, { useEffect, useMemo, useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Svg, { Line, Path, Polyline } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { GITHUB_CONFIG } from '../config/githubConfig';
import { APP_NAME, APP_SEMVER, AppStrings } from '../l10n/strings';
import { AppLocale } from '../models/types';
import { triggerNativeHaptic } from '../services/audioService';
import { defaultKvStore } from '../services/kvStore';
import {
  CHANGELOG_CACHE_KEY,
  fetchRemoteChangelogMarkdown,
} from '../services/remoteSyncService';
import { AppText } from './AppText';
import { SlideUpSheet } from './SlideUpSheet';
import { TactilePressable } from './TactileButton';
import { BitloopLogoSvg, CloseIcon, InfoIcon, PlayIcon } from './Icons';

export type ReleaseChangeTag = 'NEW' | 'IMPROVED' | 'FIX';

export interface ReleaseChangeItem {
  tag: ReleaseChangeTag;
  text: string;
}

export interface ReleaseEntry {
  version: string;
  title: string;
  publishedAt: string;
  changes: ReleaseChangeItem[];
}

interface ReleaseNotesSheetProps {
  visible: boolean;
  locale: AppLocale;
  strings: AppStrings;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  onStartLearning: () => void;
  onClose: () => void;
}

const GithubGlyphSvg: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      fill={color}
    />
  </Svg>
);

const ExternalLinkSmallSvg: React.FC<{ color: string }> = ({ color }) => (
  <Svg width={14} height={14} viewBox="0 0 24 24" fill="none">
    <Path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Polyline points="15 3 21 3 21 9" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Line x1="10" y1="14" x2="21" y2="3" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const BUNDLED_FALLBACK_RELEASES: Record<AppLocale, ReleaseEntry[]> = {
  id: [
    {
      version: `v${APP_SEMVER}`,
      title: 'Animasi Mulut Bitty, 17 SFX, Haptik Multi-Pola, Transisi 60fps & Sinkronisasi GitHub',
      publishedAt: '2026-12-20',
      changes: [
        { tag: 'NEW', text: 'Sistem haptik multi-pola sadar perangkat keras (AndroidHaptics di Android 11+/14+ dengan fallback aman API 24+): detent slider 5%, toggle ON/OFF, tab, folder, tema, Bitty boop, blok kuis, benar/kombo/salah, dan hadiah.' },
        { tag: 'NEW', text: 'Animasi mulut Bitty yang bergerak halus dan organik mengikuti ritme suara saat berbicara.' },
        { tag: 'NEW', text: 'Koleksi 17 efek suara interaksi (SFX) yang variatif dengan preloading instan.' },
        { tag: 'IMPROVED', text: 'Animasi naik/turun seluruh bottom sheet (Pengaturan, About, Catatan Rilis, Tukar Poin, Ganti Bagian) lebih halus (370ms/260ms) dan perpindahan tab dengan spring bounce 60fps.' },
        { tag: 'IMPROVED', text: 'Optimalisasi Guided Tour, transisi tema radial ripple tanpa blur, animasi kertas keluar-masuk folder, serta unduhan APK langsung dari GitHub Releases.' },
        { tag: 'FIX', text: 'Sinkronisasi langsung about.json dan CHANGELOG.md dari GitHub (gueawan/Bitloop) dengan penyegaran otomatis tanpa cache basi.' },
      ],
    },
    {
      version: 'v1.6.0',
      title: 'Startup Update Check, Boot-Up Welcome, SFX Interaktif & Performa 60fps Android 7.0+',
      publishedAt: '2026-12-20',
      changes: [
        { tag: 'NEW', text: 'Layar loading pembuka dengan pengecekan pembaruan otomatis dari GitHub Releases (popup Update Sekarang / Nanti Dulu).' },
        { tag: 'NEW', text: 'Animasi sambutan ala komputer menyala (boot-up sequence) setelah menyelesaikan pemilihan awal (Onboarding).' },
        { tag: 'NEW', text: 'Efek suara interaksi (SFX) baru yang hangat, interaktif, dan responsif (termasuk suara ketuk, jawaban benar/kombo, salah, dan selesai level) dengan preloading instan.' },
        { tag: 'NEW', text: 'Animasi interaktif khusus untuk setiap tipe soal kuis (Susun Blok, Pilihan Ganda, Isian/Ketik Kode, Perbaiki Bug, serta animasi umpan balik benar & getar salah).' },
        { tag: 'IMPROVED', text: 'Optimalisasi performa 60fps menyeluruh untuk berbagai perangkat Android (Android 7.0+): transisi ganti tema gelap/terang lebih ringan, perpindahan tab geser arah (directional slide) responsif, animasi kartu level, Ganti Bagian, serta animasi kertas folder lebih solid tanpa fade aneh.' },
        { tag: 'FIX', text: 'Perbaikan slider Volume SFX agar ringan digeser di UI thread, penerapan pengaturan Ukuran Font Kode di seluruh blok kuis & ringkasan sintaks, perbaikan overlap ikon Bottom Nav, serta audit menyeluruh Liga, About, Changelog, Privasi, dan Ketentuan.' },
      ],
    },
    {
      version: 'v1.5.1',
      title: 'Aplikasi Android 100% Native, Animasi 60fps & Paritas Fitur Penuh',
      publishedAt: '2026-12-20',
      changes: [
        { tag: 'NEW', text: 'Migrasi penuh ke aplikasi Android 100% Native (React Native + Expo, tanpa WebView) dengan ukuran APK jauh lebih ringkas.' },
        { tag: 'IMPROVED', text: 'Animasi 60fps di UI thread (`react-native-reanimated`), termasuk animasi popup folder, transisi tab mulus, transisi lingkaran ganti tema, dan Guided Tour interaktif.' },
        { tag: 'NEW', text: 'Pemutar suara Bitty `.mp3` lokal anti-tumpang-tindih (khusus Bahasa Indonesia), getaran `expo-haptics` asli, notifikasi pengingat lokal, serta sinkronisasi Liga mingguan langsung via Firebase RTDB.' },
        { tag: 'IMPROVED', text: 'Paritas penuh 9 tema (5 Gelap + 4 Terang), 8 bahasa pemrograman (128 unit / 640 level), 19 lencana, kustomisasi avatar, pilihan font, dan fitur Tukar Poin / cadangan `.json`.' },
      ],
    },
    {
      version: 'v1.4.0',
      title: 'Go (Golang), 16 Unit per Bahasa, Suara Bitty MP3 & Liga Firebase',
      publishedAt: '2026-12-19',
      changes: [
        { tag: 'NEW', text: 'Menambahkan bahasa ke-8 `Go (Golang)` dengan 16 unit progresif (80 level) dan 16 ringkasan sintaks.' },
        { tag: 'NEW', text: 'Memperluas seluruh 8 bahasa (`Python`, `JS`, `TS`, `C++`, `HTML & CSS`, `Java`, `SQL`, `Go`) menjadi 16 unit / 4 Bagian (640 total level).' },
        { tag: 'NEW', text: 'Mengganti TTS robotik dengan klip suara Bitty `.mp3` lokal single-channel anti-overlap (khusus Bahasa Indonesia).' },
        { tag: 'NEW', text: 'Liga mingguan Top 15 real-time via Firebase RTDB REST API tanpa login dan tanpa bot palsu.' },
        { tag: 'NEW', text: 'Sistem token tukar 2-tier (`BLP-XXXX-XXXX-XXXX-XXXX`) dengan ID Perangkat 6 karakter dan cadangan `.json`.' },
      ],
    },
    {
      version: 'v1.3.3',
      title: 'Folder 3D Zero-Overlap & Liga Resmi GitHub',
      publishedAt: '2026-12-17',
      changes: [
        { tag: 'FIX', text: 'Menyelaraskan fase animasi `FolderPopup` dengan pantulan ikon folder agar tidak saling bertumpuk.' },
        { tag: 'IMPROVED', text: 'Meningkatkan kontras navigasi bawah pada preset Mode Terang dan memperluas catatan pengembang halus.' },
      ],
    },
  ],
  en: [
    {
      version: `v${APP_SEMVER}`,
      title: 'Bitty Talking Mouth, 17 SFX, Multi-Pattern Haptics, 60fps Transitions & Live GitHub Sync',
      publishedAt: '2026-12-20',
      changes: [
        { tag: 'NEW', text: 'Hardware-aware multi-pattern haptic system (AndroidHaptics linear waveforms on Android 11+/14+ with API 24 fallback): 5% slider detents, ON/OFF toggles, tab switch, folders, theme switch, Bitty boop, quiz blocks, correct/combo/wrong, and rewards.' },
        { tag: 'NEW', text: 'Smooth organic talking mouth animation for Bitty synced to voice playback.' },
        { tag: 'NEW', text: 'Expanded 17-sound preloaded tactile SFX library across buttons, tabs, folders, sheets, toggles, themes, Bitty, and quizzes.' },
        { tag: 'IMPROVED', text: 'Silkier bottom sheet slide-up/down timing (370ms/260ms) and smoother tab switching with a subtle 60fps UI-thread spring bounce.' },
        { tag: 'IMPROVED', text: 'Lightweight 60fps Guided Tour transitions, zero-blur radial ripple theme switches, pocket-lip folder paper clipping, and direct APK downloads from GitHub Releases.' },
        { tag: 'FIX', text: 'Live background GitHub sync for about.json and CHANGELOG.md with cache-busting refresh on open.' },
      ],
    },
    {
      version: 'v1.6.0',
      title: 'Startup Update Check, Boot-Up Welcome, Interactive SFX & 60fps Android 7.0+ Optimization',
      publishedAt: '2026-12-20',
      changes: [
        { tag: 'NEW', text: 'Animated startup loading screen with automatic GitHub Releases update check (Update Now / Later popup).' },
        { tag: 'NEW', text: 'Terminal-style computer boot-up welcome animation right after finishing Onboarding.' },
        { tag: 'NEW', text: 'Warm, responsive tactile interaction SFX (tap, correct/combo chime, soft wrong thud, level victory fanfare) preloaded at startup.' },
        { tag: 'NEW', text: 'Dedicated tactile quiz animations for every exercise type (Arrange Blocks, Multiple Choice, Type Code, Bug Hunter, plus correct pulse and wrong shake feedback).' },
        { tag: 'IMPROVED', text: 'Full 60fps optimization across Android 7.0+ devices: lighter theme switches, directional tab slide, smooth level card expand, memoized Section Switcher, and solid folder paper flight.' },
        { tag: 'FIX', text: 'UI-thread Volume SFX slider, reactive Code Font Size across all quiz blocks and syntax cheat sheets, zero Bottom Nav pill overlap, and full League/About/Legal audit.' },
      ],
    },
    {
      version: 'v1.5.1',
      title: '100% Native Android App, 60fps UI-Thread Animations & Full Parity',
      publishedAt: '2026-12-20',
      changes: [
        { tag: 'NEW', text: 'Full migration to a 100% Native Android app (React Native + Expo, zero WebView) with a significantly smaller APK footprint.' },
        { tag: 'IMPROVED', text: '60fps UI-thread animations via `react-native-reanimated`, including folder origin-morph popups, smooth tab transitions, circular theme reveal waves, and an interactive Guided Tour.' },
        { tag: 'NEW', text: 'Single-channel interruptible local Bitty `.mp3` voice player (Indonesian only), native `expo-haptics`, local study reminders, and live weekly Firebase RTDB League sync.' },
        { tag: 'IMPROVED', text: 'Full parity across 9 themes (5 Dark + 4 Light), 8 languages (128 units / 640 levels), 19 badges, avatar studio, font picker, Point Shop, and `.json` backups.' },
      ],
    },
    {
      version: 'v1.4.0',
      title: 'Go (Golang), 16 Units per Language, Bitty MP3 Voice & Firebase League',
      publishedAt: '2026-12-19',
      changes: [
        { tag: 'NEW', text: 'Added `Go (Golang)` as the 8th language with 16 progressive units (80 levels) and 16 syntax cheat sheets.' },
        { tag: 'NEW', text: 'Expanded all 8 languages (`Python`, `JS`, `TS`, `C++`, `HTML & CSS`, `Java`, `SQL`, `Go`) to 16 units / 4 Sections (640 levels).' },
        { tag: 'NEW', text: 'Replaced robotic TTS with single-channel interruptible Bitty `.mp3` voice clips (Indonesian only).' },
        { tag: 'NEW', text: 'Live weekly Top 15 multiplayer League via Firebase RTDB REST API with zero login and zero fake bots.' },
        { tag: 'NEW', text: 'Added 2-tier cryptographic redeem tokens (`BLP-XXXX-XXXX-XXXX-XXXX`), 6-char Device ID, and `.json` backup.' },
      ],
    },
    {
      version: 'v1.3.3',
      title: 'Zero-Overlap 3D Folders & Official GitHub Leagues',
      publishedAt: '2026-12-17',
      changes: [
        { tag: 'FIX', text: 'Enforced mutually exclusive flight phases in `FolderPopup` with open/close icon bounce.' },
        { tag: 'IMPROVED', text: 'Improved Light Mode floating bottom nav contrast and subtle developer background pills.' },
      ],
    },
  ],
};

function parseChangelogMarkdown(markdown: string): ReleaseEntry[] {
  if (!markdown || !markdown.trim()) return [];
  const lines = markdown.split(/\r?\n/);
  const entries: ReleaseEntry[] = [];

  let currentVersion = '';
  let currentDate = '';
  let currentTitle = '';
  let currentChanges: ReleaseChangeItem[] = [];
  let defaultTag: ReleaseChangeTag = 'IMPROVED';

  const flush = () => {
    if (currentVersion && currentChanges.length > 0) {
      entries.push({
        version: currentVersion,
        title: currentTitle || currentVersion,
        publishedAt: currentDate || '2026-12-19',
        changes: currentChanges.slice(0, 12),
      });
    }
    currentVersion = '';
    currentDate = '';
    currentTitle = '';
    currentChanges = [];
    defaultTag = 'IMPROVED';
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    const verMatch = line.match(
      /^##\s+\[?(v?\d+\.\d+(?:\.\d+)?)\]?(?:\s*(?:[-–:]|\()\s*(\d{4}-\d{2}-\d{2})\)?)?(?:\s*[:\-]\s*(.+))?$/i
    );
    if (verMatch) {
      flush();
      const rawV = verMatch[1].trim();
      currentVersion = rawV.toLowerCase().startsWith('v') ? `v${rawV.slice(1)}` : `v${rawV}`;
      currentDate = verMatch[2]?.trim() ?? '';
      currentTitle = verMatch[3]?.trim() ?? '';
      continue;
    }

    if (!currentVersion) continue;

    const subMatch = line.match(/^###\s+(.+)$/);
    if (subMatch) {
      const candidate = subMatch[1].trim();
      const lower = candidate.toLowerCase();
      if (lower.includes('fix') || lower.includes('bug')) {
        defaultTag = 'FIX';
      } else if (lower.includes('new') || lower.includes('added') || lower.includes('feature')) {
        defaultTag = 'NEW';
      } else if (!currentTitle && currentChanges.length === 0) {
        currentTitle = candidate;
      } else {
        defaultTag = 'IMPROVED';
      }
      continue;
    }

    const bullet = line.match(/^[-*+]\s+(.+)$/);
    if (!bullet) continue;
    let content = bullet[1].trim();
    let tag: ReleaseChangeTag = defaultTag;

    const tagMatch = content.match(
      /^(?:\*\*|\[)?\s*(NEW|ADDED|FEATURE|IMPROVED|ENHANCED|CHANGED|PERF|FIX|FIXED|BUGFIX)\s*(?:\*\*|\])?\s*[:\-]?\s+(.+)$/i
    );
    if (tagMatch) {
      const rawTag = tagMatch[1].toUpperCase();
      content = tagMatch[2].trim();
      if (rawTag === 'NEW' || rawTag === 'ADDED' || rawTag === 'FEATURE') tag = 'NEW';
      else if (rawTag === 'FIX' || rawTag === 'FIXED' || rawTag === 'BUGFIX') tag = 'FIX';
      else tag = 'IMPROVED';
    }

    content = content
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\*([^*]+)\*/g, '$1')
      .trim();
    if (content) {
      currentChanges.push({ tag, text: content });
    }
  }

  flush();
  return entries.slice(0, 6);
}

function formatDateLabel(iso: string, locale: AppLocale): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return iso;
  const dt = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  try {
    return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(dt);
  } catch {
    return iso;
  }
}

/**
 * Renders inline `code` segments cleanly as styled monospace text runs.
 */
const ChangeLineText: React.FC<{ text: string }> = React.memo(({ text }) => {
  const { theme } = useTheme();
  const parts = useMemo(() => text.split(/(`[^`]+`)/g), [text]);
  return (
    <AppText style={{ flex: 1, fontSize: 12.5, lineHeight: 19, color: theme.text }}>
      {parts.map((seg, idx) => {
        if (seg.startsWith('`') && seg.endsWith('`') && seg.length > 2) {
          return (
            <AppText
              key={idx}
              mono
              weight="semiBold"
              style={{
                fontSize: 11.5,
                color: theme.accent,
                backgroundColor: theme.codeBg,
              }}
            >
              {` ${seg.slice(1, -1)} `}
            </AppText>
          );
        }
        return <React.Fragment key={idx}>{seg}</React.Fragment>;
      })}
    </AppText>
  );
});

function parseSemverTuple(ver: string): [number, number, number] {
  const m = ver.replace(/^v/i, '').match(/^(\d+)\.(\d+)(?:\.(\d+))?/);
  if (!m) return [0, 0, 0];
  return [Number(m[1]) || 0, Number(m[2]) || 0, Number(m[3]) || 0];
}

function isVersionAtLeast(candidate: string, minimum: string): boolean {
  const a = parseSemverTuple(candidate);
  const b = parseSemverTuple(minimum);
  if (a[0] !== b[0]) return a[0] > b[0];
  if (a[1] !== b[1]) return a[1] > b[1];
  return a[2] >= b[2];
}

/**
 * Exact 1:1 native port of `../src/components/ReleaseNotesModal.tsx`
 * opened by tapping the `v1.6.1` version pill on Home or once after boot-up / upgrade.
 */
export const ReleaseNotesSheet: React.FC<ReleaseNotesSheetProps> = React.memo(
  ({ visible, locale, strings, hapticsEnabled, animationsEnabled, onStartLearning, onClose }) => {
    const { theme } = useTheme();
    const [remoteMarkdown, setRemoteMarkdown] = useState<string | null>(null);

    useEffect(() => {
      if (!visible) return;
      let alive = true;
      // Render bundled/cached release notes immediately in 0ms, then sync silently in background
      // with ZERO pull-to-refresh or loading spinner popping up on open.
      void defaultKvStore.getItem(CHANGELOG_CACHE_KEY).then((cached) => {
        if (alive && cached) setRemoteMarkdown(cached);
      });
      void fetchRemoteChangelogMarkdown({
        bustCache: true,
        timeoutMs: GITHUB_CONFIG.requestTimeoutMs,
      })
        .then((res) => {
          if (alive && res.text) {
            setRemoteMarkdown(res.text);
          }
        })
        .catch(() => {
          // Silent background fallback
        });
      return () => {
        alive = false;
      };
    }, [visible, locale]);

    const releases = useMemo<ReleaseEntry[]>(() => {
      const bundled = BUNDLED_FALLBACK_RELEASES[locale];
      if (remoteMarkdown) {
        const parsed = parseChangelogMarkdown(remoteMarkdown);
        if (parsed.length > 0) {
          // If remote CHANGELOG.md is already on current app version or newer, show it directly;
          // otherwise prepend the current bundled release entry so pre-push builds always show v1.6.1.
          if (isVersionAtLeast(parsed[0].version, APP_SEMVER)) {
            return parsed;
          }
          const bundledTop = bundled[0];
          const dedupedRemote = parsed.filter((e) => e.version !== bundledTop.version);
          return [bundledTop, ...dedupedRemote].slice(0, 6);
        }
      }
      return bundled;
    }, [remoteMarkdown, locale]);

    const getTagStyle = (tag: ReleaseChangeTag) => {
      if (tag === 'NEW') {
        return { bg: theme.accentSoft, border: theme.accent, fg: theme.accent };
      }
      if (tag === 'FIX') {
        return { bg: theme.warningBg, border: theme.warningBorder, fg: theme.warning };
      }
      return { bg: theme.successBg, border: theme.successBorder, fg: theme.success };
    };

    return (
      <SlideUpSheet
        visible={visible}
        onClose={onClose}
        animationsEnabled={animationsEnabled}
        maxHeightRatio={0.88}
      >
        {/* Header: Logo + Bitloop + solid accent v1.6.1 badge + Close X */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <View style={styles.headerLeft}>
            <View style={[styles.logoBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <BitloopLogoSvg size={30} accent={theme.accent} glyph={theme.text} />
            </View>
            <View style={styles.titleRow}>
              <AppText weight="extraBold" style={{ fontSize: 18, color: theme.text }}>
                {APP_NAME}
              </AppText>
              <View style={[styles.versionBadge, { backgroundColor: theme.accent }]}>
                <AppText weight="bold" tabular style={{ fontSize: 11.5, color: theme.onAccent }}>
                  v{APP_SEMVER}
                </AppText>
              </View>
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
          keyboardShouldPersistTaps="handled"
        >
          {/* Local Info Note Card */}
          <View style={[styles.infoCard, { backgroundColor: theme.bg, borderColor: theme.border }]}>
            <View style={[styles.infoIconBox, { backgroundColor: theme.accentSoft }]}>
              <InfoIcon size={16} color={theme.accent} />
            </View>
            <AppText style={{ flex: 1, fontSize: 12.5, lineHeight: 18, color: theme.textMuted }}>
              {strings.releaseNotesInfoNote}
            </AppText>
          </View>

          {/* Section Row: Release Notes + CHANGELOG.md Link */}
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionTitleGroup}>
              <AppText weight="bold" style={{ fontSize: 14, color: theme.text }}>
                {strings.releaseNotesTitle}
              </AppText>
            </View>

            <Pressable
              onPress={() => {
                void triggerNativeHaptic('selection', hapticsEnabled);
                void Linking.openURL(GITHUB_CONFIG.changelogWebUrl);
              }}
              style={[styles.changelogBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              <AppText mono weight="semiBold" style={{ fontSize: 11.5, color: theme.accent }}>
                {strings.releaseNotesChangelogLink}
              </AppText>
              <ExternalLinkSmallSvg color={theme.accent} />
            </Pressable>
          </View>

          {/* Release Cards */}
          {releases.map((entry, idx) => {
            const isNewest = idx === 0;
            return (
              <View
                key={entry.version}
                style={[
                  styles.entryCard,
                  {
                    backgroundColor: theme.bg,
                    borderColor: isNewest ? theme.accent : theme.border,
                  },
                ]}
              >
                <View style={styles.entryTopRow}>
                  <View style={styles.entryBadgesRow}>
                    <View
                      style={[
                        styles.entryVerPill,
                        { backgroundColor: theme.surface, borderColor: theme.border },
                      ]}
                    >
                      <AppText mono weight="bold" tabular style={{ fontSize: 12, color: theme.text }}>
                        {entry.version}
                      </AppText>
                    </View>
                    {isNewest && (
                      <View style={[styles.latestBadge, { backgroundColor: theme.accent }]}>
                        <AppText weight="extraBold" style={{ fontSize: 9.5, color: theme.onAccent }}>
                          {strings.releaseNotesLatestBadge}
                        </AppText>
                      </View>
                    )}
                  </View>

                  <AppText weight="medium" tabular style={{ fontSize: 11.5, color: theme.textMuted }}>
                    {formatDateLabel(entry.publishedAt, locale)}
                  </AppText>
                </View>

                {entry.title && entry.title !== entry.version && (
                  <AppText weight="bold" style={{ fontSize: 13.5, color: theme.text, marginTop: 8 }}>
                    {entry.title}
                  </AppText>
                )}

                <View style={styles.changesList}>
                  {entry.changes.map((item, cIdx) => {
                    const tagStyle = getTagStyle(item.tag);
                    return (
                      <View
                        key={`${entry.version}-${cIdx}`}
                        style={[
                          styles.changeRow,
                          { backgroundColor: theme.surface, borderColor: theme.border },
                        ]}
                      >
                        <View
                          style={[
                            styles.tagPill,
                            { backgroundColor: tagStyle.bg, borderColor: tagStyle.border },
                          ]}
                        >
                          <AppText weight="extraBold" style={{ fontSize: 9.5, color: tagStyle.fg }}>
                            {item.tag}
                          </AppText>
                        </View>
                        <ChangeLineText text={item.text} />
                      </View>
                    );
                  })}
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* Footer: GitHub + Mulai Belajar */}
        <View style={[styles.footer, { borderTopColor: theme.border, backgroundColor: theme.surface }]}>
          <TactilePressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsEnabled);
              void Linking.openURL(GITHUB_CONFIG.repoWebUrl);
            }}
            style={[styles.githubBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
          >
            <GithubGlyphSvg color={theme.text} />
            <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text }}>
              GitHub
            </AppText>
          </TactilePressable>

          <TactilePressable
            containerStyle={styles.flexOne}
            onPress={() => {
              void triggerNativeHaptic('tap', hapticsEnabled);
              onClose();
              onStartLearning();
            }}
            style={[
              styles.startBtn,
              { backgroundColor: theme.accent, borderColor: theme.accentDepth },
            ]}
          >
            <PlayIcon size={15} color={theme.onAccent} filled />
            <AppText weight="bold" style={{ fontSize: 13.5, color: theme.onAccent }}>
              {strings.releaseNotesStartLearning}
            </AppText>
          </TactilePressable>
        </View>
      </SlideUpSheet>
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
    gap: 11,
  },
  logoBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  versionBadge: {
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 3,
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
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 20,
    gap: 14,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    borderRadius: 16,
    borderWidth: 1,
    padding: 13,
  },
  infoIconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionTitleGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  changelogBtn: {
    minHeight: 38,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  entryCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
  },
  entryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  entryBadgesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  entryVerPill: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  latestBadge: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  changesList: {
    marginTop: 10,
    gap: 8,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  tagPill: {
    borderRadius: 6,
    borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderTopWidth: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 6,
  },
  githubBtn: {
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  startBtn: {
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderBottomWidth: 3.5,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
