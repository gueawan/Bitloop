import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, BackHandler, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  runOnJS,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { OverlayPortalProvider } from './src/context/OverlayPortalContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { useBitloopFonts } from './src/theme/typography';
import { getStrings, APP_SEMVER } from './src/l10n/strings';
import {
  AppSettings,
  AvatarConfig,
  Course,
  Lesson,
  Unit,
  UserProgress,
} from './src/models/types';
import { getCourseCatalog, loadCourseById } from './src/services/courseRepository';
import {
  flushPendingProgressSave,
  getLastSeenChangelogVersion,
  hasCompletedOnboarding,
  hasCompletedTour,
  loadUserProgress,
  markChangelogVersionSeen,
  markOnboardingCompleted,
  markTourCompleted,
  saveUserProgress,
  saveUserProgressDebounced,
  wipeAllAppData,
} from './src/services/storageService';
import {
  flushPendingLeagueSync,
  syncMyLeagueScore,
} from './src/services/leagueService';
import {
  syncAllRemoteContent,
  UpdateOffer,
} from './src/services/remoteSyncService';
import {
  haptics,
  isBittyVoiceSupportedForLocale,
  playNativeSfx,
  playNativeSfxAuto,
  preloadNativeSfx,
  releaseNativeSfx,
  stopBittyVoice,
  syncGlobalHapticsEnabled,
  syncGlobalSfxSettings,
} from './src/services/audioService';
import {
  applyLessonPartCompletion,
  applyRedeemBundleToProgress,
  claimUnitBonusChest,
  computeUpdatedStreak,
  createInitialProgress,
  exchangePointsForClue,
  exchangePointsForHeart,
  getLessonNodeStatus,
  RedeemRewardBundle,
} from './src/utils/lessonEngine';
import {
  claimNewlyUnlockedAchievementBonuses,
  generateUsernameFromName,
} from './src/utils/leagueEngine';
import { getLocalDateKey, resolveAppLocale } from './src/utils/timeLocale';
import { AppBackground } from './src/components/AppBackground';
import { BootUpWelcomeOverlay } from './src/components/BootUpWelcomeOverlay';
import { BottomNavTourRects, BottomTabBar, MainTabId } from './src/components/BottomTabBar';
import { ReleaseNotesSheet } from './src/components/ReleaseNotesSheet';
import {
  ResourceModalMode,
  ResourceShopSheet,
} from './src/components/ResourceShopSheet';
import {
  NativeSpotlightStep,
  NativeTourTargetRect,
  SpotlightTour,
} from './src/components/SpotlightTour';
import { StartupSplashOverlay } from './src/components/StartupSplashOverlay';
import { UpdateOfferPopup } from './src/components/UpdateOfferPopup';
import {
  NativeOnboardingResult,
  OnboardingScreen,
} from './src/screens/OnboardingScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { LearnScreen } from './src/screens/LearnScreen';
import {
  LessonScreen,
  NativeLessonCompleteResult,
} from './src/screens/LessonScreen';
import { LeagueScreen } from './src/screens/LeagueScreen';
import { ProfileSettingsScreen } from './src/screens/ProfileSettingsScreen';

void SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore if splash auto-hide is already handled
});

const TOUR_TARGET_IDS = [
  'tour-welcome-hero',
  'tour-all-courses',
  'tour-cheat-sheets',
  'tour-continue-import',
  'tour-bottom-nav',
  'tour-nav-account',
] as const;

interface ActiveLessonSession {
  course: Course;
  unit: Unit;
  lesson: Lesson;
  isRefillMode: boolean;
}

const TAB_INDEX_MAP: Record<MainTabId, number> = {
  home: 0,
  learn: 1,
  league: 2,
  profile: 3,
};

const TAB_SPRING_CONFIG = {
  damping: 18,
  stiffness: 210,
  mass: 0.85,
} as const;

/**
 * Tactile UI-thread directional slide + subtle spring bounce tab pane:
 * - `translateX: ±22 -> 0` via `withSpring({ damping: 18, stiffness: 210, mass: 0.85 })`
 * - `opacity: 0.45 -> 1` via `withTiming(1, { duration: 220, easing: Easing.out(Easing.cubic) })`
 * - `scale: 0.985 -> 1` via `withSpring`
 * - 100% UI-thread driven with all 4 tabs pre-mounted (ZERO React re-renders during slide).
 */
const AnimatedTabPane: React.FC<{
  tabIndex: number;
  isPointerActive: boolean;
  activeTabIdxSv: SharedValue<number>;
  tabSlideXSv: SharedValue<number>;
  tabOpacitySv: SharedValue<number>;
  tabScaleSv: SharedValue<number>;
  children: React.ReactNode;
}> = React.memo(
  ({ tabIndex, isPointerActive, activeTabIdxSv, tabSlideXSv, tabOpacitySv, tabScaleSv, children }) => {
    const animStyle = useAnimatedStyle(() => {
      const isMe = activeTabIdxSv.value === tabIndex;
      if (!isMe) {
        return {
          opacity: 0,
          zIndex: 0,
          transform: [{ translateX: 0 }, { scale: 1 }],
        };
      }
      return {
        opacity: tabOpacitySv.value,
        zIndex: 2,
        transform: [
          { translateX: tabSlideXSv.value },
          { scale: tabScaleSv.value },
        ],
      };
    });

    return (
      <Animated.View
        pointerEvents={isPointerActive ? 'auto' : 'none'}
        collapsable={false}
        style={[styles.tabPaneAbsolute, animStyle]}
      >
        {children}
      </Animated.View>
    );
  },
  (prev, next) =>
    prev.isPointerActive === next.isPointerActive &&
    prev.children === next.children
);

/**
 * Isolated tab navigator shell that holds `activeTab` state locally so tapping a tab NEVER
 * re-renders `BitloopRootShell`, `OverlayPortalProvider`, `AppBackground`, `HomeScreen`,
 * `LearnScreen`, `LeagueScreen`, or `ProfileSettingsScreen`.
 */
