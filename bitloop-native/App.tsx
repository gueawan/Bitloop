import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { AppLocale, BittyPersonality, RealLeaguePlayer } from './src/models/types';
import { APP_SEMVER, getStrings } from './src/l10n/strings';
import {
  ALL_THEME_PRESETS,
  DEFAULT_THEME_PRESET_ID,
  getThemePresetById,
  ThemePreset,
} from './src/theme/presets';
import { getCourseCatalog } from './src/services/courseRepository';
import {
  fetchRealLeaderboard,
  getCurrentLeagueWeekId,
  getOrCreatePlayerId,
} from './src/services/leagueService';
import { deriveDeviceCode } from './src/utils/plnToken';
import {
  BittyVoiceClipId,
  isBittyVoiceSupportedForLocale,
  playBittyVoice,
  stopBittyVoice,
  triggerNativeHaptic,
} from './src/services/audioService';
import { getTimeGreeting, resolveAppLocale } from './src/utils/timeLocale';

const DEMO_VOICE_QUEUE: Array<{ clipId: BittyVoiceClipId; personality: BittyPersonality; label: string }> = [
  { clipId: 'onboarding_01_intro', personality: 'normal', label: 'Intro (Normal)' },
  { clipId: 'bitty_tap', personality: 'sinis', label: 'Bitty Tap (Sinis)' },
  { clipId: 'lesson_correct', personality: 'menggoda', label: 'Benar (Menggoda)' },
  { clipId: 'lesson_combo', personality: 'normal', label: 'Kombo (Normal)' },
  { clipId: 'lesson_level_up', personality: 'sinis', label: 'Level Up (Sinis)' },
];

const FEATURED_THEME_IDS = [
  'sakura_latte',
  'paper_sage',
  'crisp_mono',
  'berry_cream',
  'oat_caramel',
];

void SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore if splash screen auto-hide is already controlled or unavailable
});

function BitloopEmblemMark({ accent, glyph }: { accent: string; glyph: string }) {
  return (
    <Svg width={36} height={36} viewBox="0 0 160 160" fill="none">
      <Path
        d="M52 50C41.5 50 41.5 60.5 41.5 71.5C41.5 78 34 80 34 80C34 80 41.5 82 41.5 88.5C41.5 99.5 41.5 110 52 110"
        stroke={accent}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <Path
        d="M108 50C118.5 50 118.5 60.5 118.5 71.5C118.5 78 126 80 126 80C126 80 118.5 82 118.5 88.5C118.5 99.5 118.5 110 108 110"
        stroke={accent}
        strokeWidth={12}
        strokeLinecap="round"
      />
      <Path
        d="M60.5 67L74.5 80L60.5 93"
        stroke={glyph}
        strokeWidth={12}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M81 93H98.5" stroke={accent} strokeWidth={12} strokeLinecap="round" />
    </Svg>
  );
}

