import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useOverlayPortal } from '../context/OverlayPortalContext';
import { useTheme } from '../context/ThemeContext';
import { APP_NAME, APP_SEMVER, getStrings } from '../l10n/strings';
import { AppLocale, CourseMeta, UserProgress } from '../models/types';
import {
  isBittyVoiceSupportedForLocale,
  playBittyVoice,
  playNativeSfx,
  triggerNativeHaptic,
} from '../services/audioService';
import { pickNextBittyLine } from '../utils/bittyDialogue';
import { getCourseMetaProgress, getTotalStars } from '../utils/lessonEngine';
import { getPersonalizedTimeGreeting } from '../utils/timeLocale';
import { AboutAwanSheet } from '../components/AboutAwanSheet';
import { AnimatedPresence } from '../components/AnimatedPresence';
import { AppText } from '../components/AppText';
import { BittyMascot } from '../components/BittyMascot';
import { CheatSheetsLibraryModal } from '../components/CheatSheetsLibraryModal';
import { CoursesFolderModal } from '../components/CoursesFolderModal';
import { FolderIcon3D } from '../components/FolderIcon3D';
import { NativeOriginRect } from '../components/FolderPopup';
import { MainLoopWireframe } from '../components/MainLoopWireframe';
import { TactilePressable } from '../components/TactileButton';
import {
  ChevronIcon,
  CoinsIcon,
  FlameIcon,
  HelpIcon,
  InfoIcon,
  LanguageIcon,
  PlayIcon,
  StarIcon,
  UploadIcon,
  VolumeIcon,
  ZapIcon,
} from '../components/Icons';

interface HomeScreenProps {
  progress: UserProgress;
  catalog: CourseMeta[];
  onContinueCourse: () => void;
  onSelectCourse: (courseId: string) => void;
  onOpenImportProgress: () => void;
  onOpenResourceShop: () => void;
  onStartTour: () => void;
  onRegisterTourTarget?: (targetId: string, node: React.ComponentRef<typeof View> | null) => void;
  onToggleBittyVoice: () => void;
  onRefreshSync: () => Promise<void>;
  onRecordCheatSheetRead?: () => void;
  onOpenReleaseNotes?: () => void;
  allowWelcomeVoice?: boolean;
  isActive?: boolean;
}

const EASTER_EGG_POOL: Record<AppLocale, readonly string[]> = {
  id: [
    'gratis btw',
    'di laptopku aman kok',
    'lupa ctrl+s ya?',
    '0 error, 14 warning',
    'jangan disentuh, lagi jalan',
    'console.log("tes")',
    'git commit -m "fix"',
    'dibikin jam 2 pagi',
    'kodingan kemarin, hari ini lupa',
    'kalo aneh coba refresh',
  ],
  en: [
    'free btw',
    'works on my machine',
    'forgot to save?',
    '0 errors, 14 warnings',
    "don't touch it, it works",
    'console.log("here")',
    'git commit -m "fix"',
    'built at 2am',
    'wrote it yesterday, forgot today',
    'if weird, try refreshing',
  ],
};

/**
 * Isolated 1-minute local time-of-day greeting ticker (never re-renders HomeScreen).
 */
const TimeGreetingText: React.FC<{
  locale: AppLocale;
  displayName?: string;
}> = React.memo(({ locale, displayName }) => {
  const { theme } = useTheme();
  const [tick, setTick] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setTick(Date.now()), 60_000);
    return () => clearInterval(id);
  }, []);

  const greeting = useMemo(
    () => getPersonalizedTimeGreeting(locale, displayName, new Date(tick)),
    [locale, displayName, tick]
  );

  return (
    <AppText
      weight="semiBold"
      style={[styles.greetingText, { color: theme.textMuted }]}
      numberOfLines={1}
    >
      {greeting}
    </AppText>
  );
});

const InlineEasterEggPill: React.FC<{ text: string; compactRow?: boolean }> = React.memo(
  ({ text, compactRow = false }) => {
    const { theme } = useTheme();
    return (
      <View
        style={[
          styles.easterPill,
          compactRow ? styles.easterPillCompact : styles.easterPillFull,
          { borderColor: theme.border },
        ]}
      >
        <AppText
          weight="medium"
          style={[styles.easterText, { color: theme.textMuted }]}
          numberOfLines={compactRow ? 1 : 2}
        >
          • {text}
        </AppText>
      </View>
    );
  }
);

let sessionWelcomeVoicePlayed = false;