const TabNavigatorShell: React.FC<{
  homeEl: React.ReactNode;
  learnEl: React.ReactNode;
  leagueEl: React.ReactNode;
  profileEl: React.ReactNode;
  avatar: AvatarConfig;
  hasUnjoinedLeague: boolean;
  soundEnabled: boolean;
  sfxVolume: number;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  navLabels: Record<MainTabId, string>;
  onMeasureNavRects: (rects: BottomNavTourRects) => void;
  onRegisterTourTarget: (targetId: string, node: React.ComponentRef<typeof View> | null) => void;
  onTabSettled?: (tab: MainTabId) => void;
  tabControllerRef: React.MutableRefObject<{
    selectTab: (tab: MainTabId) => void;
    getActiveTab: () => MainTabId;
  } | null>;
}> = React.memo(
  ({
    homeEl,
    learnEl,
    leagueEl,
    profileEl,
    avatar,
    hasUnjoinedLeague,
    soundEnabled,
    sfxVolume,
    hapticsEnabled,
    animationsEnabled,
    navLabels,
    onMeasureNavRects,
    onRegisterTourTarget,
    onTabSettled,
    tabControllerRef,
  }) => {
    const [activeTab, setActiveTab] = useState<MainTabId>('home');
    const activeTabRef = useRef<MainTabId>('home');
    const activeTabIdxSv = useSharedValue(0);
    const tabSlideXSv = useSharedValue(0);
    const tabOpacitySv = useSharedValue(1);
    const tabScaleSv = useSharedValue(1);
    const animOnRef = useRef(animationsEnabled);
    animOnRef.current = animationsEnabled;
    const soundRef = useRef({ soundEnabled, sfxVolume });
    soundRef.current = { soundEnabled, sfxVolume };
    const onTabSettledRef = useRef(onTabSettled);
    onTabSettledRef.current = onTabSettled;
    const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      return () => {
        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
      };
    }, []);

    const selectTab = useCallback(
      (nextTab: MainTabId) => {
        if (activeTabRef.current === nextTab) return;
        const prevIdx = TAB_INDEX_MAP[activeTabRef.current];
        const nextIdx = TAB_INDEX_MAP[nextTab];
        const dir = nextIdx > prevIdx ? 1 : -1;
        activeTabRef.current = nextTab;

        playNativeSfx('tab', soundRef.current.soundEnabled, soundRef.current.sfxVolume);

        // Fire UI-thread tactile directional spring slide + fade + scale synchronously at T=0ms
        cancelAnimation(tabSlideXSv);
        cancelAnimation(tabOpacitySv);
        cancelAnimation(tabScaleSv);
        activeTabIdxSv.value = nextIdx;
        if (animOnRef.current) {
          tabSlideXSv.value = dir * 22;
          tabOpacitySv.value = 0.45;
          tabScaleSv.value = 0.985;
          tabSlideXSv.value = withSpring(0, TAB_SPRING_CONFIG);
          tabOpacitySv.value = withTiming(1, {
            duration: 220,
            easing: Easing.out(Easing.cubic),
          });
          tabScaleSv.value = withSpring(1, TAB_SPRING_CONFIG);
        } else {
          tabSlideXSv.value = 0;
          tabOpacitySv.value = 1;
          tabScaleSv.value = 1;
        }

        if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
        settleTimerRef.current = setTimeout(() => {
          settleTimerRef.current = null;
          onTabSettledRef.current?.(nextTab);
        }, 230);

        setActiveTab(nextTab);
      },
      [activeTabIdxSv, tabSlideXSv, tabOpacitySv, tabScaleSv]
    );

    tabControllerRef.current = {
      selectTab,
      getActiveTab: () => activeTabRef.current,
    };

    return (
      <>
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeRoot}>
          <View style={styles.tabsHost}>
            <AnimatedTabPane
              tabIndex={0}
              isPointerActive={activeTab === 'home'}
              activeTabIdxSv={activeTabIdxSv}
              tabSlideXSv={tabSlideXSv}
              tabOpacitySv={tabOpacitySv}
              tabScaleSv={tabScaleSv}
            >
              {homeEl}
            </AnimatedTabPane>

            <AnimatedTabPane
              tabIndex={1}
              isPointerActive={activeTab === 'learn'}
              activeTabIdxSv={activeTabIdxSv}
              tabSlideXSv={tabSlideXSv}
              tabOpacitySv={tabOpacitySv}
              tabScaleSv={tabScaleSv}
            >
              {learnEl}
            </AnimatedTabPane>

            <AnimatedTabPane
              tabIndex={2}
              isPointerActive={activeTab === 'league'}
              activeTabIdxSv={activeTabIdxSv}
              tabSlideXSv={tabSlideXSv}
              tabOpacitySv={tabOpacitySv}
              tabScaleSv={tabScaleSv}
            >
              {leagueEl}
            </AnimatedTabPane>

            <AnimatedTabPane
              tabIndex={3}
              isPointerActive={activeTab === 'profile'}
              activeTabIdxSv={activeTabIdxSv}
              tabSlideXSv={tabSlideXSv}
              tabOpacitySv={tabOpacitySv}
              tabScaleSv={tabScaleSv}
            >
              {profileEl}
            </AnimatedTabPane>
          </View>
        </SafeAreaView>

        <BottomTabBar
          activeTab={activeTab}
          activeTabIndexSv={activeTabIdxSv}
          onSelectTab={selectTab}
          avatar={avatar}
          hasUnjoinedLeague={hasUnjoinedLeague}
          hapticsEnabled={hapticsEnabled}
          animationsEnabled={animationsEnabled}
          onMeasureNavRects={onMeasureNavRects}
          onRegisterTourTarget={onRegisterTourTarget}
          labels={navLabels}
        />
      </>
    );
  }
);

/**
 * Smooth GPU Lesson/Quiz screen shell (160ms enter / 140ms exit: opacity + subtle 6px translateY).
 */