function BitloopNativeShell() {
  const [themeIndex, setThemeIndex] = useState(0);
  const [locale, setLocale] = useState<AppLocale>(() => resolveAppLocale('auto'));
  const [deviceCode, setDeviceCode] = useState<string>('------');
  const [statusLog, setStatusLog] = useState<string>('Native engine ready.');
  const [leagueLoading, setLeagueLoading] = useState(false);
  const [leaguePlayers, setLeaguePlayers] = useState<RealLeaguePlayer[] | null>(null);
  const [leagueError, setLeagueError] = useState<string | null>(null);
  const voiceCursorRef = useRef(0);
  const splashHiddenRef = useRef(false);

  const hideSplashSafely = useCallback(async () => {
    if (splashHiddenRef.current) return;
    splashHiddenRef.current = true;
    try {
      await SplashScreen.hideAsync();
    } catch {
      // Ignore if splash screen was already hidden
    }
  }, []);

  const theme: ThemePreset = useMemo(() => {
    const id = FEATURED_THEME_IDS[themeIndex % FEATURED_THEME_IDS.length] ?? DEFAULT_THEME_PRESET_ID;
    return getThemePresetById(id);
  }, [themeIndex]);

  const catalog = useMemo(() => getCourseCatalog(), []);
  const totalUnits = useMemo(() => catalog.reduce((sum, c) => sum + c.unitCount, 0), [catalog]);
  const totalLessons = useMemo(() => catalog.reduce((sum, c) => sum + c.lessonCount, 0), [catalog]);
  const weekId = useMemo(() => getCurrentLeagueWeekId(), []);
  const strings = useMemo(() => getStrings(locale), [locale]);
  const voiceSupported = isBittyVoiceSupportedForLocale(locale);
  const greeting = useMemo(() => getTimeGreeting(locale), [locale]);

  useEffect(() => {
    let mounted = true;
    const fallbackTimer = setTimeout(() => {
      void hideSplashSafely();
    }, 350);

    void (async () => {
      try {
        const playerId = await getOrCreatePlayerId();
        if (mounted) {
          setDeviceCode(deriveDeviceCode(playerId));
        }
      } finally {
        void hideSplashSafely();
      }
    })();

    return () => {
      mounted = false;
      clearTimeout(fallbackTimer);
      stopBittyVoice();
    };
  }, [hideSplashSafely]);

  useEffect(() => {
    if (!voiceSupported) {
      stopBittyVoice();
    }
  }, [voiceSupported]);

  const handleTestBittyMp3 = useCallback(async () => {
    void triggerNativeHaptic('tap', true);
    if (!voiceSupported) {
      setStatusLog(strings.bittyVoiceIndonesianOnlyNotice);
      return;
    }
    const item = DEMO_VOICE_QUEUE[voiceCursorRef.current % DEMO_VOICE_QUEUE.length];
    voiceCursorRef.current += 1;
    const started = await playBittyVoice(item.clipId, {
      locale,
      personality: item.personality,
      enabled: true,
      volumePercent: 70,
    });
    setStatusLog(
      started
        ? `Playing static MP3: ${item.label} (single-channel anti-overlap)`
        : `Voice suppressed or unavailable for ${item.clipId}`
    );
  }, [locale, strings.bittyVoiceIndonesianOnlyNotice, voiceSupported]);

  const handleTestHaptics = useCallback(async () => {
    await triggerNativeHaptic('levelUp', true);
    setStatusLog('Native expo-haptics pulse triggered (Heavy + Success).');
  }, []);

  const handleTestFirebaseLeague = useCallback(async () => {
    void triggerNativeHaptic('selection', true);
    setLeagueLoading(true);
    setLeagueError(null);
    const result = await fetchRealLeaderboard({
      tierId: 'bronze',
      weekId,
      force: true,
    });
    setLeagueLoading(false);
    setLeaguePlayers(result.players);
    if (result.error) {
      setLeagueError(result.error);
      setStatusLog(`Firebase League offline/error: ${result.error} (cached: ${result.players.length})`);
    } else {
      setStatusLog(
        `Firebase League (${weekId} / Bronze): ${result.players.length} real player(s) fetched.`
      );
    }
  }, [weekId]);

  const handleToggleTheme = useCallback(() => {
    void triggerNativeHaptic('selection', true);
    setThemeIndex((prev) => {
      const next = (prev + 1) % FEATURED_THEME_IDS.length;
      const preset = getThemePresetById(FEATURED_THEME_IDS[next]);
      setStatusLog(`Theme switched to ${preset.name} (${preset.brightness}).`);
      return next;
    });
  }, []);

  const handleToggleLocale = useCallback(() => {
    void triggerNativeHaptic('selection', true);
    setLocale((prev) => {
      const next: AppLocale = prev === 'id' ? 'en' : 'id';
      if (next !== 'id') {
        stopBittyVoice();
      }
      setStatusLog(
        next === 'id'
          ? 'Bahasa aktif: Indonesia (Suara Bitty aktif).'
          : 'Active language: English (Bitty voice suppressed).'
      );
      return next;
    });
  }, []);

  return (
    <SafeAreaView
      edges={['top', 'bottom', 'left', 'right']}
      onLayout={() => {
        void hideSplashSafely();
      }}
      style={[styles.safeRoot, { backgroundColor: theme.bg }]}
    >
      <StatusBar style={theme.brightness === 'dark' ? 'light' : 'dark'} />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <View style={styles.brandRow}>
            <View
              style={[
                styles.emblemTile,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <BitloopEmblemMark accent={theme.accent} glyph={theme.text} />
            </View>
            <View>
              <Text style={[styles.brandTitle, { color: theme.text }]}>Bitloop</Text>
              <Text style={[styles.brandSub, { color: theme.textMuted }]}>
                {greeting} · Native Android v{APP_SEMVER}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.pillBadge,
              { backgroundColor: theme.accentSoft, borderColor: theme.accent },
            ]}
          >
            <Text style={[styles.pillText, { color: theme.accent }]}>{theme.name}</Text>
          </View>
        </View>

        {/* Core Engine Verification Card */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.cardEyebrow, { color: theme.accent }]}>
            PHASE 1 NATIVE FOUNDATION
          </Text>
          <View style={styles.metricsGrid}>
            <View style={[styles.metricBox, { backgroundColor: theme.surfaceElevated }]}>
              <Text style={[styles.metricValue, { color: theme.text }]}>
                {catalog.length} Bahasa
              </Text>
              <Text style={[styles.metricLabel, { color: theme.textMuted }]}>
                {totalUnits} unit · {totalLessons} level
              </Text>
            </View>
            <View style={[styles.metricBox, { backgroundColor: theme.surfaceElevated }]}>
              <Text style={[styles.metricValue, { color: theme.text }]}>{deviceCode}</Text>
              <Text style={[styles.metricLabel, { color: theme.textMuted }]}>
                Device ID · {weekId}
              </Text>
            </View>
          </View>
          <Text style={[styles.helperLine, { color: theme.textMuted }]}>
            {ALL_THEME_PRESETS.length} Material 3 presets · 77 bundled Bitty MP3 clips · Zero WebView
          </Text>
        </View>

        {/* Indonesian-Only Voice Notice when non-ID */}
        {!voiceSupported && (
          <View
            style={[
              styles.noticeBanner,
              { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
            ]}
          >
            <Text style={[styles.noticeText, { color: theme.textMuted }]}>
              {strings.bittyVoiceIndonesianOnlyNotice}
            </Text>
          </View>
        )}

        {/* Interactive Native Test Controls */}
        <View style={styles.controlsStack}>
          {voiceSupported && (
            <Pressable
              onPress={() => void handleTestBittyMp3()}
              style={({ pressed }) => [
                styles.primaryButton,
                {
                  backgroundColor: theme.accent,
                  opacity: pressed ? 0.86 : 1,
                },
              ]}
            >
              <Text style={[styles.primaryButtonText, { color: theme.onAccent }]}>
                Test Bitty MP3 (Anti-Overlap)
              </Text>
            </Pressable>
          )}

          <Pressable
            onPress={() => void handleTestHaptics()}
            style={({ pressed }) => [
              styles.secondaryButton,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
                opacity: pressed ? 0.8 : 1,
              },
            ]}
          >
            <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
              Test Haptics (expo-haptics)
            </Text>
          </Pressable>

          <Pressable
            onPress={() => void handleTestFirebaseLeague()}
            disabled={leagueLoading}
            style={({ pressed }) => [
              styles.secondaryButton,
              {
                backgroundColor: theme.surface,
                borderColor: theme.border,
                opacity: pressed || leagueLoading ? 0.72 : 1,
              },
            ]}
          >
            {leagueLoading ? (
              <ActivityIndicator size="small" color={theme.accent} />
            ) : (
              <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
                Test Firebase League Fetch (Top 15)
              </Text>
            )}
          </Pressable>

          <View style={styles.splitRow}>
            <Pressable
              onPress={handleToggleTheme}
              style={({ pressed }) => [
                styles.secondaryButton,
                styles.halfButton,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
                Toggle Theme
              </Text>
            </Pressable>

            <Pressable
              onPress={handleToggleLocale}
              style={({ pressed }) => [
                styles.secondaryButton,
                styles.halfButton,
                {
                  backgroundColor: theme.surface,
                  borderColor: theme.border,
                  opacity: pressed ? 0.8 : 1,
                },
              ]}
            >
              <Text style={[styles.secondaryButtonText, { color: theme.text }]}>
                Lang: {locale.toUpperCase()}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Live Verification Output */}
        <View
          style={[
            styles.card,
            { backgroundColor: theme.codeBg, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.logLabel, { color: theme.accent }]}>LIVE STATUS</Text>
          <Text style={[styles.logText, { color: theme.text }]}>{statusLog}</Text>

          {leaguePlayers !== null && (
            <View style={[styles.leagueList, { borderTopColor: theme.border }]}>
              {leagueError && (
                <Text style={[styles.errorText, { color: theme.error }]}>
                  Error: {leagueError}
                </Text>
              )}
              {leaguePlayers.length === 0 ? (
                <Text style={[styles.helperLine, { color: theme.textMuted }]}>
                  Belum ada pemain di liga minggu ini (0 fake bots).
                </Text>
              ) : (
                leaguePlayers.slice(0, 5).map((player, idx) => (
                  <View key={player.playerId} style={styles.playerRow}>
                    <Text style={[styles.playerName, { color: theme.text }]}>
                      #{idx + 1} {player.name} (@{player.username})
                    </Text>
                    <Text style={[styles.playerXp, { color: theme.accent }]}>
                      {player.xp} XP
                    </Text>
                  </View>
                ))
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.flexOne}>
      <SafeAreaProvider>
        <BitloopNativeShell />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flexOne: {
    flex: 1,
  },
  safeRoot: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingVertical: 16,
    gap: 14,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flexShrink: 1,
  },
  emblemTile: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  brandSub: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  pillBadge: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  pillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 10,
  },
  cardEyebrow: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  metricsGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  metricBox: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '800',
  },
  metricLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  helperLine: {
    fontSize: 12,
    lineHeight: 18,
  },
  noticeBanner: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  noticeText: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 18,
  },
  controlsStack: {
    gap: 10,
  },
  splitRow: {
    flexDirection: 'row',
    gap: 10,
  },
  halfButton: {
    flex: 1,
  },
  primaryButton: {
    minHeight: 50,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  primaryButtonText: {
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryButton: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
  },
  secondaryButtonText: {
    fontSize: 14,
    fontWeight: '700',
  },
  logLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  logText: {
    fontSize: 13,
    lineHeight: 19,
  },
  leagueList: {
    borderTopWidth: 1,
    paddingTop: 10,
    gap: 6,
  },
  errorText: {
    fontSize: 12,
    fontWeight: '700',
  },
  playerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  playerName: {
    fontSize: 13,
    fontWeight: '600',
    flexShrink: 1,
  },
  playerXp: {
    fontSize: 13,
    fontWeight: '800',
  },
});