export const HomeScreen: React.FC<HomeScreenProps> = React.memo(({
  progress,
  catalog,
  onContinueCourse,
  onSelectCourse,
  onOpenImportProgress,
  onOpenResourceShop,
  onStartTour,
  onRegisterTourTarget,
  onToggleBittyVoice,
  onRefreshSync,
  onRecordCheatSheetRead,
  onOpenReleaseNotes,
  allowWelcomeVoice = true,
  isActive = true,
}) => {
  const { theme } = useTheme();
  const { measureRelativeToRoot } = useOverlayPortal();
  const locale = progress.settings.locale;
  const strings = useMemo(() => getStrings(locale), [locale]);
  const personality = progress.settings.bittyPersonality ?? 'normal';
  const hapticsOn = progress.settings.hapticsEnabled;
  const soundOn = progress.settings.soundEnabled;
  const animOn = progress.settings.animationsEnabled;
  // Defer resuming continuous idle loops by ~200ms whenever Home becomes active so tab slide never drops a frame
  const [deferredIdleActive, setDeferredIdleActive] = useState(isActive);
  useEffect(() => {
    if (!isActive) {
      setDeferredIdleActive(false);
      return;
    }
    const timer = setTimeout(() => setDeferredIdleActive(true), 200);
    return () => clearTimeout(timer);
  }, [isActive]);
  const idleAnimOn = animOn && deferredIdleActive;
  const voiceOn = progress.settings.bittyVoiceEnabled ?? true;
  const sfxVolume = progress.settings.sfxVolume ?? 70;
  const voiceSupported = isBittyVoiceSupportedForLocale(locale);
  const learnerName = progress.profile.displayName?.trim() || strings.motivationalFallbackName;

  const [refreshing, setRefreshing] = useState(false);
  const [dockTab, setDockTab] = useState<'recent' | 'stats'>('recent');

  // 3D Folder Popup states + live icon origin rects
  const coursesIconRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const syntaxIconRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [coursesEjected, setCoursesEjected] = useState(false);
  const [coursesOrigin, setCoursesOrigin] = useState<NativeOriginRect | null>(null);

  const [syntaxOpen, setSyntaxOpen] = useState(false);
  const [syntaxEjected, setSyntaxEjected] = useState(false);
  const [syntaxOrigin, setSyntaxOrigin] = useState<NativeOriginRect | null>(null);

  // Exact 1:1 modals: v1.6.0 -> ReleaseNotesSheet (owned by App), (i) -> AboutAwanSheet
  const [aboutOpen, setAboutOpen] = useState(false);

  // Interactive Bitty tap toast
  const [bittyMood, setBittyMood] = useState<'welcome' | 'happy' | 'easterEgg'>('welcome');
  const [bittyToast, setBittyToast] = useState<string | null>(null);
  const [bittyTick, setBittyTick] = useState(1);
  const rapidTapRef = useRef<number[]>([]);
  const moodTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const easterEggs = useMemo(() => {
    const pool = [...EASTER_EGG_POOL[locale]];
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    return pool.slice(0, 4);
  }, [locale]);

  useEffect(() => {
    if (allowWelcomeVoice && voiceSupported && voiceOn && !sessionWelcomeVoicePlayed) {
      sessionWelcomeVoicePlayed = true;
      void playBittyVoice('welcome_back', {
        locale,
        personality,
        enabled: true,
        volumePercent: sfxVolume,
      });
    }
  }, [allowWelcomeVoice, voiceSupported, voiceOn, locale, personality, sfxVolume]);

  useEffect(() => {
    return () => {
      if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const activeCourse = useMemo(
    () => catalog.find((c) => c.id === progress.activeCourseId) ?? catalog[0],
    [catalog, progress.activeCourseId]
  );

  const totalStars = useMemo(() => getTotalStars(progress.lessonStars), [progress.lessonStars]);

  const unlockedSyntaxCounts = useMemo(() => {
    let unlocked = 0;
    let total = 0;
    for (const meta of catalog) {
      const prog = getCourseMetaProgress(meta, progress.completedLessonIds, progress.lessonStars);
      unlocked += prog.unlockedUnits;
      total += prog.totalUnits;
    }
    return { unlocked, total };
  }, [catalog, progress.completedLessonIds, progress.lessonStars]);

  const recentCourses = useMemo(() => {
    const completedSet = new Set(progress.completedLessonIds);
    const partialIds = new Set(
      Object.entries(progress.lessonPartsCompleted ?? {})
        .filter(([, count]) => count > 0)
        .map(([id]) => id)
    );
    if (completedSet.size === 0 && partialIds.size === 0) return [];
    const touched = new Set<string>(progress.recentCourseIds ?? []);
    for (const meta of catalog) {
      if (meta.unitLessonIds.some((u) => u.some((l) => completedSet.has(l) || partialIds.has(l)))) {
        touched.add(meta.id);
      }
    }
    return Array.from(touched)
      .map((id) => catalog.find((c) => c.id === id))
      .filter((c): c is CourseMeta => Boolean(c))
      .map((meta) => ({
        meta,
        summary: getCourseMetaProgress(meta, progress.completedLessonIds, progress.lessonStars),
      }))
      .slice(0, 2);
  }, [catalog, progress.completedLessonIds, progress.lessonPartsCompleted, progress.recentCourseIds, progress.lessonStars]);

  const openCoursesFolder = () => {
    void triggerNativeHaptic('tap', hapticsOn);
    playNativeSfx('tap', soundOn, sfxVolume);
    void measureRelativeToRoot(coursesIconRef.current).then((rect) => {
      setCoursesOrigin(rect);
      setCoursesOpen(true);
    });
  };

  const openSyntaxFolder = () => {
    void triggerNativeHaptic('tap', hapticsOn);
    playNativeSfx('tap', soundOn, sfxVolume);
    onRecordCheatSheetRead?.();
    void measureRelativeToRoot(syntaxIconRef.current).then((rect) => {
      setSyntaxOrigin(rect);
      setSyntaxOpen(true);
    });
  };

  const handleTapBitty = () => {
    const now = Date.now();
    const recent = rapidTapRef.current.filter((t) => now - t <= 1200);
    recent.push(now);
    rapidTapRef.current = recent;

    const isRapid = recent.length >= 3;
    setBittyTick((n) => n + 1);

    if (isRapid) {
      rapidTapRef.current = [];
      void triggerNativeHaptic('levelUp', hapticsOn);
      playNativeSfx('combo', soundOn, sfxVolume);
      if (voiceSupported && voiceOn) {
        void playBittyVoice('bitty_rapid_tap', {
          locale,
          personality,
          enabled: true,
          volumePercent: sfxVolume,
        });
      }
      setBittyMood('easterEgg');
      setBittyToast(pickNextBittyLine(personality, 'rapidTap', locale, learnerName));
    } else {
      void triggerNativeHaptic('tap', hapticsOn);
      playNativeSfx('tap', soundOn, sfxVolume);
      if (voiceSupported && voiceOn) {
        void playBittyVoice('bitty_tap', {
          locale,
          personality,
          enabled: true,
          volumePercent: sfxVolume,
        });
      }
      setBittyMood('happy');
      setBittyToast(pickNextBittyLine(personality, 'welcomeTip', locale, learnerName));
    }

    if (moodTimerRef.current) clearTimeout(moodTimerRef.current);
    moodTimerRef.current = setTimeout(() => setBittyMood('welcome'), isRapid ? 1600 : 1000);

    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setBittyToast(null), 3200);
  };

  const handlePullRefresh = async () => {
    setRefreshing(true);
    void triggerNativeHaptic('selection', hapticsOn);
    try {
      await onRefreshSync();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <View style={styles.root}>
      <ScrollView
        contentContainerStyle={styles.scrollBody}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => void handlePullRefresh()}
            tintColor={theme.accent}
            colors={[theme.accent]}
          />
        }
      >
        {/* Top Utility Header: Brand + Version Pill | Speaker + Info + Help */}
        <View style={styles.topBar}>
          <View style={styles.brandGroup}>
            <AppText weight="extraBold" style={[styles.brandWordmark, { color: theme.text }]}>
              {APP_NAME}
            </AppText>
            <TactilePressable
              onPress={() => {
                void triggerNativeHaptic('selection', hapticsOn);
                playNativeSfx('tap', soundOn, sfxVolume);
                onOpenReleaseNotes?.();
              }}
              style={[
                styles.versionPill,
                { backgroundColor: theme.accentSoft, borderColor: theme.accent },
              ]}
            >
              <AppText weight="bold" tabular style={[styles.versionText, { color: theme.accent }]}>
                v{APP_SEMVER}
              </AppText>
            </TactilePressable>
          </View>

          <View style={styles.topUtilityGroup}>
            {voiceSupported && (
              <TactilePressable
                onPress={() => {
                  void triggerNativeHaptic('selection', hapticsOn);
                  onToggleBittyVoice();
                }}
                accessibilityLabel={voiceOn ? strings.bittyVoiceOnLabel : strings.bittyVoiceOffLabel}
                style={[
                  styles.utilityBtn,
                  {
                    backgroundColor: voiceOn ? theme.surface : theme.surfaceElevated,
                    borderColor: theme.border,
                  },
                ]}
              >
                <VolumeIcon
                  size={19}
                  color={voiceOn ? theme.accent : theme.textMuted}
                  muted={!voiceOn}
                />
              </TactilePressable>
            )}

            <TactilePressable
              onPress={() => {
                void triggerNativeHaptic('selection', hapticsOn);
                setAboutOpen(true);
              }}
              accessibilityLabel={strings.aboutAppAria}
              style={[
                styles.utilityBtn,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <InfoIcon size={19} color={theme.text} />
            </TactilePressable>

            <TactilePressable
              onPress={() => {
                void triggerNativeHaptic('selection', hapticsOn);
                onStartTour();
              }}
              accessibilityLabel={strings.helpGuideAria}
              style={[
                styles.utilityBtn,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <HelpIcon size={19} color={theme.text} />
            </TactilePressable>
          </View>
        </View>

        {/* Easter-Egg Slot 1: Top-right open canvas space */}
        <View style={styles.easterTopRight}>
          <InlineEasterEggPill text={easterEggs[0]} />
        </View>

        {/* Compact Symmetrical 2-Column Hero */}
        <View style={styles.heroGrid}>
          {/* Left Column: Frameless 3D Folder Triggers with measureInWindow origin refs */}
          <View style={styles.heroLeftCol}>
            <View
              ref={(el) => onRegisterTourTarget?.('tour-all-courses', el)}
              collapsable={false}
              style={styles.flexOne}
            >
              <Pressable
                onPress={openCoursesFolder}
                style={({ pressed }) => [
                  styles.framelessFolderBtn,
                  { opacity: pressed ? 0.84 : 1, transform: [{ scale: pressed ? 0.96 : 1 }] },
                ]}
              >
                <View ref={coursesIconRef} collapsable={false} style={styles.folderIconHost}>
                  <FolderIcon3D
                    variant="courses"
                    size={48}
                    isEjected={coursesEjected}
                    animationsEnabled={animOn}
                  />
                </View>
                <AppText weight="bold" style={[styles.folderLabel, { color: theme.text }]}>
                  {strings.allCourses}
                </AppText>
              </Pressable>
            </View>

            <View
              ref={(el) => onRegisterTourTarget?.('tour-cheat-sheets', el)}
              collapsable={false}
              style={styles.flexOne}
            >
              <Pressable
                onPress={openSyntaxFolder}
                style={({ pressed }) => [
                  styles.framelessFolderBtn,
                  { opacity: pressed ? 0.84 : 1, transform: [{ scale: pressed ? 0.96 : 1 }] },
                ]}
              >
                <View ref={syntaxIconRef} collapsable={false} style={styles.folderIconHost}>
                  <FolderIcon3D
                    variant="syntax"
                    size={48}
                    isEjected={syntaxEjected}
                    animationsEnabled={animOn}
                  />
                </View>
                <AppText weight="bold" style={[styles.folderLabel, { color: theme.text }]}>
                  {strings.cheatSheetsLibrary}
                </AppText>
                <View style={[styles.syntaxCountBadge, { backgroundColor: theme.accentSoft }]}>
                  <AppText weight="semiBold" tabular style={[styles.syntaxCountText, { color: theme.accent }]}>
                    {unlockedSyntaxCounts.unlocked}/{unlockedSyntaxCounts.total}
                  </AppText>
                </View>
              </Pressable>
            </View>
          </View>

          {/* Right Column: Centered Bitty + Transparent main.loop (exact target for Tour Step 1/6) */}
          <View
            ref={(el) => onRegisterTourTarget?.('tour-welcome-hero', el)}
            collapsable={false}
            style={styles.heroRightCol}
          >
            <TactilePressable
              onPress={handleTapBitty}
              accessibilityLabel={strings.bittyTapAria}
              style={[
                styles.bittyBtnBox,
                {
                  backgroundColor: theme.surface,
                  borderColor: bittyMood === 'easterEgg' ? theme.accent : theme.border,
                },
              ]}
            >
              <BittyMascot
                mood={bittyMood}
                personality={personality}
                size={40}
                animationsEnabled={idleAnimOn}
                bounceTrigger={bittyTick}
              />
            </TactilePressable>

            <MainLoopWireframe
              badgeText={strings.offlineStudioBadge}
              animationsEnabled={idleAnimOn}
              compact
            />
          </View>
        </View>

        {/* Easter-Egg Slot 2: Centered gap between Hero and Studio Tray */}
        <View style={styles.easterCenter}>
          <InlineEasterEggPill text={easterEggs[1]} />
        </View>

        {/* Unified Minimalist Studio Tray */}
        <View
          style={[
            styles.studioTray,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <TimeGreetingText locale={locale} displayName={progress.profile.displayName} />

          {/* 2 Equal Compact Action Cards: Continue Learning + Import Progress */}
          <View
            ref={(el) => onRegisterTourTarget?.('tour-continue-import', el)}
            collapsable={false}
            style={styles.actionGrid}
          >
            <View style={styles.flexOne}>
              <TactilePressable
                onPress={() => {
                  void triggerNativeHaptic('tap', hapticsOn);
                  playNativeSfx('tap', soundOn, sfxVolume);
                  onContinueCourse();
                }}
                style={[
                  styles.actionCard,
                  styles.actionCardPrimary,
                  {
                    backgroundColor: theme.accent,
                    borderColor: theme.accentDepth,
                  },
                ]}
              >
                <View style={[styles.actionIconBox, { backgroundColor: 'rgba(0,0,0,0.14)' }]}>
                  <PlayIcon size={16} color={theme.onAccent} filled />
                </View>
                <View style={styles.actionTextBlock}>
                  <AppText
                    weight="bold"
                    style={[styles.actionTitle, { color: theme.onAccent }]}
                    numberOfLines={1}
                  >
                    {strings.continueLearning}
                  </AppText>
                  <AppText
                    weight="medium"
                    style={[styles.actionSub, { color: theme.onAccent, opacity: 0.86 }]}
                    numberOfLines={1}
                  >
                    {activeCourse ? activeCourse.title[locale] : strings.continueLearningDesc}
                  </AppText>
                </View>
              </TactilePressable>
            </View>

            <View style={styles.flexOne}>
              <TactilePressable
                onPress={() => {
                  void triggerNativeHaptic('selection', hapticsOn);
                  playNativeSfx('tap', soundOn, sfxVolume);
                  onOpenImportProgress();
                }}
                style={[
                  styles.actionCard,
                  {
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                  },
                ]}
              >
                <View
                  style={[
                    styles.actionIconBox,
                    { backgroundColor: theme.surfaceElevated, borderColor: theme.border, borderWidth: 1 },
                  ]}
                >
                  <UploadIcon size={16} color={theme.accent} />
                </View>
                <View style={styles.actionTextBlock}>
                  <AppText weight="bold" style={[styles.actionTitle, { color: theme.text }]} numberOfLines={1}>
                    {strings.importProgressShort}
                  </AppText>
                  <AppText weight="regular" style={[styles.actionSub, { color: theme.textMuted }]} numberOfLines={1}>
                    {strings.importProgressCompactDesc}
                  </AppText>
                </View>
              </TactilePressable>
            </View>
          </View>

          {/* Inner Card: Segmented Recent / Stats Panel + Centered Point Shop Strip */}
          <View style={[styles.dockInnerCard, { backgroundColor: theme.bg, borderColor: theme.border }]}>
            <View style={[styles.segmentedTrack, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <Pressable
                onPress={() => {
                  if (dockTab !== 'recent') {
                    void triggerNativeHaptic('selection', hapticsOn);
                    setDockTab('recent');
                  }
                }}
                style={[
                  styles.segmentBtn,
                  dockTab === 'recent' && { backgroundColor: theme.surfaceElevated },
                ]}
              >
                <AppText
                  weight="bold"
                  style={[
                    styles.segmentLabel,
                    { color: dockTab === 'recent' ? theme.text : theme.textMuted },
                  ]}
                  numberOfLines={1}
                >
                  {strings.dockTabRecent}
                </AppText>
                <View
                  style={[
                    styles.segmentBadge,
                    {
                      backgroundColor: dockTab === 'recent' ? theme.accentSoft : theme.bg,
                    },
                  ]}
                >
                  <AppText
                    weight="bold"
                    tabular
                    style={[
                      styles.segmentBadgeText,
                      { color: dockTab === 'recent' ? theme.accent : theme.textMuted },
                    ]}
                  >
                    {recentCourses.length}
                  </AppText>
                </View>
              </Pressable>

              <Pressable
                onPress={() => {
                  if (dockTab !== 'stats') {
                    void triggerNativeHaptic('selection', hapticsOn);
                    setDockTab('stats');
                  }
                }}
                style={[
                  styles.segmentBtn,
                  dockTab === 'stats' && { backgroundColor: theme.surfaceElevated },
                ]}
              >
                <AppText
                  weight="bold"
                  style={[
                    styles.segmentLabel,
                    { color: dockTab === 'stats' ? theme.text : theme.textMuted },
                  ]}
                  numberOfLines={1}
                >
                  {strings.dockTabStats}
                </AppText>
                <View
                  style={[
                    styles.segmentBadge,
                    {
                      backgroundColor: dockTab === 'stats' ? theme.accentSoft : theme.bg,
                    },
                  ]}
                >
                  <AppText
                    weight="bold"
                    tabular
                    style={[
                      styles.segmentBadgeText,
                      { color: dockTab === 'stats' ? theme.accent : theme.textMuted },
                    ]}
                  >
                    {progress.xp} XP
                  </AppText>
                </View>
              </Pressable>
            </View>

            {/* Tab Panel Content */}
            {dockTab === 'recent' ? (
              <Animated.View
                key="dock-recent"
                entering={animOn ? FadeIn.duration(170) : undefined}
                style={styles.dockBody}
              >
                {recentCourses.length === 0 && activeCourse ? (
                  <TactilePressable
                    onPress={() => {
                      void triggerNativeHaptic('tap', hapticsOn);
                      onContinueCourse();
                    }}
                    style={[
                      styles.recentRow,
                      { backgroundColor: theme.surface, borderColor: theme.border },
                    ]}
                  >
                    <View style={[styles.recentIconBox, { backgroundColor: theme.accentSoft }]}>
                      <LanguageIcon languageKey={activeCourse.languageKey} size={17} color={theme.accent} />
                    </View>
                    <View style={styles.flexOne}>
                      <AppText weight="bold" style={[styles.recentTitle, { color: theme.text }]} numberOfLines={1}>
                        {activeCourse.title[locale]}
                      </AppText>
                      <AppText weight="regular" style={[styles.recentSub, { color: theme.textMuted }]} numberOfLines={1}>
                        {strings.dockStartFirstLesson}
                      </AppText>
                    </View>
                    <View style={[styles.recentArrowCircle, { backgroundColor: theme.accentSoft }]}>
                      <ChevronIcon direction="right" size={16} color={theme.accent} />
                    </View>
                  </TactilePressable>
                ) : (
                  recentCourses.map(({ meta, summary }) => (
                    <TactilePressable
                      key={meta.id}
                      onPress={() => {
                        void triggerNativeHaptic('tap', hapticsOn);
                        onSelectCourse(meta.id);
                      }}
                      style={[
                        styles.recentRow,
                        { backgroundColor: theme.surface, borderColor: theme.border },
                      ]}
                    >
                      <View style={[styles.recentIconBox, { backgroundColor: theme.accentSoft }]}>
                        <LanguageIcon languageKey={meta.languageKey} size={17} color={theme.accent} />
                      </View>
                      <View style={styles.flexOne}>
                        <AppText weight="bold" style={[styles.recentTitle, { color: theme.text }]} numberOfLines={1}>
                          {meta.title[locale]}
                        </AppText>
                        <AppText weight="medium" tabular style={[styles.recentSub, { color: theme.textMuted }]}>
                          {strings.unitLabel(summary.unlockedUnits)}/{summary.totalUnits}
                        </AppText>
                      </View>
                      <View style={styles.recentRight}>
                        <AppText weight="bold" tabular style={[styles.recentPct, { color: theme.accent }]}>
                          {summary.percent}%
                        </AppText>
                        <AppText weight="medium" tabular style={[styles.recentSub, { color: theme.textMuted }]}>
                          {summary.completedLessons}/{summary.totalLessons}
                        </AppText>
                      </View>
                    </TactilePressable>
                  ))
                )}
              </Animated.View>
            ) : (
              <Animated.View
                key="dock-stats"
                entering={animOn ? FadeIn.duration(170) : undefined}
                style={styles.statsGrid}
              >
                <View style={[styles.statBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                  <View style={styles.statTopRow}>
                    <ZapIcon size={12} color={theme.accent} />
                    <AppText weight="medium" style={[styles.statLabel, { color: theme.textMuted }]} numberOfLines={1}>
                      {strings.totalXp}
                    </AppText>
                  </View>
                  <AppText weight="bold" tabular style={[styles.statValue, { color: theme.text }]}>
                    {progress.xp} XP
                  </AppText>
                </View>

                <View style={[styles.statBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                  <View style={styles.statTopRow}>
                    <FlameIcon size={12} color={theme.warning} />
                    <AppText weight="medium" style={[styles.statLabel, { color: theme.textMuted }]} numberOfLines={1}>
                      {strings.streak}
                    </AppText>
                  </View>
                  <AppText weight="bold" tabular style={[styles.statValue, { color: theme.text }]}>
                    {progress.streak} {strings.days}
                  </AppText>
                </View>

                <View style={[styles.statBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                  <View style={styles.statTopRow}>
                    <StarIcon size={12} color={theme.warning} filled />
                    <AppText weight="medium" style={[styles.statLabel, { color: theme.textMuted }]} numberOfLines={1}>
                      {strings.totalStars}
                    </AppText>
                  </View>
                  <AppText weight="bold" tabular style={[styles.statValue, { color: theme.text }]}>
                    {totalStars}
                  </AppText>
                </View>

                <View style={[styles.statBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                  <View style={styles.statTopRow}>
                    <CoinsIcon size={12} color={theme.accent} />
                    <AppText weight="medium" style={[styles.statLabel, { color: theme.textMuted }]} numberOfLines={1}>
                      {strings.points}
                    </AppText>
                  </View>
                  <AppText weight="bold" tabular style={[styles.statValue, { color: theme.text }]}>
                    {progress.points}
                  </AppText>
                </View>
              </Animated.View>
            )}

            {/* Centered Point Shop Footer Strip */}
            <Pressable
              onPress={() => {
                void triggerNativeHaptic('tap', hapticsOn);
                playNativeSfx('tap', soundOn, sfxVolume);
                onOpenResourceShop();
              }}
              style={[styles.pointShopStrip, { borderTopColor: theme.border }]}
            >
              <AppText weight="semiBold" tabular style={[styles.pointShopText, { color: theme.accent }]}>
                {progress.points} {strings.points}
              </AppText>
              <AppText weight="medium" style={[styles.pointShopDot, { color: theme.textMuted }]}>
                •
              </AppText>
              <AppText weight="semiBold" style={[styles.pointShopText, { color: theme.accent }]}>
                {strings.pointShopShort}
              </AppText>
            </Pressable>
          </View>
        </View>

        {/* Easter-Egg Slots 3 & 4 cleanly above Floating Pill Bottom Nav */}
        <View style={styles.easterBottomRow}>
          <InlineEasterEggPill text={easterEggs[2]} compactRow />
          <InlineEasterEggPill text={easterEggs[3]} compactRow />
        </View>
      </ScrollView>

      {/* Floating Top Bitty Tap Toast (smooth GPU enter & exit, zero layout shift) */}
      <AnimatedPresence
        visible={Boolean(bittyToast)}
        animationsEnabled={animOn}
        pointerEvents="none"
        style={styles.toastHost}
      >
        <View
          style={[
            styles.toastBox,
            {
              backgroundColor: theme.surface,
              borderColor: bittyMood === 'easterEgg' ? theme.accent : theme.border,
            },
          ]}
        >
          <AppText weight="medium" style={[styles.toastText, { color: theme.text }]}>
            {bittyToast}
          </AppText>
        </View>
      </AnimatedPresence>

      {/* 3D Folder Spring-Morph Popups (Daftar Kursus & Ringkasan Sintaks) */}
      <CoursesFolderModal
        visible={coursesOpen}
        originRect={coursesOrigin}
        onFlightStateChange={setCoursesEjected}
        catalog={catalog}
        progress={progress}
        onSelectCourse={onSelectCourse}
        onContinueActiveCourse={onContinueCourse}
        onOpenPointShop={onOpenResourceShop}
        onClose={() => setCoursesOpen(false)}
      />

      <CheatSheetsLibraryModal
        visible={syntaxOpen}
        originRect={syntaxOrigin}
        onFlightStateChange={setSyntaxEjected}
        catalog={catalog}
        progress={progress}
        onClose={() => setSyntaxOpen(false)}
      />

      {/* Exact 1:1 About Awan Slide-Up Sheet (triggered by (i) Info button) */}
      <AboutAwanSheet
        visible={aboutOpen}
        locale={locale}
        strings={strings}
        hapticsEnabled={hapticsOn}
        animationsEnabled={animOn}
        onClose={() => setAboutOpen(false)}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  root: { flex: 1 },
  flexOne: { flex: 1 },
  scrollBody: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 132,
    gap: 10,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  brandWordmark: {
    fontSize: 23,
    lineHeight: 27,
    letterSpacing: -0.5,
    includeFontPadding: false,
  },
  versionPill: {
    paddingHorizontal: 7,
    paddingVertical: 2.5,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  versionText: {
    fontSize: 10,
    lineHeight: 13,
    includeFontPadding: false,
  },
  topUtilityGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  utilityBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  easterTopRight: {
    alignItems: 'flex-end',
    paddingHorizontal: 2,
  },
  easterCenter: {
    alignItems: 'center',
    paddingVertical: 2,
  },
  easterBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 2,
    paddingTop: 2,
  },
  easterPill: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 4,
    opacity: 0.5,
  },
  easterPillFull: {
    maxWidth: '94%',
  },
  easterPillCompact: {
    maxWidth: '48.5%',
    flexShrink: 1,
  },
  easterText: {
    fontSize: 10.5,
  },
  heroGrid: {
    flexDirection: 'row',
    alignItems: 'stretch',
    gap: 10,
  },
  heroLeftCol: {
    width: '37%',
    justifyContent: 'space-between',
    gap: 10,
  },
  framelessFolderBtn: {
    flex: 1,
    minHeight: 100,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 6,
    paddingVertical: 8,
  },
  folderIconHost: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  folderLabel: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 15,
  },
  syntaxCountBadge: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  syntaxCountText: {
    fontSize: 10,
  },
  heroRightCol: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    position: 'relative',
    overflow: 'hidden',
    borderRadius: 18,
  },
  bittyBtnBox: {
    width: 50,
    height: 50,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  studioTray: {
    borderRadius: 26,
    borderWidth: 1,
    padding: 13,
    gap: 11,
  },
  greetingText: {
    fontSize: 12,
    paddingHorizontal: 2,
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  actionCard: {
    minHeight: 88,
    borderRadius: 18,
    borderWidth: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  actionCardPrimary: {
    borderBottomWidth: 3.5,
  },
  actionIconBox: {
    width: 36,
    height: 36,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionTextBlock: {
    marginTop: 10,
  },
  actionTitle: {
    fontSize: 13.5,
    lineHeight: 17,
  },
  actionSub: {
    fontSize: 11.5,
    marginTop: 2,
  },
  dockInnerCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 12,
    gap: 10,
  },
  segmentedTrack: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    padding: 4,
    gap: 6,
  },
  segmentBtn: {
    flex: 1,
    minHeight: 40,
    borderRadius: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 8,
  },
  segmentLabel: { fontSize: 12 },
  segmentBadge: {
    borderRadius: 999,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  segmentBadgeText: { fontSize: 10 },
  dockBody: { gap: 8 },
  recentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 56,
    borderRadius: 15,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  recentIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recentTitle: { fontSize: 13.5 },
  recentSub: { fontSize: 11, marginTop: 1 },
  recentRight: { alignItems: 'flex-end' },
  recentPct: { fontSize: 12 },
  recentArrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  statBox: {
    width: '48.5%',
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 9,
    gap: 3,
  },
  statTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statLabel: { fontSize: 11 },
  statValue: { fontSize: 14 },
  pointShopStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderTopWidth: 1,
    paddingTop: 10,
    minHeight: 34,
  },
  pointShopText: { fontSize: 12 },
  pointShopDot: { fontSize: 12 },
  toastHost: {
    position: 'absolute',
    top: 58,
    left: 16,
    right: 16,
    alignItems: 'center',
    zIndex: 35,
  },
  toastBox: {
    maxWidth: 340,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 10,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.24,
    shadowRadius: 12,
  },
  toastText: {
    fontSize: 12.5,
    lineHeight: 18,
    textAlign: 'center',
  },
  infoSheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  infoSheetBody: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 24,
  },
  infoTitle: { fontSize: 17 },
  miniCloseBtn: {
    width: 38,
    height: 38,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoBody: { fontSize: 13.5, lineHeight: 21 },
});