const LessonTransitionShell: React.FC<{
  visible: boolean;
  animationsEnabled: boolean;
  backgroundColor: string;
  onExited: () => void;
  children: React.ReactNode;
}> = ({ visible, animationsEnabled, backgroundColor, onExited, children }) => {
  const progress = useSharedValue(0);
  const onExitedRef = useRef(onExited);
  onExitedRef.current = onExited;
  const finishExit = useCallback(() => {
    onExitedRef.current();
  }, []);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (safetyRef.current) {
      clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
    cancelAnimation(progress);

    if (visible) {
      if (!animationsEnabled) {
        progress.value = 1;
        return;
      }
      progress.value = 0;
      progress.value = withTiming(1, { duration: 165, easing: Easing.out(Easing.cubic) });
    } else {
      if (!animationsEnabled) {
        progress.value = 0;
        finishExit();
        return;
      }
      progress.value = withTiming(
        0,
        { duration: 140, easing: Easing.in(Easing.quad) },
        (finished) => {
          if (finished) runOnJS(finishExit)();
        }
      );
      safetyRef.current = setTimeout(finishExit, 180);
    }

    return () => {
      if (safetyRef.current) clearTimeout(safetyRef.current);
    };
  }, [visible, animationsEnabled, progress, finishExit]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 6 }],
  }));

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={[styles.lessonOverlay, { backgroundColor }, animStyle]}
    >
      {children}
    </Animated.View>
  );
};

function BitloopRootShell({
  progress,
  onChangeProgress,
  showOnboarding,
  bootUpActive,
  onBootUpFinished,
  startupSplashDone,
  pendingAutoChangelog,
  onClearPendingAutoChangelog,
  tourCompletedInitially,
  updateOffer,
  updatePopupOpen,
  onDismissUpdatePopup,
  onFinishOnboarding,
  onResetProgress,
  onWipeData,
  onReadyLayout,
}: {
  progress: UserProgress;
  onChangeProgress: (updater: (prev: UserProgress) => UserProgress) => void;
  showOnboarding: boolean;
  bootUpActive: boolean;
  onBootUpFinished: () => void;
  startupSplashDone: boolean;
  pendingAutoChangelog: boolean;
  onClearPendingAutoChangelog: () => void;
  tourCompletedInitially: boolean;
  updateOffer: UpdateOffer | null;
  updatePopupOpen: boolean;
  onDismissUpdatePopup: () => void;
  onFinishOnboarding: (res: NativeOnboardingResult) => void;
  onResetProgress: () => void;
  onWipeData: () => Promise<void>;
  onReadyLayout: () => void;
}) {
  const { theme } = useTheme();
  const catalog = useMemo(() => getCourseCatalog(), []);
  const tabControllerRef = useRef<{
    selectTab: (tab: MainTabId) => void;
    getActiveTab: () => MainTabId;
  } | null>(null);

  const handleSelectTab = useCallback((nextTab: MainTabId) => {
    tabControllerRef.current?.selectTab(nextTab);
  }, []);
  const [profileInitialModal, setProfileInitialModal] = useState<'import' | null>(null);
  const [lessonSession, setLessonSession] = useState<ActiveLessonSession | null>(null);
  const [lessonVisible, setLessonVisible] = useState(false);
  const [shopState, setShopState] = useState<{ open: boolean; mode: ResourceModalMode }>({
    open: false,
    mode: 'shop',
  });
  const [tourOpen, setTourOpen] = useState(false);
  const [releaseNotesOpen, setReleaseNotesOpen] = useState(false);
  const [settledTab, setSettledTab] = useState<MainTabId>('home');
  const queuedTourAfterChangelogRef = useRef(false);
  const tourDoneRef = useRef(tourCompletedInitially);
  tourDoneRef.current = tourCompletedInitially;

  const rootContainerRef = useRef<React.ComponentRef<typeof View> | null>(null);
  const tourTargetsRef = useRef<Record<string, React.ComponentRef<typeof View> | null>>({});
  const navRectsRef = useRef<BottomNavTourRects>({ navPill: null, accountTab: null });

  const locale = progress.settings.locale;
  const animOn = progress.settings.animationsEnabled;
  const strings = useMemo(() => getStrings(locale), [locale]);

  const registerTourTarget = useCallback(
    (targetId: string, node: React.ComponentRef<typeof View> | null) => {
      tourTargetsRef.current[targetId] = node;
    },
    []
  );

  const handleMeasureNavRects = useCallback((rects: BottomNavTourRects) => {
    navRectsRef.current = rects;
  }, []);

  // Measures ALL 6 tour targets using the exact same root-relative `measureInWindow` frame
  // (`targetInWindow - rootInWindow`) that makes steps 1/6-4/6 pixel-perfect on Android,
  // with direct `onLayout` rects (`navRectsRef`) as guaranteed fallback for BottomTabBar.
  const measureTourTarget = useCallback(
    (targetId: string): Promise<NativeTourTargetRect | null> =>
      new Promise((resolve) => {
        const isPill = targetId === 'tour-bottom-nav' || targetId === 'tour-nav-account';
        const layoutFallback =
          targetId === 'tour-bottom-nav'
            ? navRectsRef.current.navPill
            : targetId === 'tour-nav-account'
              ? navRectsRef.current.accountTab
              : null;

        const targetNode = tourTargetsRef.current[targetId] as unknown as {
          measureInWindow?: (cb: (x: number, y: number, w: number, h: number) => void) => void;
        } | null;
        const rootNode = rootContainerRef.current as unknown as {
          measureInWindow?: (cb: (x: number, y: number, w: number, h: number) => void) => void;
        } | null;

        if (!targetNode || typeof targetNode.measureInWindow !== 'function') {
          resolve(layoutFallback ? { ...layoutFallback, isPill } : null);
          return;
        }

        let settled = false;
        const finish = (rect: NativeTourTargetRect | null) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          resolve(rect ?? (layoutFallback ? { ...layoutFallback, isPill } : null));
        };
        const timer = setTimeout(() => finish(null), 120);

        const doTarget = (rx: number, ry: number) => {
          try {
            targetNode.measureInWindow?.((tx, ty, width, height) => {
              if (width > 0 && height > 0) {
                finish({ left: tx - rx, top: ty - ry, width, height, isPill });
              } else {
                finish(null);
              }
            });
          } catch {
            finish(null);
          }
        };

        if (rootNode && typeof rootNode.measureInWindow === 'function') {
          try {
            rootNode.measureInWindow((rx, ry) => doTarget(rx, ry));
          } catch {
            doTarget(0, 0);
          }
        } else {
          doTarget(0, 0);
        }
      }),
    []
  );

  const tourSteps = useMemo<NativeSpotlightStep[]>(
    () =>
      TOUR_TARGET_IDS.map((targetId, idx) => ({
        targetId,
        title: strings.tourSteps[idx]?.title ?? '',
        description: strings.tourSteps[idx]?.description ?? '',
      })),
    [strings.tourSteps]
  );

  useEffect(() => {
    if (!isBittyVoiceSupportedForLocale(locale)) {
      stopBittyVoice();
    }
  }, [locale]);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (updatePopupOpen) {
        onDismissUpdatePopup();
        return true;
      }
      if (releaseNotesOpen) {
        setReleaseNotesOpen(false);
        void markChangelogVersionSeen(APP_SEMVER);
        return true;
      }
      if (tourOpen) {
        setTourOpen(false);
        void markTourCompleted();
        return true;
      }
      if (shopState.open) {
        setShopState((prev) => ({ ...prev, open: false }));
        return true;
      }
      if (lessonSession) {
        stopBittyVoice();
        setLessonVisible(false);
        return true;
      }
      if (!showOnboarding && tabControllerRef.current && tabControllerRef.current.getActiveTab() !== 'home') {
        handleSelectTab('home');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [
    updatePopupOpen,
    onDismissUpdatePopup,
    releaseNotesOpen,
    tourOpen,
    shopState.open,
    lessonSession,
    showOnboarding,
    handleSelectTab,
  ]);

  // Auto-open v1.6.0 Changelog cleanly ~250ms after Home settles (post boot-up or post version upgrade)
  useEffect(() => {
    if (
      !pendingAutoChangelog ||
      showOnboarding ||
      bootUpActive ||
      !startupSplashDone ||
      updatePopupOpen ||
      lessonSession
    ) {
      return;
    }
    const timer = setTimeout(() => {
      onClearPendingAutoChangelog();
      setReleaseNotesOpen(true);
    }, 260);
    return () => clearTimeout(timer);
  }, [
    pendingAutoChangelog,
    showOnboarding,
    bootUpActive,
    startupSplashDone,
    updatePopupOpen,
    lessonSession,
    onClearPendingAutoChangelog,
  ]);

  const handleUpdateSettings = useCallback(
    (patch: Partial<AppSettings>) => {
      onChangeProgress((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch },
      }));
    },
    [onChangeProgress]
  );

  const handleToggleBittyVoice = useCallback(() => {
    onChangeProgress((prev) => {
      const next = !(prev.settings.bittyVoiceEnabled ?? true);
      if (!next) stopBittyVoice();
      return {
        ...prev,
        settings: { ...prev.settings, bittyVoiceEnabled: next },
      };
    });
  }, [onChangeProgress]);

  const handleOpenResourceShop = useCallback((mode: ResourceModalMode = 'shop') => {
    setShopState({ open: true, mode });
  }, []);

  const handleStartRefillFromShop = useCallback(async () => {
    setShopState((prev) => ({ ...prev, open: false }));
    const course = await loadCourseById(progress.activeCourseId);
    if (!course) return;
    const firstUnit = course.units[0];
    const firstLesson = firstUnit?.lessons[0];
    if (firstUnit && firstLesson) {
      setLessonSession({ course, unit: firstUnit, lesson: firstLesson, isRefillMode: true });
      setLessonVisible(true);
    }
  }, [progress.activeCourseId]);

  const handleContinueCourse = useCallback(async () => {
    const course = await loadCourseById(progress.activeCourseId);
    if (!course) {
      handleSelectTab('learn');
      return;
    }

    if (progress.hearts <= 0) {
      setShopState({ open: true, mode: 'hearts_depleted' });
      return;
    }

    for (let uIdx = 0; uIdx < course.units.length; uIdx += 1) {
      const unit = course.units[uIdx];
      for (let lIdx = 0; lIdx < unit.lessons.length; lIdx += 1) {
        const candidateLesson = unit.lessons[lIdx];
        const status = getLessonNodeStatus(course, candidateLesson.id, progress.completedLessonIds);
        if (status === 'active') {
          setLessonSession({
            course,
            unit,
            lesson: candidateLesson,
            isRefillMode: false,
          });
          setLessonVisible(true);
          return;
        }
      }
    }
    handleSelectTab('learn');
  }, [progress.activeCourseId, progress.completedLessonIds, progress.hearts, handleSelectTab]);

  const handleSelectCourseAndLearn = useCallback(
    (courseId: string) => {
      void loadCourseById(courseId);
      onChangeProgress((prev) => ({ ...prev, activeCourseId: courseId }));
      handleSelectTab('learn');
    },
    [onChangeProgress, handleSelectTab]
  );

  const handleCompleteLesson = useCallback(
    (result: NativeLessonCompleteResult) => {
      let nextSnapshot: UserProgress | null = null;
      const activeLessonObj = lessonSession?.lesson;

      onChangeProgress((prev) => {
        const todayKey = getLocalDateKey();
        const streakRes = computeUpdatedStreak(prev.streak, prev.lastStudyDate, todayKey);
        const prevStats = prev.missionStats ?? {
          perfectLessons: 0,
          noClueLessons: 0,
          cheatSheetsRead: 0,
          sandboxRuns: 0,
          dailyGoalStreak: 0,
          lastDailyGoalDate: null,
          todayLessonsCount: 0,
          todayDateKey: null,
        };
        const isSameDay = prevStats.todayDateKey === todayKey;

        let updated: UserProgress = {
          ...prev,
          xp: prev.xp + result.xpEarned,
          points: prev.points + result.pointsEarned,
          gems: prev.points + result.pointsEarned,
          streak: streakRes.streak,
          lastStudyDate: streakRes.lastStudyDate,
          bestCombo: Math.max(prev.bestCombo ?? 0, result.bestCombo),
          hearts: result.isRefillMode
            ? Math.min(prev.maxHearts, prev.hearts + 1)
            : prev.hearts,
          league: {
            ...prev.league,
            // Preserve `joined` so first-time Liga visitors still see the "Ikuti Kompetisi Liga Perunggu" intro card
            joined: prev.league.joined,
            weeklyXp: prev.league.weeklyXp + result.xpEarned,
          },
          missionStats: {
            ...prevStats,
            perfectLessons:
              prevStats.perfectLessons + (result.accuracyPercent === 100 ? 1 : 0),
            noClueLessons: prevStats.noClueLessons + (!result.usedAnyClue ? 1 : 0),
            sandboxRuns: (prevStats.sandboxRuns ?? 0) + (result.sandboxRuns ?? 0),
            todayLessonsCount: (isSameDay ? prevStats.todayLessonsCount : 0) + 1,
            todayDateKey: todayKey,
          },
        };

        if (!result.isRefillMode && activeLessonObj) {
          const applied = applyLessonPartCompletion(
            updated,
            activeLessonObj,
            result.partNumber,
            result.starsEarned,
            false
          );
          updated = {
            ...updated,
            completedLessonIds: applied.nextCompletedLessonIds,
            lessonPartsCompleted: applied.nextLessonPartsCompleted,
            lessonStars: applied.nextLessonStars,
          };
        }

        nextSnapshot = updated;
        return updated;
      });

      if (nextSnapshot) {
        const snap = nextSnapshot as UserProgress;
        if (snap.league.joined && snap.league.weeklyXp > 0) {
          void syncMyLeagueScore({
            tierId: snap.league.tier,
            profile: snap.profile,
            xp: snap.league.weeklyXp,
            streak: snap.streak,
          });
        }
      }
    },
    [lessonSession?.lesson, onChangeProgress]
  );

  const handleUpdateProfile = useCallback(
    (patch: { displayName: string; username: string; avatar: AvatarConfig }) => {
      let updatedSnap: UserProgress | null = null;
      onChangeProgress((prev) => {
        const next: UserProgress = {
          ...prev,
          profile: {
            ...prev.profile,
            displayName: patch.displayName,
            username: patch.username || generateUsernameFromName(patch.displayName),
            avatar: patch.avatar,
          },
        };
        updatedSnap = next;
        return next;
      });
      if (updatedSnap && (updatedSnap as UserProgress).league.weeklyXp > 0) {
        const s = updatedSnap as UserProgress;
        void syncMyLeagueScore({
          tierId: s.league.tier,
          profile: s.profile,
          xp: s.league.weeklyXp,
          streak: s.streak,
        });
      }
    },
    [onChangeProgress]
  );

  const handleJoinLeague = useCallback(() => {
    let snap: UserProgress | null = null;
    onChangeProgress((prev) => {
      const next = {
        ...prev,
        league: { ...prev.league, joined: true },
      };
      snap = next;
      return next;
    });
    if (snap && (snap as UserProgress).league.weeklyXp > 0) {
      const s = snap as UserProgress;
      void syncMyLeagueScore({
        tierId: s.league.tier,
        profile: s.profile,
        xp: s.league.weeklyXp,
        streak: s.streak,
      });
    }
  }, [onChangeProgress]);

  const handleExchangeHeart = useCallback(() => {
    let outcome: { ok: boolean; reason?: string } = { ok: false };
    onChangeProgress((prev) => {
      const res = exchangePointsForHeart(prev);
      if (res.ok) {
        outcome = { ok: true };
        return res.nextProgress;
      }
      outcome = { ok: false, reason: res.reason };
      return prev;
    });
    if (outcome.ok) {
      playNativeSfxAuto('reward');
      haptics.reward();
    }
    return outcome;
  }, [onChangeProgress]);

  const handleExchangeClue = useCallback(() => {
    let outcome: { ok: boolean; reason?: string } = { ok: false };
    onChangeProgress((prev) => {
      const res = exchangePointsForClue(prev);
      if (res.ok) {
        outcome = { ok: true };
        return res.nextProgress;
      }
      outcome = { ok: false, reason: res.reason };
      return prev;
    });
    if (outcome.ok) {
      playNativeSfxAuto('reward');
      haptics.reward();
    }
    return outcome;
  }, [onChangeProgress]);

  const handleApplyRedeemReward = useCallback(
    (reward: RedeemRewardBundle) => {
      playNativeSfxAuto('reward');
      haptics.reward();
      onChangeProgress((prev) => applyRedeemBundleToProgress(prev, reward));
    },
    [onChangeProgress]
  );

  const handleClaimAchievementBonus = useCallback(() => {
    let gained = 0;
    onChangeProgress((prev) => {
      const res = claimNewlyUnlockedAchievementBonuses(prev, catalog);
      gained = res.bonusPointsEarned;
      return res.progress;
    });
    if (gained > 0) {
      playNativeSfxAuto('reward');
      haptics.reward();
    }
    return gained;
  }, [catalog, onChangeProgress]);

  const handleRefreshSync = useCallback(async () => {
    await flushPendingLeagueSync();
    await syncAllRemoteContent({ locale, bustCache: true });
  }, [locale]);

  const handleOpenImportProgress = useCallback(() => {
    setProfileInitialModal('import');
    handleSelectTab('profile');
  }, [handleSelectTab]);

  const handleStartTour = useCallback(() => {
    if (releaseNotesOpen) {
      queuedTourAfterChangelogRef.current = true;
      return;
    }
    handleSelectTab('home');
    setTimeout(() => setTourOpen(true), 80);
  }, [handleSelectTab, releaseNotesOpen]);

  const handleOpenReleaseNotes = useCallback(() => {
    setReleaseNotesOpen(true);
  }, []);

  const handleCloseReleaseNotes = useCallback(() => {
    setReleaseNotesOpen(false);
    void markChangelogVersionSeen(APP_SEMVER);
    if (queuedTourAfterChangelogRef.current) {
      queuedTourAfterChangelogRef.current = false;
      handleSelectTab('home');
      setTimeout(() => setTourOpen(true), 240);
    }
  }, [handleSelectTab]);

  const handleBackToHome = useCallback(() => {
    handleSelectTab('home');
  }, [handleSelectTab]);

  const handleStartLesson = useCallback(
    (course: Course, unit: Unit, lesson: Lesson, isRefillMode: boolean) => {
      setLessonSession({ course, unit, lesson, isRefillMode });
      setLessonVisible(true);
    },
    []
  );

  const handleRequestExitLesson = useCallback(() => {
    stopBittyVoice();
    setLessonVisible(false);
  }, []);

  const handleLessonExited = useCallback(() => {
    setLessonSession(null);
  }, []);

  const handleClaimChest = useCallback(
    (unitId: string) => {
      onChangeProgress((prev) => claimUnitBonusChest(prev, unitId).nextProgress);
    },
    [onChangeProgress]
  );

  const handleContinueCourseVoid = useCallback(() => {
    void handleContinueCourse();
  }, [handleContinueCourse]);

  const handleOpenDefaultShop = useCallback(() => {
    handleOpenResourceShop('shop');
  }, [handleOpenResourceShop]);

  const handleCloseShop = useCallback(() => {
    setShopState((prev) => ({ ...prev, open: false }));
  }, []);

  const handleStartRefillVoid = useCallback(() => {
    void handleStartRefillFromShop();
  }, [handleStartRefillFromShop]);

  const handleClearProfileInitialModal = useCallback(() => {
    setProfileInitialModal(null);
  }, []);

  const handleRestoredProgress = useCallback(
    (restored: UserProgress) => {
      onChangeProgress(() => restored);
    },
    [onChangeProgress]
  );

  const handleRecordCheatSheetRead = useCallback(() => {
    onChangeProgress((prev) => {
      const prevStats = prev.missionStats ?? {
        perfectLessons: 0,
        noClueLessons: 0,
        cheatSheetsRead: 0,
        sandboxRuns: 0,
        dailyGoalStreak: 0,
        lastDailyGoalDate: null,
        todayLessonsCount: 0,
        todayDateKey: null,
      };
      return {
        ...prev,
        missionStats: {
          ...prevStats,
          cheatSheetsRead: (prevStats.cheatSheetsRead ?? 0) + 1,
        },
      };
    });
  }, [onChangeProgress]);

  const handleCloseTour = useCallback(() => {
    setTourOpen(false);
    void markTourCompleted();
  }, []);

  const navLabels = useMemo(
    () => ({
      home: strings.navHome,
      learn: strings.navLearn,
      league: strings.navCompetition,
      profile: strings.navAccount,
    }),
    [strings.navHome, strings.navLearn, strings.navCompetition, strings.navAccount]
  );

  const isTabTreeActive = !lessonSession && !bootUpActive;
  const isHomeIdleActive = isTabTreeActive && settledTab === 'home';
  const isLearnIdleActive = isTabTreeActive && settledTab === 'learn';

  // Keep all 4 screen elements 100% referentially stable across tab switches (ZERO screen re-renders during tab slide!)
  const homeScreenEl = useMemo(
    () => (
      <HomeScreen
        progress={progress}
        catalog={catalog}
        onContinueCourse={handleContinueCourseVoid}
        onSelectCourse={handleSelectCourseAndLearn}
        onOpenImportProgress={handleOpenImportProgress}
        onOpenResourceShop={handleOpenDefaultShop}
        onStartTour={handleStartTour}
        onRegisterTourTarget={registerTourTarget}
        onToggleBittyVoice={handleToggleBittyVoice}
        onRefreshSync={handleRefreshSync}
        onRecordCheatSheetRead={handleRecordCheatSheetRead}
        onOpenReleaseNotes={handleOpenReleaseNotes}
        allowWelcomeVoice={startupSplashDone && !bootUpActive && !showOnboarding}
        isActive={isHomeIdleActive}
      />
    ),
    [
      progress,
      catalog,
      handleContinueCourseVoid,
      handleSelectCourseAndLearn,
      handleOpenImportProgress,
      handleOpenDefaultShop,
      handleStartTour,
      registerTourTarget,
      handleToggleBittyVoice,
      handleRefreshSync,
      handleRecordCheatSheetRead,
      handleOpenReleaseNotes,
      startupSplashDone,
      bootUpActive,
      showOnboarding,
      isHomeIdleActive,
    ]
  );

  const learnScreenEl = useMemo(
    () => (
      <LearnScreen
        progress={progress}
        catalog={catalog}
        onBack={handleBackToHome}
        onOpenResourceShop={handleOpenResourceShop}
        onStartLesson={handleStartLesson}
        onClaimChest={handleClaimChest}
        isActive={isLearnIdleActive}
      />
    ),
    [progress, catalog, handleBackToHome, handleOpenResourceShop, handleStartLesson, handleClaimChest, isLearnIdleActive]
  );

  const leagueScreenEl = useMemo(
    () => <LeagueScreen progress={progress} onJoinLeague={handleJoinLeague} />,
    [progress, handleJoinLeague]
  );

  const profileScreenEl = useMemo(
    () => (
      <ProfileSettingsScreen
        progress={progress}
        catalog={catalog}
        initialModal={profileInitialModal}
        onClearInitialModal={handleClearProfileInitialModal}
        onSelectCourse={handleSelectCourseAndLearn}
        onUpdateSettings={handleUpdateSettings}
        onUpdateProfile={handleUpdateProfile}
        onClaimAchievementBonus={handleClaimAchievementBonus}
        onRestoredProgress={handleRestoredProgress}
        onResetProgress={onResetProgress}
        onWipeData={onWipeData}
      />
    ),
    [
      progress,
      catalog,
      profileInitialModal,
      handleClearProfileInitialModal,
      handleSelectCourseAndLearn,
      handleUpdateSettings,
      handleUpdateProfile,
      handleClaimAchievementBonus,
      handleRestoredProgress,
      onResetProgress,
      onWipeData,
    ]
  );

  // 1. Onboarding Flow (over fixed AppBackground + OverlayPortal)
  if (showOnboarding) {
    return (
      <View
        ref={rootContainerRef}
        collapsable={false}
        style={[styles.flexOne, { backgroundColor: theme.bg }]}
        onLayout={onReadyLayout}
      >
        <OverlayPortalProvider rootRef={rootContainerRef}>
          <AppBackground />
          <StatusBar style={theme.brightness === 'dark' ? 'light' : 'dark'} />
          <OnboardingScreen
            catalog={catalog}
            locale={locale}
            bittyVoiceEnabled={progress.settings.bittyVoiceEnabled ?? true}
            sfxVolume={progress.settings.sfxVolume ?? 70}
            hapticsEnabled={progress.settings.hapticsEnabled}
            animationsEnabled={progress.settings.animationsEnabled}
            onToggleBittyVoice={handleToggleBittyVoice}
            onComplete={onFinishOnboarding}
          />
        </OverlayPortalProvider>
      </View>
    );
  }

  // 2. Main 4-Tab Native App + Smooth GPU Lesson Overlay (zero hard cut on lesson enter/exit)
  return (
    <View
      ref={rootContainerRef}
      collapsable={false}
      style={[styles.flexOne, { backgroundColor: theme.bg }]}
      onLayout={onReadyLayout}
    >
      <OverlayPortalProvider rootRef={rootContainerRef}>
        <AppBackground />
        <StatusBar style={theme.brightness === 'dark' ? 'light' : 'dark'} />

        <TabNavigatorShell
          homeEl={homeScreenEl}
          learnEl={learnScreenEl}
          leagueEl={leagueScreenEl}
          profileEl={profileScreenEl}
          avatar={progress.profile.avatar}
          hasUnjoinedLeague={!progress.league.joined}
          soundEnabled={progress.settings.soundEnabled}
          sfxVolume={progress.settings.sfxVolume ?? 70}
          hapticsEnabled={progress.settings.hapticsEnabled}
          animationsEnabled={progress.settings.animationsEnabled}
          navLabels={navLabels}
          onMeasureNavRects={handleMeasureNavRects}
          onRegisterTourTarget={registerTourTarget}
          onTabSettled={setSettledTab}
          tabControllerRef={tabControllerRef}
        />

        {/* Smooth GPU Enter/Exit Full-Screen Lesson/Quiz Overlay */}
        {lessonSession ? (
          <LessonTransitionShell
            visible={lessonVisible}
            animationsEnabled={animOn}
            backgroundColor={theme.bg}
            onExited={handleLessonExited}
          >
            <LessonScreen
              course={lessonSession.course}
              unit={lessonSession.unit}
              lesson={lessonSession.lesson}
              progress={progress}
              isRefillMode={lessonSession.isRefillMode}
              onUpdateHearts={(nextHearts) =>
                onChangeProgress((prev) => ({
                  ...prev,
                  hearts: nextHearts,
                  lastHeartRegenAt:
                    nextHearts < prev.maxHearts
                      ? prev.lastHeartRegenAt ?? Date.now()
                      : null,
                }))
              }
              onConsumeClue={() =>
                onChangeProgress((prev) => ({
                  ...prev,
                  clues: Math.max(0, prev.clues - 1),
                }))
              }
              onCompleteLesson={handleCompleteLesson}
              onExit={handleRequestExitLesson}
            />
          </LessonTransitionShell>
        ) : null}

        {/* Shared Slide-Up Resource Shop & Redeem Token Sheet */}
        <ResourceShopSheet
          visible={shopState.open}
          mode={shopState.mode}
          progress={progress}
          strings={strings}
          onExchangeHeart={handleExchangeHeart}
          onExchangeClue={handleExchangeClue}
          onApplyRedeemReward={handleApplyRedeemReward}
          onStartRefillPractice={handleStartRefillVoid}
          onClose={handleCloseShop}
        />

        {/* Exact 6-Step Root-Relative Spotlight Guided Tour (`1/6` to `6/6`) */}
        <SpotlightTour
          visible={tourOpen}
          steps={tourSteps}
          measureTarget={measureTourTarget}
          strings={strings}
          hapticsEnabled={progress.settings.hapticsEnabled}
          animationsEnabled={progress.settings.animationsEnabled}
          onComplete={handleCloseTour}
          onSkip={handleCloseTour}
        />

        {/* Centralized Release Notes / CHANGELOG.md Sheet (manual v1.6.0 pill OR post-boot auto-open) */}
        <ReleaseNotesSheet
          visible={releaseNotesOpen}
          locale={locale}
          strings={strings}
          hapticsEnabled={progress.settings.hapticsEnabled}
          animationsEnabled={animOn}
          onStartLearning={handleContinueCourseVoid}
          onClose={handleCloseReleaseNotes}
        />

        {/* Smooth GPU GitHub Releases Update Available Popup */}
        <UpdateOfferPopup
          offer={updateOffer}
          visible={updatePopupOpen && startupSplashDone && !bootUpActive}
          locale={locale}
          soundEnabled={progress.settings.soundEnabled}
          sfxVolume={progress.settings.sfxVolume ?? 70}
          hapticsEnabled={progress.settings.hapticsEnabled}
          animationsEnabled={animOn}
          onDismiss={onDismissUpdatePopup}
        />

        {/* Post-Onboarding Computer Boot-Up Welcome Sequence (~1.35s GPU-only) */}
        <BootUpWelcomeOverlay
          visible={bootUpActive}
          displayName={progress.profile.displayName}
          locale={locale}
          soundEnabled={progress.settings.soundEnabled}
          sfxVolume={progress.settings.sfxVolume ?? 70}
          hapticsEnabled={progress.settings.hapticsEnabled}
          animationsEnabled={animOn}
          onFinished={onBootUpFinished}
        />
      </OverlayPortalProvider>
    </View>
  );
}

export default function App() {
  const { fontsLoaded, fontError } = useBitloopFonts();
  const [progress, setProgress] = useState<UserProgress>(() => createInitialProgress());
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [fontWaitTimedOut, setFontWaitTimedOut] = useState(false);
  const [startupSplashDone, setStartupSplashDone] = useState(false);
  const [bootUpActive, setBootUpActive] = useState(false);
  const [pendingAutoChangelog, setPendingAutoChangelog] = useState(false);
  const [tourCompletedInitially, setTourCompletedInitially] = useState(true);
  const [updateOffer, setUpdateOffer] = useState<UpdateOffer | null>(null);
  const [updatePopupOpen, setUpdatePopupOpen] = useState(false);
  const splashHiddenRef = useRef(false);

  const appReady = hydrated && (fontsLoaded || Boolean(fontError) || fontWaitTimedOut);

  const hideSplashSafely = useCallback(async () => {
    if (splashHiddenRef.current) return;
    splashHiddenRef.current = true;
    try {
      await SplashScreen.hideAsync();
    } catch {
      // Ignore if already hidden
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setFontWaitTimedOut(true);
    }, 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    syncGlobalSfxSettings(
      progress.settings.soundEnabled,
      progress.settings.sfxVolume ?? 70
    );
    syncGlobalHapticsEnabled(progress.settings.hapticsEnabled);
  }, [
    progress.settings.soundEnabled,
    progress.settings.sfxVolume,
    progress.settings.hapticsEnabled,
  ]);

  useEffect(() => {
    if (hydrated) {
      // Hand off smoothly from native OS splash to our animated StartupSplashOverlay
      void hideSplashSafely();
    }
  }, [hydrated, hideSplashSafely]);

  useEffect(() => {
    let mounted = true;

    void (async () => {
      const [loaded, onboarded, lastSeenVer, tourDone] = await Promise.all([
        loadUserProgress(),
        hasCompletedOnboarding(),
        getLastSeenChangelogVersion(),
        hasCompletedTour(),
        preloadNativeSfx(),
      ]);
      await loadCourseById(loaded.activeCourseId);

      const resolvedLocale = resolveAppLocale(loaded.settings.languagePreference);
      const synced: UserProgress = {
        ...loaded,
        settings: {
          ...loaded.settings,
          locale: resolvedLocale,
        },
      };
      if (mounted) {
        setProgress(synced);
        setShowOnboarding(!onboarded);
        setTourCompletedInitially(tourDone);
        // Auto-open changelog once per version after boot-up / version update
        if (onboarded && lastSeenVer !== APP_SEMVER) {
          setPendingAutoChangelog(true);
        }
        setHydrated(true);
      }

      void flushPendingLeagueSync();
      void syncAllRemoteContent({
        locale: resolvedLocale,
        timeoutMs: 2600,
      })
        .then((res) => {
          if (mounted && res.updateOffer) {
            setUpdateOffer(res.updateOffer);
            setUpdatePopupOpen(true);
          }
        })
        .catch(() => {
          // Graceful offline launch
        });
    })();

    const appStateSub = AppState.addEventListener('change', (nextState) => {
      if (nextState !== 'active') {
        void flushPendingProgressSave();
        stopBittyVoice();
      }
    });

    return () => {
      mounted = false;
      appStateSub.remove();
      void flushPendingProgressSave();
      stopBittyVoice();
      releaseNativeSfx();
    };
  }, []);

  const handleChangeProgress = useCallback(
    (updater: (prev: UserProgress) => UserProgress) => {
      setProgress((prev) => {
        const next = updater(prev);
        saveUserProgressDebounced(next);
        return next;
      });
    },
    []
  );

  const handleFinishOnboarding = useCallback(async (res: NativeOnboardingResult) => {
    let finalized: UserProgress | null = null;
    void loadCourseById(res.courseId);
    setProgress((prev) => {
      const next: UserProgress = {
        ...prev,
        activeCourseId: res.courseId,
        profile: {
          ...prev.profile,
          displayName: res.displayName,
          username: generateUsernameFromName(res.displayName),
          avatar: res.avatar,
          goal: res.goal,
          skillLevel: res.skillLevel,
        },
        settings: {
          ...prev.settings,
          bittyPersonality: res.bittyPersonality,
          dailyGoalMinutes: res.dailyGoalMinutes,
        },
      };
      finalized = next;
      return next;
    });
    await markOnboardingCompleted();
    if (finalized) {
      await saveUserProgress(finalized);
    }
    setBootUpActive(true);
    setPendingAutoChangelog(true);
    setShowOnboarding(false);
  }, []);

  const handleBootUpFinished = useCallback(() => {
    setBootUpActive(false);
  }, []);

  const handleClearPendingAutoChangelog = useCallback(() => {
    setPendingAutoChangelog(false);
  }, []);

  const handleDismissUpdatePopup = useCallback(() => {
    setUpdatePopupOpen(false);
  }, []);

  const handleStartupSplashFinished = useCallback(() => {
    setStartupSplashDone(true);
  }, []);

  // Resets learning progress while preserving profile, settings & onboarding status
  const handleResetProgress = useCallback(() => {
    setProgress((prev) => {
      const base = createInitialProgress();
      const next: UserProgress = {
        ...base,
        devicePlayerId: prev.devicePlayerId,
        activeCourseId: prev.activeCourseId,
        profile: prev.profile,
        settings: prev.settings,
      };
      void saveUserProgress(next);
      return next;
    });
  }, []);

  const handleWipeData = useCallback(async () => {
    stopBittyVoice();
    await wipeAllAppData();
    const fresh = createInitialProgress();
    setProgress(fresh);
    setBootUpActive(false);
    setPendingAutoChangelog(false);
    setShowOnboarding(true);
  }, []);

  return (
    <GestureHandlerRootView style={styles.flexOne}>
      <SafeAreaProvider>
        <ThemeProvider
          presetId={progress.settings.themePresetId}
          uiFont={progress.settings.uiFont}
          fontsLoaded={fontsLoaded}
          animationsEnabled={progress.settings.animationsEnabled}
          onChangePreset={(id) =>
            handleChangeProgress((prev) => ({
              ...prev,
              settings: { ...prev.settings, themePresetId: id },
            }))
          }
        >
          <View style={styles.flexOne}>
            {appReady ? (
              <BitloopRootShell
                progress={progress}
                onChangeProgress={handleChangeProgress}
                showOnboarding={showOnboarding}
                bootUpActive={bootUpActive}
                onBootUpFinished={handleBootUpFinished}
                startupSplashDone={startupSplashDone}
                pendingAutoChangelog={pendingAutoChangelog}
                onClearPendingAutoChangelog={handleClearPendingAutoChangelog}
                tourCompletedInitially={tourCompletedInitially}
                updateOffer={updateOffer}
                updatePopupOpen={updatePopupOpen}
                onDismissUpdatePopup={handleDismissUpdatePopup}
                onFinishOnboarding={(res) => void handleFinishOnboarding(res)}
                onResetProgress={handleResetProgress}
                onWipeData={handleWipeData}
                onReadyLayout={() => void hideSplashSafely()}
              />
            ) : (
              <View style={[styles.flexOne, { backgroundColor: '#181214' }]} />
            )}

            <StartupSplashOverlay
              ready={appReady}
              locale={progress.settings.locale}
              animationsEnabled={progress.settings.animationsEnabled}
              onFinished={handleStartupSplashFinished}
            />
          </View>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  safeRoot: { flex: 1, backgroundColor: 'transparent' },
  tabsHost: {
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  tabPaneAbsolute: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
  },
  lessonOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    zIndex: 90,
  },
});
