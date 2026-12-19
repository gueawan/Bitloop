import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import {
  AppSettings,
  AvatarConfig,
  CheatSheet,
  Course,
  CourseMeta,
  FolderOriginRect,
  Lesson,
  RealLeaguePlayer,
  RemoteLeaguesDataset,
  Unit,
  UserProgress,
} from './models/types';
import { APP_SEMVER, getStrings } from './l10n/strings';
import { applyThemePresetToDocument, getThemePresetById } from './theme/presets';
import { applyCodeFontSizeToDocument, applyUiFontToDocument } from './theme/fonts';
import { transitionThemePreset } from './theme/themeTransition';
import { installAudioGestureUnlock, setSfxMasterVolume } from './services/audioHapticService';
import { isBittyVoiceSupportedForLocale, stopBittyVoice } from './services/bittyVoice';
import {
  dispatchBittyNotification,
  InAppNotificationPayload,
  shouldShowComebackNudge,
  syncScheduledNotifications,
} from './services/notificationService';
import { daysBetweenLocalDateKeys, resolveAppLocale } from './utils/timeLocale';
import {
  dismissUpdateOfferForSession,
  runStartupPipeline,
  StartupUpdateOffer,
  syncAllRemoteContent,
} from './services/startupService';
import {
  exitNativeApp,
  registerNativeBackButton,
  syncNativeStatusBar,
} from './services/nativeAndroidService';
import { LegalDocKind } from './services/legalDocsService';
import {
  getCachedCourseById,
  getCourseCatalog,
  loadCourseById,
} from './services/courseRepository';
import {
  exportProgressJsonFile,
  hasCompletedOnboarding,
  hasCompletedTour,
  loadUserProgress,
  markOnboardingCompleted,
  markTourCompleted,
  restoreDeviceIdentityFromBackup,
  saveCourseOverrides,
  saveUserProgress,
  wipeAllAppData,
} from './services/storageService';
import { GITHUB_CONFIG } from './config/githubConfig';
import {
  fetchPublicReleaseNotes,
  getBundledReleaseNotes,
  getEffectiveVersionTag,
  isReleaseAutoShowDismissed,
  loadCachedRemoteReleases,
  ReleaseEntry,
} from './services/releaseNotesService';
import {
  AboutConfig,
  loadCachedAboutConfig,
  syncAboutConfigFromGitHub,
} from './services/aboutService';
import {
  fetchRealLeaderboard,
  flushPendingLeagueSync,
  getCurrentLeagueWeekId,
  getOrCreatePlayerId,
  loadCachedLeaguesDataset,
  loadCachedRealLeaderboard,
  syncLeaguesFromGitHub,
  syncMyLeagueScore,
} from './services/leagueService';
import {
  applyCooldownRecovery,
  applyLessonPartCompletion,
  applyRedeemBundleToProgress,
  claimUnitBonusChest,
  computeUpdatedStreak,
  createInitialProgress,
  exchangePointsForClue,
  exchangePointsForHeart,
  getCourseProgressSummary,
  getLocalIsoDate,
  getNextLessonPartNumber,
  getRemainingCooldownMs,
  getRemainingHeartRegenMs,
  recordRecentCourse,
  RedeemRewardBundle,
} from './utils/lessonEngine';
import {
  claimNewlyUnlockedAchievementBonuses,
  DEFAULT_AVATAR_CONFIG,
  generateUsernameFromName,
  reconcileWeeklyLeagueRollover,
} from './utils/leagueEngine';
import { checkPublicGitHubUpdates, UpdateCheckResult } from './utils/updateService';
import { WelcomeScreen } from './screens/WelcomeScreen';
import type { OnboardingResult } from './screens/OnboardingScreen';
import { CheatSheetModal } from './components/CheatSheetModal';
import { CheatSheetsLibraryModal } from './components/CheatSheetsLibraryModal';
import { CoursesFolderModal } from './components/CoursesFolderModal';
import { UpdateDialog } from './components/UpdateDialog';
import { AboutAwanModal } from './components/AboutAwanModal';
import { ResourceModalMode, ResourceShopModal } from './components/ResourceShopModal';
import { ImportProgressSheet } from './components/ImportProgressSheet';
import { ThemeTransitionOrigin } from './components/ThemePickerGrid';
import { BackgroundSchematics } from './components/BackgroundSchematics';
import { SplashScreen } from './components/SplashScreen';
import {
  StartupUpdatePhase,
  StartupUpdatePopup,
} from './components/StartupUpdatePopup';
import { SpotlightTour, SpotlightTourStep } from './components/SpotlightTour';
import { BottomNavBar, BottomNavTab } from './components/BottomNavBar';
import { WipeDataConfirmModal } from './components/WipeDataConfirmModal';
import { PullToRefresh } from './components/PullToRefresh';
import { WipedExitScreen } from './components/WipedExitScreen';
import { LegalDocModal } from './components/LegalDocModal';
import { BittyNotificationBanner } from './components/BittyNotificationBanner';
import { UpdateOfferModal } from './components/UpdateOfferModal';

const CompetitionScreen = lazy(() => import('./screens/CompetitionScreen'));
const AccountScreen = lazy(() => import('./screens/AccountScreen'));
const LearningPathScreen = lazy(() =>
  import('./screens/LearningPathScreen').then((m) => ({ default: m.LearningPathScreen }))
);
const LessonScreen = lazy(() =>
  import('./screens/LessonScreen').then((m) => ({ default: m.LessonScreen }))
);
const OnboardingScreen = lazy(() =>
  import('./screens/OnboardingScreen').then((m) => ({ default: m.OnboardingScreen }))
);
const SettingsSheet = lazy(() =>
  import('./screens/SettingsSheet').then((m) => ({ default: m.SettingsSheet }))
);
const ReleaseNotesModal = lazy(() =>
  import('./components/ReleaseNotesModal').then((m) => ({ default: m.ReleaseNotesModal }))
);

type ActiveRoute =
  | { screen: 'welcome' }
  | { screen: 'path'; courseId: string }
  | { screen: 'competition' }
  | { screen: 'account' }
  | {
      screen: 'lesson';
      courseId: string;
      unit: Unit;
      lesson: Lesson;
      partNumber: number;
      isRefillMode: boolean;
    };

function isAutostartMode(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1';
  } catch {
    return false;
  }
}

function getInitialRoute(): ActiveRoute {
  return { screen: 'welcome' };
}

const TOUR_TARGET_IDS = [
  'tour-welcome-hero',
  'tour-all-courses',
  'tour-cheat-sheets',
  'tour-continue-import',
  'tour-bottom-nav',
  'tour-nav-account',
];

export default function App() {
  const autostart = useMemo(() => isAutostartMode(), []);
  const [myPlayerId, setMyPlayerId] = useState<string>(() => getOrCreatePlayerId());
  const [aboutConfig, setAboutConfig] = useState<AboutConfig>(() => loadCachedAboutConfig());
  const [leaguesDataset, setLeaguesDataset] = useState<RemoteLeaguesDataset>(() =>
    loadCachedLeaguesDataset()
  );
  const [isSyncingLeagues, setIsSyncingLeagues] = useState<boolean>(false);

  const [progress, setProgress] = useState<UserProgress>(() => {
    const loaded = loadUserProgress();
    const withCooldown = applyCooldownRecovery(loaded).progress;
    const initialLeagues = loadCachedLeaguesDataset();
    const initialPlayers = loadCachedRealLeaderboard(
      withCooldown.league.tier,
      withCooldown.league.lastLeagueWeekId || withCooldown.league.weekKey
    );
    const rollover = reconcileWeeklyLeagueRollover(
      withCooldown.league,
      withCooldown.profile,
      new Date(),
      initialLeagues,
      initialPlayers,
      getOrCreatePlayerId()
    );
    return rollover.changed
      ? { ...withCooldown, league: rollover.league }
      : withCooldown;
  });
  const [realLeaguePlayers, setRealLeaguePlayers] = useState<RealLeaguePlayer[]>(() =>
    loadCachedRealLeaderboard(progress.league.tier)
  );
  const [catalog, setCatalog] = useState<CourseMeta[]>([]);
  const [route, setRoute] = useState<ActiveRoute>(() => getInitialRoute());
  const [navDirection, setNavDirection] = useState<'tab' | 'forward' | 'back'>('tab');

  // Startup flow states: Real async initialization -> Onboarding (first launch) -> Update Offer / Tour
  const [splashDone, setSplashDone] = useState<boolean>(() => autostart);
  const [startupProgress, setStartupProgress] = useState<number>(18);
  const [startupStatusLabel, setStartupStatusLabel] = useState<string>(() =>
    getStrings(loadUserProgress().settings.locale).splashLoading
  );
  const [startupReady, setStartupReady] = useState<boolean>(() => autostart);
  const [updateOffer, setUpdateOffer] = useState<StartupUpdateOffer | null>(null);
  const [onboardingDone, setOnboardingDone] = useState<boolean>(
    () => autostart || hasCompletedOnboarding()
  );
  const [isAppWiped, setIsAppWiped] = useState<boolean>(false);
  const [isWipeConfirmOpen, setIsWipeConfirmOpen] = useState<boolean>(false);
  const [startupUpdatePhase, setStartupUpdatePhase] = useState<StartupUpdatePhase>('idle');
  const [startupDownloadPercent, setStartupDownloadPercent] = useState<number>(0);
  const [isTourOpen, setIsTourOpen] = useState<boolean>(false);
  const startupCheckedRef = useRef<boolean>(false);
  const contentVersionRef = useRef<number>(progress.contentVersion);
  contentVersionRef.current = progress.contentVersion;
  const leaguesDatasetRef = useRef<RemoteLeaguesDataset>(leaguesDataset);
  leaguesDatasetRef.current = leaguesDataset;

  // Lazy-loaded full course module for active path / lesson
  const [loadedCoursesMap, setLoadedCoursesMap] = useState<Record<string, Course>>({});
  const [isLoadingCourseModule, setIsLoadingCourseModule] = useState(false);

  // Dynamic GitHub Release Notes & Auto Version Sync (zero API key, instant local fallback)
  const [releases, setReleases] = useState<ReleaseEntry[]>(() => {
    const cached = loadCachedRemoteReleases();
    if (cached && cached.length > 0) return cached;
    return getBundledReleaseNotes(loadUserProgress().settings.locale);
  });
  const [hasRemoteReleases, setHasRemoteReleases] = useState<boolean>(() => {
    const cached = loadCachedRemoteReleases();
    return Boolean(cached && cached.length > 0);
  });
  const [isSyncingReleases, setIsSyncingReleases] = useState(false);
  const autoShownReleaseRef = useRef(false);

  // Modals, 3D folder popups, origin rects & bottom sheets
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [hasMountedSettings, setHasMountedSettings] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isReleaseNotesOpen, setIsReleaseNotesOpen] = useState(false);
  const [hasMountedReleaseNotes, setHasMountedReleaseNotes] = useState(false);
  const [isImportSheetOpen, setIsImportSheetOpen] = useState(false);
  const [isCoursesFolderOpen, setIsCoursesFolderOpen] = useState(false);
  const [isCheatSheetsLibraryOpen, setIsCheatSheetsLibraryOpen] = useState(false);
  const [isCoursesFolderEjected, setIsCoursesFolderEjected] = useState(false);
  const [isCheatSheetsFolderEjected, setIsCheatSheetsFolderEjected] = useState(false);
  const [coursesOriginRect, setCoursesOriginRect] = useState<FolderOriginRect | null>(null);
  const [cheatsheetsOriginRect, setCheatsheetsOriginRect] = useState<FolderOriginRect | null>(null);
  const coursesOriginGetterRef = useRef<(() => FolderOriginRect | null) | undefined>(undefined);
  const cheatsheetsOriginGetterRef = useRef<(() => FolderOriginRect | null) | undefined>(undefined);
  const [justAdvancedLessonId, setJustAdvancedLessonId] = useState<string | null>(null);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKind | null>(null);
  const [activeCheatSheet, setActiveCheatSheet] = useState<CheatSheet | null>(null);
  const [resourceModal, setResourceModal] = useState<{
    open: boolean;
    mode: ResourceModalMode;
    refillContext?: { courseId: string; unit: Unit; lesson: Lesson };
  }>({ open: false, mode: 'shop' });
  const [updateDialogState, setUpdateDialogState] = useState<{
    open: boolean;
    checking: boolean;
    result: UpdateCheckResult | null;
  }>({ open: false, checking: false, result: null });
  const [activeNotification, setActiveNotification] =
    useState<InAppNotificationPayload | null>(null);
  const comebackCheckedRef = useRef<boolean>(false);

  const displayVersion = useMemo(() => getEffectiveVersionTag(releases), [releases]);

  const navigate = useCallback(
    (nextRoute: ActiveRoute, direction: 'tab' | 'forward' | 'back') => {
      setNavDirection(direction);
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const loadCatalogNow = useCallback(() => {
    try {
      const loaded = getCourseCatalog();
      setCatalog(loaded);
    } catch {
      setCatalog([]);
    }
  }, []);

  const ensureCourseLoaded = useCallback(async (courseId: string): Promise<Course | null> => {
    const cached = getCachedCourseById(courseId);
    if (cached) {
      setLoadedCoursesMap((prev) => (prev[courseId] ? prev : { ...prev, [courseId]: cached }));
      return cached;
    }

    setIsLoadingCourseModule(true);
    try {
      const course = await loadCourseById(courseId);
      if (course) {
        setLoadedCoursesMap((prev) => ({ ...prev, [courseId]: course }));
      }
      return course;
    } finally {
      setIsLoadingCourseModule(false);
    }
  }, []);

  // Load lightweight course catalog immediately on mount
  useEffect(() => {
    loadCatalogNow();
  }, [loadCatalogNow]);

  // Keep bundled local release notes localized when user switches ID/EN (if no remote GitHub release overrides)
  useEffect(() => {
    if (!hasRemoteReleases) {
      setReleases(getBundledReleaseNotes(progress.settings.locale));
    }
  }, [progress.settings.locale, hasRemoteReleases]);

  // Dynamic public GitHub Release Notes sync (zero API key, strict 3.5s timeout, offline cached fallback)
  const syncReleaseNotes = useCallback(
    async (allowAutoShow: boolean, bustCache: boolean = false) => {
      setIsSyncingReleases(true);
      try {
        const result = await fetchPublicReleaseNotes({
          locale: progress.settings.locale,
          timeoutMs: bustCache ? GITHUB_CONFIG.manualRequestTimeoutMs : GITHUB_CONFIG.startupTimeoutMs,
          bustCache,
        });
        setReleases(result.releases);
        setHasRemoteReleases(
          result.fetchedFromRemote || result.releases.some((r) => r.source === 'github')
        );
        if (
          allowAutoShow &&
          !autoShownReleaseRef.current &&
          result.hasNewerThanBundled &&
          hasCompletedTour() &&
          !isReleaseAutoShowDismissed(result.latestVersion)
        ) {
          autoShownReleaseRef.current = true;
          setIsReleaseNotesOpen(true);
        }
      } finally {
        setIsSyncingReleases(false);
      }
    },
    [progress.settings.locale]
  );

  const syncAboutRemote = useCallback(async (force: boolean) => {
    const result = await syncAboutConfigFromGitHub({ force });
    setAboutConfig(result.config);
  }, []);

  const syncLeaguesRemote = useCallback(
    async (force: boolean) => {
      setIsSyncingLeagues(true);
      try {
        const tierId = progress.league.tier;
        const [metaResult, boardResult] = await Promise.all([
          syncLeaguesFromGitHub({ force }),
          fetchRealLeaderboard({ tierId, force }),
        ]);
        setLeaguesDataset(metaResult.dataset);
        setRealLeaguePlayers(boardResult.players);
        setProgress((prev) => {
          const rollover = reconcileWeeklyLeagueRollover(
            prev.league,
            prev.profile,
            new Date(),
            metaResult.dataset,
            boardResult.players,
            myPlayerId
          );
          return rollover.changed ? { ...prev, league: rollover.league } : prev;
        });
      } finally {
        setIsSyncingLeagues(false);
      }
    },
    [progress.league.tier, myPlayerId]
  );

  // Automatically flush any queued offline league score push when connectivity returns
  useEffect(() => {
    const handleOnline = () => {
      void flushPendingLeagueSync().then((flushed) => {
        if (flushed) {
          void fetchRealLeaderboard({ tierId: progress.league.tier, force: true }).then((res) => {
            setRealLeaguePlayers(res.players);
          });
        }
      });
    };
    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [progress.league.tier]);

  // Reload cached real players whenever tier changes
  useEffect(() => {
    setRealLeaguePlayers(loadCachedRealLeaderboard(progress.league.tier));
  }, [progress.league.tier]);

  useEffect(() => {
    if (!splashDone || !onboardingDone || isAppWiped) return;
    void syncReleaseNotes(!autostart);
    if (autostart) {
      void syncLeaguesRemote(false);
      void syncAboutRemote(false);
    }
  }, [splashDone, onboardingDone, isAppWiped, autostart, syncReleaseNotes, syncLeaguesRemote, syncAboutRemote]);

  const handleOpenReleaseNotes = useCallback(() => {
    setHasMountedReleaseNotes(true);
    setIsReleaseNotesOpen(true);
    void syncReleaseNotes(false, true);
  }, [syncReleaseNotes]);

  const routeScreenRef = useRef(route.screen);
  routeScreenRef.current = route.screen;

  // Step 2 & Step 3: Startup auto-update check after Splash + Onboarding finish, followed by first-time Spotlight Tour
  useEffect(() => {
    if (!splashDone || !onboardingDone || isAppWiped || autostart || startupCheckedRef.current) {
      return;
    }
    startupCheckedRef.current = true;

    let cancelled = false;
    const timers: number[] = [];

    const finishStartupUpdate = () => {
      if (cancelled) return;
      setStartupUpdatePhase('idle');
      if (!hasCompletedTour() && routeScreenRef.current === 'welcome') {
        const tourTimer = window.setTimeout(() => {
          if (!cancelled && routeScreenRef.current === 'welcome') {
            setIsTourOpen(true);
          }
        }, 180);
        timers.push(tourTimer);
      }
    };

    setStartupUpdatePhase('checking');
    setStartupDownloadPercent(0);

    const checkStartedAt = Date.now();
    void (async () => {
      const [res] = await Promise.all([
        checkPublicGitHubUpdates({
          manifestUrl: GITHUB_CONFIG.aboutUrl,
          currentAppVersion: APP_SEMVER,
          currentContentVersion: contentVersionRef.current,
          timeoutMs: GITHUB_CONFIG.startupTimeoutMs,
          onDownloadProgress: (pct) => {
            if (cancelled) return;
            setStartupUpdatePhase('downloading');
            setStartupDownloadPercent(pct);
          },
        }),
        syncAboutRemote(true),
        syncLeaguesRemote(false),
      ]);
      if (cancelled) return;

      const elapsed = Date.now() - checkStartedAt;
      const minCheckWait = Math.max(0, 500 - elapsed);

      if (res.status === 'update_available' && (res.hasContentUpdate || res.hasApkUpdate)) {
        if (res.hasContentUpdate && res.manifest) {
          if (res.updatedCourses && res.updatedCourses.length > 0) {
            saveCourseOverrides(res.updatedCourses);
            setCatalog(getCourseCatalog());
          }
          setProgress((prev) => ({
            ...prev,
            contentVersion: res.manifest!.content_version,
          }));
        }
        setStartupDownloadPercent(100);
        setStartupUpdatePhase('downloaded');
        timers.push(window.setTimeout(finishStartupUpdate, 1400));
      } else {
        timers.push(
          window.setTimeout(() => {
            if (cancelled) return;
            setStartupUpdatePhase('no_updates');
            timers.push(window.setTimeout(finishStartupUpdate, 1200));
          }, minCheckWait)
        );
      }
    })();

    return () => {
      cancelled = true;
      for (const id of timers) {
        window.clearTimeout(id);
      }
    };
  }, [
    splashDone,
    onboardingDone,
    isAppWiped,
    autostart,
    syncAboutRemote,
    syncLeaguesRemote,
  ]);

  // Ensure path course module is loaded whenever route enters 'path'
  useEffect(() => {
    if (route.screen !== 'path') return;
    if (loadedCoursesMap[route.courseId]) return;
    void ensureCourseLoaded(route.courseId);
  }, [route, loadedCoursesMap, ensureCourseLoaded]);

  // Targeted side effects (split to avoid re-applying DOM tokens on unrelated state updates)
  useEffect(() => {
    const preset = getThemePresetById(progress.settings.themePresetId);
    applyThemePresetToDocument(preset);
    void syncNativeStatusBar(preset);
  }, [progress.settings.themePresetId]);

  useEffect(() => {
    document.documentElement.lang = progress.settings.locale;
  }, [progress.settings.locale]);

  // Real async startup initialization pipeline (validates storage, applies tokens, non-blocking update check)
  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const result = await runStartupPipeline({
        onStep: (step) => {
          if (cancelled) return;
          setStartupProgress(step.percent);
          setStartupStatusLabel(step.label);
        },
      });
      if (cancelled) return;
      setProgress(result.progress);
      setAboutConfig(result.aboutConfig);
      setLeaguesDataset(result.leaguesDataset);
      if (result.updateOffer) {
        setUpdateOffer(result.updateOffer);
      }
      setStartupReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Apply selected UI font instantly via --app-font-sans (never overrides monospace code blocks)
  useEffect(() => {
    applyUiFontToDocument(progress.settings.uiFont);
  }, [progress.settings.uiFont]);

  // Apply reactive --code-font-size CSS custom property across all code surfaces
  useEffect(() => {
    applyCodeFontSizeToDocument(progress.settings.codeFontSize);
  }, [progress.settings.codeFontSize]);

  // Re-evaluate device locale live when languagePreference is 'auto'
  useEffect(() => {
    if (progress.settings.languagePreference !== 'auto') return;
    const syncDeviceLocale = () => {
      const nextLocale = resolveAppLocale('auto');
      setProgress((prev) => {
        if (prev.settings.languagePreference !== 'auto' || prev.settings.locale === nextLocale) {
          return prev;
        }
        return {
          ...prev,
          settings: {
            ...prev.settings,
            locale: nextLocale,
          },
        };
      });
    };
    syncDeviceLocale();
    window.addEventListener('languagechange', syncDeviceLocale);
    return () => window.removeEventListener('languagechange', syncDeviceLocale);
  }, [progress.settings.languagePreference]);

  // Immediately silence Bitty voice whenever active locale switches away from Indonesian
  useEffect(() => {
    if (!isBittyVoiceSupportedForLocale(progress.settings.locale)) {
      stopBittyVoice();
    }
  }, [progress.settings.locale]);

  // Sync native Capacitor local notification schedule when enabled/updated (no-op in standard browsers)
  useEffect(() => {
    if (isAppWiped) return;
    void syncScheduledNotifications({
      enabled: Boolean(progress.settings.notificationsEnabled),
      reminderTime: progress.settings.reminderTime ?? '19:00',
      personality: progress.settings.bittyPersonality ?? 'normal',
      locale: progress.settings.locale,
      streak: progress.streak,
      lastStudyDate: progress.lastStudyDate,
      hearts: progress.hearts,
      maxHearts: progress.maxHearts,
      lastHeartRegenAt: progress.lastHeartRegenAt,
    });
  }, [
    isAppWiped,
    progress.settings.notificationsEnabled,
    progress.settings.reminderTime,
    progress.settings.bittyPersonality,
    progress.settings.locale,
    progress.streak,
    progress.lastStudyDate,
    progress.hearts,
    progress.maxHearts,
    progress.lastHeartRegenAt,
  ]);

  // Friendly/snarky comeback nudge once per session if inactive 2+ local days and reminders are ON
  useEffect(() => {
    if (
      comebackCheckedRef.current ||
      !splashDone ||
      !onboardingDone ||
      isAppWiped ||
      !progress.settings.notificationsEnabled
    ) {
      return;
    }
    comebackCheckedRef.current = true;
    if (shouldShowComebackNudge(progress.lastStudyDate)) {
      void dispatchBittyNotification({
        category: 'comeback',
        personality: progress.settings.bittyPersonality ?? 'normal',
        locale: progress.settings.locale,
        onInAppBanner: setActiveNotification,
      });
    }
  }, [
    splashDone,
    onboardingDone,
    isAppWiped,
    progress.settings.notificationsEnabled,
    progress.settings.bittyPersonality,
    progress.settings.locale,
    progress.lastStudyDate,
  ]);

  useEffect(() => {
    setSfxMasterVolume(progress.settings.sfxVolume);
  }, [progress.settings.sfxVolume]);

  useEffect(() => installAudioGestureUnlock(), []);

  useEffect(() => {
    if (!progress.settings.bittyVoiceEnabled) {
      stopBittyVoice();
    }
  }, [progress.settings.bittyVoiceEnabled]);

  useEffect(() => {
    if (!progress.settings.animationsEnabled) {
      document.documentElement.setAttribute('data-reduce-motion', 'true');
    } else {
      document.documentElement.removeAttribute('data-reduce-motion');
    }
  }, [progress.settings.animationsEnabled]);

  const latestProgressRef = useRef<UserProgress>(progress);
  latestProgressRef.current = progress;
  const isAppWipedRef = useRef<boolean>(isAppWiped);
  isAppWipedRef.current = isAppWiped;

  // Debounce synchronous localStorage serialization (250ms) so taps and animations
  // stay lock-free on Android WebView, while flushing immediately on pagehide/background.
  useEffect(() => {
    if (isAppWiped) return;
    const timer = window.setTimeout(() => {
      if (!isAppWipedRef.current) {
        saveUserProgress(latestProgressRef.current);
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [progress, isAppWiped]);

  useEffect(() => {
    const flushNow = () => {
      if (!isAppWipedRef.current) {
        saveUserProgress(latestProgressRef.current);
      }
    };
    const onVisChange = () => {
      if (document.visibilityState === 'hidden') flushNow();
    };
    window.addEventListener('pagehide', flushNow);
    document.addEventListener('visibilitychange', onVisChange);
    return () => {
      window.removeEventListener('pagehide', flushNow);
      document.removeEventListener('visibilitychange', onVisChange);
      flushNow();
    };
  }, []);

  // Event-driven exact timeout recovery watcher (zero 1Hz App polling; wakes only when a heart/clue tick is due or tab returns)
  const hasActiveCooldown =
    progress.hearts < progress.maxHearts ||
    progress.lastHeartRegenAt !== null ||
    progress.heartsDepletedAt !== null ||
    progress.cluesDepletedAt !== null;

  useEffect(() => {
    if (!hasActiveCooldown) return;
    const runRecovery = () => {
      setProgress((prev) => {
        const res = applyCooldownRecovery(prev);
        if (
          res.changed &&
          prev.hearts < prev.maxHearts &&
          res.progress.hearts >= res.progress.maxHearts &&
          prev.settings.notificationsEnabled
        ) {
          void dispatchBittyNotification({
            category: 'hearts_full',
            personality: prev.settings.bittyPersonality ?? 'normal',
            locale: prev.settings.locale,
            onInAppBanner: setActiveNotification,
          });
        }
        return res.changed ? res.progress : prev;
      });
    };

    const now = Date.now();
    const candidates: number[] = [];
    if (progress.hearts < progress.maxHearts) {
      candidates.push(
        getRemainingHeartRegenMs(
          progress.hearts,
          progress.maxHearts,
          progress.lastHeartRegenAt ?? progress.heartsDepletedAt,
          now
        )
      );
    }
    if (progress.cluesDepletedAt !== null) {
      candidates.push(getRemainingCooldownMs(progress.cluesDepletedAt, now));
    }
    const nextDueMs = candidates.length > 0 ? Math.min(...candidates) : 30_000;
    const delayMs = Math.max(250, Math.min(nextDueMs + 80, 5 * 60 * 1000));
    const timerId = window.setTimeout(runRecovery, delayMs);

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        runRecovery();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.clearTimeout(timerId);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [
    hasActiveCooldown,
    progress.hearts,
    progress.maxHearts,
    progress.lastHeartRegenAt,
    progress.heartsDepletedAt,
    progress.cluesDepletedAt,
  ]);

  // Global Escape key handler to close topmost open modal/sheet (strict z-index order)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (isWipeConfirmOpen) {
        setIsWipeConfirmOpen(false);
        return;
      }
      if (isTourOpen) return; // Handled directly by SpotlightTour (z-50)
      if (activeLegalDoc !== null) {
        setActiveLegalDoc(null);
      } else if (resourceModal.open) {
        setResourceModal((prev) => ({ ...prev, open: false }));
      } else if (activeCheatSheet !== null) {
        setActiveCheatSheet(null);
      } else if (updateDialogState.open) {
        setUpdateDialogState({ open: false, checking: false, result: null });
      } else if (isReleaseNotesOpen) {
        setIsReleaseNotesOpen(false);
      } else if (isImportSheetOpen) {
        setIsImportSheetOpen(false);
      } else if (isAboutOpen) {
        setIsAboutOpen(false);
      } else if (isCoursesFolderOpen) {
        setIsCoursesFolderOpen(false);
      } else if (isCheatSheetsLibraryOpen) {
        setIsCheatSheetsLibraryOpen(false);
      } else if (isSettingsOpen) {
        setIsSettingsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isWipeConfirmOpen,
    isTourOpen,
    activeLegalDoc,
    resourceModal.open,
    activeCheatSheet,
    updateDialogState.open,
    isReleaseNotesOpen,
    isImportSheetOpen,
    isAboutOpen,
    isCoursesFolderOpen,
    isCheatSheetsLibraryOpen,
    isSettingsOpen,
  ]);

  // Native Android Hardware Back Button handler (only active inside Capacitor)
  const nativeBackHandlerRef = useRef<() => void>(() => {});
  nativeBackHandlerRef.current = () => {
    if (isWipeConfirmOpen) {
      setIsWipeConfirmOpen(false);
      return;
    }
    if (updateOffer && splashDone && onboardingDone) {
      dismissUpdateOfferForSession(updateOffer.latestVersion);
      setUpdateOffer(null);
      return;
    }
    if (isTourOpen) {
      markTourCompleted();
      setIsTourOpen(false);
      return;
    }
    if (activeLegalDoc !== null) {
      setActiveLegalDoc(null);
      return;
    }
    if (resourceModal.open) {
      setResourceModal((prev) => ({ ...prev, open: false }));
      return;
    }
    if (activeCheatSheet !== null) {
      setActiveCheatSheet(null);
      return;
    }
    if (updateDialogState.open) {
      setUpdateDialogState({ open: false, checking: false, result: null });
      return;
    }
    if (isReleaseNotesOpen) {
      setIsReleaseNotesOpen(false);
      return;
    }
    if (isImportSheetOpen) {
      setIsImportSheetOpen(false);
      return;
    }
    if (isAboutOpen) {
      setIsAboutOpen(false);
      return;
    }
    if (isCoursesFolderOpen) {
      setIsCoursesFolderOpen(false);
      return;
    }
    if (isCheatSheetsLibraryOpen) {
      setIsCheatSheetsLibraryOpen(false);
      return;
    }
    if (isSettingsOpen) {
      setIsSettingsOpen(false);
      return;
    }
    if (!onboardingDone) {
      exitNativeApp();
      return;
    }
    if (route.screen === 'lesson') {
      window.dispatchEvent(new CustomEvent('bitloop:lesson-back'));
      return;
    }
    if (route.screen !== 'welcome') {
      navigate({ screen: 'welcome' }, 'back');
      return;
    }
    exitNativeApp();
  };

  useEffect(() => {
    let cleanup: (() => void) | null = null;
    let unmounted = false;
    void registerNativeBackButton(() => nativeBackHandlerRef.current()).then((remove) => {
      if (unmounted) {
        remove();
      } else {
        cleanup = remove;
      }
    });
    return () => {
      unmounted = true;
      cleanup?.();
    };
  }, []);

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  const handleOpenSettings = useCallback(() => {
    setHasMountedSettings(true);
    setIsSettingsOpen(true);
  }, []);
  const handleCloseSettings = useCallback(() => setIsSettingsOpen(false), []);
  const handleOpenAbout = useCallback(() => {
    setIsAboutOpen(true);
    void syncAboutRemote(false);
  }, [syncAboutRemote]);
  const handleCloseAbout = useCallback(() => setIsAboutOpen(false), []);
  const handleOpenLegalDoc = useCallback((kind: LegalDocKind) => setActiveLegalDoc(kind), []);
  const handleCloseLegalDoc = useCallback(() => setActiveLegalDoc(null), []);
  const handleOpenImportSheet = useCallback(() => setIsImportSheetOpen(true), []);
  const handleCloseImportSheet = useCallback(() => setIsImportSheetOpen(false), []);
  const handleCloseReleaseNotes = useCallback(() => setIsReleaseNotesOpen(false), []);
  const handleOpenAllCourses = useCallback(
    (originRect?: FolderOriginRect, getOriginRect?: () => FolderOriginRect | null) => {
      setIsCheatSheetsLibraryOpen(false);
      if (originRect) setCoursesOriginRect(originRect);
      coursesOriginGetterRef.current = getOriginRect;
      setIsCoursesFolderEjected(true);
      setIsCoursesFolderOpen(true);
    },
    []
  );
  const handleCloseAllCourses = useCallback(() => setIsCoursesFolderOpen(false), []);
  const handleOpenCheatSheetsLibrary = useCallback(
    (originRect?: FolderOriginRect, getOriginRect?: () => FolderOriginRect | null) => {
      setIsCoursesFolderOpen(false);
      if (originRect) setCheatsheetsOriginRect(originRect);
      cheatsheetsOriginGetterRef.current = getOriginRect;
      setIsCheatSheetsFolderEjected(true);
      setIsCheatSheetsLibraryOpen(true);
      setProgress((prev) => {
        const stats = prev.missionStats ?? {
          perfectLessons: 0,
          noClueLessons: 0,
          cheatSheetsRead: 0,
          sandboxRuns: 0,
          dailyGoalStreak: 0,
          lastDailyGoalDate: null,
          todayLessonsCount: 0,
          todayDateKey: null,
        };
        const next: UserProgress = {
          ...prev,
          missionStats: { ...stats, cheatSheetsRead: stats.cheatSheetsRead + 1 },
        };
        return claimNewlyUnlockedAchievementBonuses(next, catalog).progress;
      });
    },
    [catalog]
  );
  const handleCloseCheatSheetsLibrary = useCallback(
    () => setIsCheatSheetsLibraryOpen(false),
    []
  );
  const getLiveCoursesOriginRect = useCallback(
    () => coursesOriginGetterRef.current?.() ?? null,
    []
  );
  const getLiveCheatSheetsOriginRect = useCallback(
    () => cheatsheetsOriginGetterRef.current?.() ?? null,
    []
  );
  const handleOpenCheatSheet = useCallback(
    (cs: CheatSheet) => {
      setActiveCheatSheet(cs);
      setProgress((prev) => {
        const stats = prev.missionStats ?? {
          perfectLessons: 0,
          noClueLessons: 0,
          cheatSheetsRead: 0,
          sandboxRuns: 0,
          dailyGoalStreak: 0,
          lastDailyGoalDate: null,
          todayLessonsCount: 0,
          todayDateKey: null,
        };
        const next: UserProgress = {
          ...prev,
          missionStats: { ...stats, cheatSheetsRead: stats.cheatSheetsRead + 1 },
        };
        return claimNewlyUnlockedAchievementBonuses(next, catalog).progress;
      });
    },
    [catalog]
  );
  const handleCloseCheatSheet = useCallback(() => setActiveCheatSheet(null), []);
  const handleCloseResourceModal = useCallback(
    () => setResourceModal((prev) => ({ ...prev, open: false })),
    []
  );
  const handleCloseUpdateDialog = useCallback(
    () => setUpdateDialogState({ open: false, checking: false, result: null }),
    []
  );
  const handleImportRestoredProgress = useCallback((restored: UserProgress) => {
    const identity = restoreDeviceIdentityFromBackup(restored);
    setMyPlayerId(identity.playerId);
    const recovered = applyCooldownRecovery(restored).progress;
    const rollover = reconcileWeeklyLeagueRollover(
      recovered.league,
      recovered.profile,
      new Date(),
      leaguesDatasetRef.current
    );
    setProgress(
      rollover.changed ? { ...recovered, league: rollover.league } : recovered
    );
  }, []);

  const handleOpenTour = useCallback(() => {
    if (route.screen !== 'welcome') {
      navigate({ screen: 'welcome' }, 'back');
      window.setTimeout(() => setIsTourOpen(true), 240);
    } else {
      setIsTourOpen(true);
    }
  }, [route.screen, navigate]);

  const handleCloseTour = useCallback(() => {
    markTourCompleted();
    setIsTourOpen(false);
  }, []);

  const handleUpdateSettings = useCallback((patch: Partial<AppSettings>) => {
    if (typeof patch.sfxVolume === 'number') {
      setSfxMasterVolume(patch.sfxVolume);
    }
    if (patch.bittyVoiceEnabled === false) {
      stopBittyVoice();
    }
    setProgress((prev) => {
      const nextLangPref = patch.languagePreference ?? prev.settings.languagePreference;
      const resolvedLocale =
        patch.languagePreference !== undefined
          ? resolveAppLocale(nextLangPref)
          : patch.locale ?? prev.settings.locale;
      return {
        ...prev,
        settings: {
          ...prev.settings,
          ...patch,
          languagePreference: nextLangPref,
          locale: resolvedLocale,
        },
      };
    });
  }, []);

  const handleTestNotification = useCallback(async () => {
    await dispatchBittyNotification({
      category: 'daily_practice',
      personality: progress.settings.bittyPersonality ?? 'normal',
      locale: progress.settings.locale,
      onInAppBanner: setActiveNotification,
    });
  }, [progress.settings.bittyPersonality, progress.settings.locale]);

  const handleToggleBittyVoice = useCallback(() => {
    setProgress((prev) => {
      const nextEnabled = !prev.settings.bittyVoiceEnabled;
      if (!nextEnabled) {
        stopBittyVoice();
      }
      return {
        ...prev,
        settings: {
          ...prev.settings,
          bittyVoiceEnabled: nextEnabled,
        },
      };
    });
  }, []);

  const handleSelectThemePreset = useCallback(
    (presetId: string, origin?: ThemeTransitionOrigin) => {
      const preset = getThemePresetById(presetId);
      transitionThemePreset(
        preset,
        () => {
          setProgress((prev) => ({
            ...prev,
            settings: {
              ...prev.settings,
              themePresetId: preset.id,
            },
          }));
        },
        origin
      );
    },
    []
  );

  const handleOpenPointShop = useCallback(() => {
    setResourceModal({ open: true, mode: 'shop' });
  }, []);

  const handleOpenHeartsDepleted = useCallback(
    (refillContext?: { courseId: string; unit: Unit; lesson: Lesson }) => {
      setProgress((prev) => {
        const now = Date.now();
        if (prev.hearts < prev.maxHearts) {
          return {
            ...prev,
            lastHeartRegenAt: prev.lastHeartRegenAt ?? now,
            heartsDepletedAt:
              prev.hearts <= 0 ? prev.heartsDepletedAt ?? now : prev.heartsDepletedAt,
          };
        }
        return prev;
      });
      setResourceModal({ open: true, mode: 'hearts_depleted', refillContext });
    },
    []
  );

  const handleOpenCluesDepleted = useCallback(() => {
    setProgress((prev) => {
      if (prev.clues <= 0 && prev.cluesDepletedAt === null) {
        return { ...prev, cluesDepletedAt: Date.now() };
      }
      return prev;
    });
    setResourceModal({ open: true, mode: 'clues_depleted' });
  }, []);

  const handleExchangeHeart = useCallback(() => {
    const outcome = exchangePointsForHeart(progress);
    if (outcome.ok) {
      setProgress(outcome.nextProgress);
    }
    return { ok: outcome.ok, reason: outcome.reason };
  }, [progress]);

  const handleExchangeClue = useCallback(() => {
    const outcome = exchangePointsForClue(progress);
    if (outcome.ok) {
      setProgress(outcome.nextProgress);
    }
    return { ok: outcome.ok, reason: outcome.reason };
  }, [progress]);

  const handleApplyRedeemReward = useCallback(
    (reward: RedeemRewardBundle) => {
      setProgress((prev) => applyRedeemBundleToProgress(prev, reward));
      if (reward.xp && reward.xp > 0) {
        const nextWeeklyXp = progress.league.weeklyXp + Math.floor(reward.xp);
        const currentTier = progress.league.tier;
        void syncMyLeagueScore({
          tierId: currentTier,
          xp: nextWeeklyXp,
          profile: progress.profile,
          streak: progress.streak,
          playerId: myPlayerId,
        }).then(() =>
          fetchRealLeaderboard({ tierId: currentTier, force: true }).then((res) => {
            setRealLeaguePlayers(res.players);
          })
        );
      }
    },
    [progress.league.weeklyXp, progress.league.tier, progress.profile, progress.streak, myPlayerId]
  );

  const handleClaimUnitChest = useCallback(
    (unitId: string): boolean => {
      const outcome = claimUnitBonusChest(progress, unitId);
      if (outcome.ok) {
        setProgress(outcome.nextProgress);
      }
      return outcome.ok;
    },
    [progress]
  );

  const handleConsumeClue = useCallback(() => {
    setProgress((prev) => {
      const nextClues = Math.max(0, prev.clues - 1);
      return {
        ...prev,
        clues: nextClues,
        cluesDepletedAt:
          nextClues <= 0 ? prev.cluesDepletedAt ?? Date.now() : prev.cluesDepletedAt,
      };
    });
  }, []);

  const handleUpdateHearts = useCallback((nextHearts: number) => {
    setProgress((prev) => {
      const clamped = Math.min(prev.maxHearts, Math.max(0, Math.floor(nextHearts)));
      const now = Date.now();
      return {
        ...prev,
        hearts: clamped,
        lastHeartRegenAt:
          clamped >= prev.maxHearts ? null : prev.lastHeartRegenAt ?? now,
        heartsDepletedAt:
          clamped <= 0 ? prev.heartsDepletedAt ?? now : null,
      };
    });
  }, []);

  const handleSelectCourse = useCallback(
    (courseId: string) => {
      setIsCoursesFolderOpen(false);
      setProgress((prev) => ({
        ...prev,
        activeCourseId: courseId,
        recentCourseIds: recordRecentCourse(prev.recentCourseIds, courseId),
      }));
      void ensureCourseLoaded(courseId);
      navigate({ screen: 'path', courseId }, 'forward');
    },
    [ensureCourseLoaded, navigate]
  );

  const handleContinueActiveCourse = useCallback(() => {
    setIsCoursesFolderOpen(false);
    const targetCourse =
      catalog.find((c) => c.id === progress.activeCourseId) ?? catalog[0];
    if (!targetCourse) return;
    void ensureCourseLoaded(targetCourse.id);
    navigate({ screen: 'path', courseId: targetCourse.id }, 'forward');
  }, [catalog, progress.activeCourseId, ensureCourseLoaded, navigate]);

  // Jumps straight from Welcome Screen into the user's last active lesson (lazy loading course chunk)
  const handleContinueActiveLessonDirect = useCallback(async () => {
    const targetMeta =
      catalog.find((c) => c.id === progress.activeCourseId) ?? catalog[0];
    if (!targetMeta) {
      setIsCoursesFolderOpen(true);
      return;
    }

    const fullCourse = await ensureCourseLoaded(targetMeta.id);
    if (!fullCourse) {
      setIsCoursesFolderOpen(true);
      return;
    }

    const summary = getCourseProgressSummary(fullCourse, progress.completedLessonIds);
    if (!summary.nextUnit || !summary.nextLesson) {
      navigate({ screen: 'path', courseId: fullCourse.id }, 'forward');
      return;
    }

    if (progress.hearts <= 0) {
      handleOpenHeartsDepleted({
        courseId: fullCourse.id,
        unit: summary.nextUnit,
        lesson: summary.nextLesson,
      });
      return;
    }

    const nextPart = getNextLessonPartNumber(
      summary.nextLesson,
      progress.completedLessonIds,
      progress.lessonPartsCompleted
    );

    setProgress((prev) => ({
      ...prev,
      activeCourseId: fullCourse.id,
      recentCourseIds: recordRecentCourse(prev.recentCourseIds, fullCourse.id),
    }));
    navigate(
      {
        screen: 'lesson',
        courseId: fullCourse.id,
        unit: summary.nextUnit,
        lesson: summary.nextLesson,
        partNumber: nextPart,
        isRefillMode: false,
      },
      'forward'
    );
  }, [
    catalog,
    progress.activeCourseId,
    progress.completedLessonIds,
    progress.lessonPartsCompleted,
    progress.hearts,
    ensureCourseLoaded,
    handleOpenHeartsDepleted,
    navigate,
  ]);

  const handleCompleteLesson = useCallback(
    (result: {
      lessonId: string;
      partNumber: number;
      totalParts: number;
      xpEarned: number;
      pointsEarned: number;
      starsEarned: 1 | 2 | 3;
      accuracyPercent: number;
      usedAnyClue: boolean;
      sandboxRuns: number;
      bestCombo: number;
      isRefillMode: boolean;
    }) => {
      if (!result.isRefillMode) {
        setJustAdvancedLessonId(result.lessonId);
      }
      setProgress((prev) => {
        const todayIso = getLocalIsoDate();
        const updatedStreak = computeUpdatedStreak(
          prev.streak,
          prev.lastStudyDate,
          todayIso
        );
        const lessonStub = {
          id: result.lessonId,
          totalParts: result.totalParts,
        };
        const partOutcome = applyLessonPartCompletion(
          prev,
          lessonStub,
          result.partNumber,
          result.starsEarned,
          result.isRefillMode
        );
        const courseIdForRecent =
          route.screen === 'lesson' ? route.courseId : prev.activeCourseId;
        const nextPoints = prev.points + result.pointsEarned;
        const nextBestCombo = Math.max(prev.bestCombo ?? 0, result.bestCombo);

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
        const isNewDay = prevStats.todayDateKey !== todayIso;
        const nextTodayCount =
          (isNewDay ? 0 : prevStats.todayLessonsCount) + (result.isRefillMode ? 0 : 1);
        const dailyLessonTarget =
          prev.settings.dailyGoalMinutes >= 15
            ? 3
            : prev.settings.dailyGoalMinutes >= 10
            ? 2
            : 1;
        let nextDailyGoalStreak = prevStats.dailyGoalStreak;
        let nextLastDailyGoalDate = prevStats.lastDailyGoalDate;
        if (nextTodayCount >= dailyLessonTarget && nextLastDailyGoalDate !== todayIso) {
          if (
            nextLastDailyGoalDate &&
            daysBetweenLocalDateKeys(nextLastDailyGoalDate, todayIso) === 1
          ) {
            nextDailyGoalStreak += 1;
          } else {
            nextDailyGoalStreak = 1;
          }
          nextLastDailyGoalDate = todayIso;
        }

        const nextMissionStats = {
          ...prevStats,
          perfectLessons:
            prevStats.perfectLessons +
            (!result.isRefillMode && result.accuracyPercent === 100 ? 1 : 0),
          noClueLessons:
            prevStats.noClueLessons +
            (!result.isRefillMode && !result.usedAnyClue ? 1 : 0),
          sandboxRuns: prevStats.sandboxRuns + Math.max(0, result.sandboxRuns),
          todayLessonsCount: nextTodayCount,
          todayDateKey: todayIso,
          dailyGoalStreak: nextDailyGoalStreak,
          lastDailyGoalDate: nextLastDailyGoalDate,
        };

        const updatedProgress: UserProgress = {
          ...prev,
          xp: prev.xp + result.xpEarned,
          points: nextPoints,
          gems: nextPoints,
          hearts: result.isRefillMode ? prev.maxHearts : prev.hearts,
          lastHeartRegenAt: result.isRefillMode ? null : prev.lastHeartRegenAt,
          heartsDepletedAt: result.isRefillMode ? null : prev.heartsDepletedAt,
          streak: updatedStreak.streak,
          lastStudyDate: updatedStreak.lastStudyDate,
          completedLessonIds: partOutcome.nextCompletedLessonIds,
          lessonPartsCompleted: partOutcome.nextLessonPartsCompleted,
          lessonStars: partOutcome.nextLessonStars,
          missionStats: nextMissionStats,
          recentCourseIds: recordRecentCourse(prev.recentCourseIds, courseIdForRecent),
          bestCombo: nextBestCombo,
          league: {
            ...prev.league,
            weeklyXp: prev.league.weeklyXp + result.xpEarned,
          },
        };

        return claimNewlyUnlockedAchievementBonuses(updatedProgress, catalog).progress;
      });

      // Push updated real weekly XP to Firebase RTDB (only when > 0) and refresh Top 15
      const nextWeeklyXp = progress.league.weeklyXp + result.xpEarned;
      if (nextWeeklyXp > 0) {
        const currentTier = progress.league.tier;
        const nextStreak = computeUpdatedStreak(
          progress.streak,
          progress.lastStudyDate,
          getLocalIsoDate()
        ).streak;
        void syncMyLeagueScore({
          tierId: currentTier,
          xp: nextWeeklyXp,
          profile: progress.profile,
          streak: nextStreak,
          playerId: myPlayerId,
        }).then(() =>
          fetchRealLeaderboard({ tierId: currentTier, force: true }).then((res) => {
            setRealLeaguePlayers(res.players);
          })
        );
      }
    },
    [
      route,
      catalog,
      progress.league.weeklyXp,
      progress.league.tier,
      progress.profile,
      progress.streak,
      progress.lastStudyDate,
      myPlayerId,
    ]
  );

  const handleCompleteOnboarding = useCallback(
    (result: OnboardingResult) => {
      markOnboardingCompleted();
      const joinedAt = getLocalIsoDate();
      setProgress((prev) => ({
        ...prev,
        activeCourseId: result.courseId,
        recentCourseIds: recordRecentCourse(prev.recentCourseIds, result.courseId),
        profile: {
          displayName: result.displayName,
          username: generateUsernameFromName(result.displayName),
          goal: result.goal,
          skillLevel: result.skillLevel,
          joinedAt,
          avatar: result.avatar ?? prev.profile?.avatar ?? { ...DEFAULT_AVATAR_CONFIG },
        },
        settings: {
          ...prev.settings,
          bittyPersonality: result.bittyPersonality,
          dailyGoalMinutes: result.dailyGoalMinutes,
        },
      }));
      setOnboardingDone(true);
      navigate({ screen: 'welcome' }, 'forward');
    },
    [navigate]
  );

  const handleJoinLeague = useCallback(() => {
    const currentWeekId = getCurrentLeagueWeekId();
    setProgress((prev) => ({
      ...prev,
      league: {
        ...prev.league,
        joined: true,
        weekKey: currentWeekId,
        lastLeagueWeekId: prev.league.lastLeagueWeekId ?? currentWeekId,
      },
    }));
    if (progress.league.weeklyXp > 0) {
      void syncMyLeagueScore({
        tierId: progress.league.tier,
        xp: progress.league.weeklyXp,
        profile: progress.profile,
        streak: progress.streak,
        playerId: myPlayerId,
      }).then(() => void syncLeaguesRemote(true));
    } else {
      void syncLeaguesRemote(true);
    }
  }, [
    progress.league.weeklyXp,
    progress.league.tier,
    progress.profile,
    progress.streak,
    myPlayerId,
    syncLeaguesRemote,
  ]);

  const handleDismissLeagueRolloverBanner = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      league: {
        ...prev.league,
        pendingRolloverBanner: null,
      },
    }));
  }, []);

  const handleSaveProfile = useCallback(
    (patch: { displayName: string; username: string; avatar: AvatarConfig }) => {
      setProgress((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          displayName: patch.displayName,
          username: patch.username,
          avatar: patch.avatar,
        },
      }));
      void syncMyLeagueScore({
        tierId: progress.league.tier,
        xp: progress.league.weeklyXp,
        profile: {
          displayName: patch.displayName,
          username: patch.username,
          avatar: patch.avatar,
        },
        streak: progress.streak,
        playerId: myPlayerId,
        forceProfileUpdate: true,
      }).then((pushRes) => {
        if (pushRes.synced) {
          void fetchRealLeaderboard({ tierId: progress.league.tier, force: true }).then((res) => {
            setRealLeaguePlayers(res.players);
          });
        }
      });
    },
    [progress.league.tier, progress.league.weeklyXp, progress.streak, myPlayerId]
  );

  const handleRequestWipeData = useCallback(() => {
    setIsWipeConfirmOpen(true);
  }, []);

  const handleConfirmWipeData = useCallback(() => {
    setIsWipeConfirmOpen(false);
    setIsSettingsOpen(false);
    setIsAboutOpen(false);
    setIsReleaseNotesOpen(false);
    setIsImportSheetOpen(false);
    setIsTourOpen(false);
    setIsAppWiped(true);
    wipeAllAppData();
    try {
      window.close();
    } catch {
      // Browsers restrict window.close() on non-script-opened tabs; WipedExitScreen handles this cleanly
    }
  }, []);

  const handleSelectBottomNavTab = useCallback(
    (tab: BottomNavTab) => {
      setIsCoursesFolderOpen(false);
      setIsCheatSheetsLibraryOpen(false);
      if (tab === 'home') {
        navigate({ screen: 'welcome' }, 'tab');
      } else if (tab === 'learn') {
        const targetId =
          catalog.find((c) => c.id === progress.activeCourseId)?.id ??
          catalog[0]?.id ??
          'python_basics';
        void ensureCourseLoaded(targetId);
        navigate({ screen: 'path', courseId: targetId }, 'tab');
      } else if (tab === 'competition') {
        navigate({ screen: 'competition' }, 'tab');
        void syncLeaguesRemote(false);
      } else if (tab === 'account') {
        navigate({ screen: 'account' }, 'tab');
      }
    },
    [catalog, progress.activeCourseId, ensureCourseLoaded, navigate, syncLeaguesRemote]
  );

  const handleRunManualUpdateCheck = useCallback(async () => {
    setUpdateDialogState({ open: true, checking: true, result: null });
    const [res] = await Promise.all([
      checkPublicGitHubUpdates({
        manifestUrl: GITHUB_CONFIG.aboutUrl,
        currentAppVersion: APP_SEMVER,
        currentContentVersion: progress.contentVersion,
        timeoutMs: GITHUB_CONFIG.manualRequestTimeoutMs,
        bustCache: true,
      }),
      syncAboutRemote(true),
      syncLeaguesRemote(true),
    ]);

    if (res.status === 'update_available' && res.hasContentUpdate && res.manifest) {
      if (res.updatedCourses && res.updatedCourses.length > 0) {
        saveCourseOverrides(res.updatedCourses);
        setCatalog(getCourseCatalog());
      }
      setProgress((prev) => ({
        ...prev,
        contentVersion: res.manifest!.content_version,
      }));
    }

    setUpdateDialogState({ open: true, checking: false, result: res });
  }, [progress.contentVersion, syncAboutRemote, syncLeaguesRemote]);

  const handlePullToRefreshAll = useCallback(async (): Promise<boolean> => {
    setIsSyncingLeagues(true);
    setIsSyncingReleases(true);
    try {
      const synced = await syncAllRemoteContent({
        bustCache: true,
        locale: progress.settings.locale,
        currentVersion: APP_SEMVER,
        currentContentVersion: progress.contentVersion,
        leagueTierId: progress.league.tier,
        timeoutMs: GITHUB_CONFIG.manualRequestTimeoutMs,
      });

      setAboutConfig(synced.aboutConfig);
      setReleases(synced.releasesResult.releases);
      setHasRemoteReleases(
        synced.releasesResult.fetchedFromRemote ||
          synced.releasesResult.releases.some((r) => r.source === 'github')
      );
      setLeaguesDataset(synced.leaguesResult.dataset);
      setRealLeaguePlayers(synced.realLeaderboardResult.players);

      setProgress((prev) => {
        const rollover = reconcileWeeklyLeagueRollover(
          prev.league,
          prev.profile,
          new Date(),
          synced.leaguesResult.dataset,
          synced.realLeaderboardResult.players,
          myPlayerId
        );
        const nextContentVersion =
          synced.updateResult.status === 'update_available' &&
          synced.updateResult.hasContentUpdate &&
          synced.updateResult.manifest
            ? synced.updateResult.manifest.content_version
            : prev.contentVersion;

        if (!rollover.changed && nextContentVersion === prev.contentVersion) {
          return prev;
        }
        return {
          ...prev,
          league: rollover.changed ? rollover.league : prev.league,
          contentVersion: nextContentVersion,
        };
      });

      if (
        synced.updateResult.status === 'update_available' &&
        synced.updateResult.hasContentUpdate &&
        synced.updateResult.updatedCourses &&
        synced.updateResult.updatedCourses.length > 0
      ) {
        saveCourseOverrides(synced.updateResult.updatedCourses);
        setCatalog(getCourseCatalog());
      }

      if (synced.updateOffer) {
        setUpdateOffer(synced.updateOffer);
      }

      return synced.anySucceeded;
    } finally {
      setIsSyncingLeagues(false);
      setIsSyncingReleases(false);
    }
  }, [progress.settings.locale, progress.contentVersion, progress.league.tier, myPlayerId]);

  const handleResetProgress = useCallback(() => {
    const fresh = createInitialProgress();
    setProgress((prev) => ({
      ...fresh,
      contentVersion: prev.contentVersion,
      profile: prev.profile,
      settings: prev.settings,
    }));
    setIsSettingsOpen(false);
    navigate({ screen: 'welcome' }, 'back');
  }, [navigate]);

  const strings = useMemo(
    () => getStrings(progress.settings.locale),
    [progress.settings.locale]
  );

  const tourSteps: SpotlightTourStep[] = useMemo(
    () =>
      TOUR_TARGET_IDS.map((targetId, idx) => ({
        targetId,
        title: strings.tourSteps[idx]?.title ?? '',
        description: strings.tourSteps[idx]?.description ?? '',
      })),
    [strings.tourSteps]
  );

  const activePathCourse =
    route.screen === 'path'
      ? loadedCoursesMap[route.courseId] ?? getCachedCourseById(route.courseId)
      : null;

  const screenAnimClass =
    navDirection === 'tab'
      ? 'animate-tab-switch'
      : navDirection === 'back'
      ? 'animate-screen-back'
      : 'animate-screen-forward';

  const screenKey =
    route.screen === 'path'
      ? `path-${route.courseId}`
      : route.screen === 'lesson'
      ? `lesson-${route.lesson.id}-p${route.partNumber}-${route.isRefillMode ? 'refill' : 'std'}`
      : route.screen;

  const activeBottomTab: BottomNavTab =
    route.screen === 'path'
      ? 'learn'
      : route.screen === 'competition'
      ? 'competition'
      : route.screen === 'account'
      ? 'account'
      : 'home';

  const showBottomNav =
    splashDone && onboardingDone && !isAppWiped && route.screen !== 'lesson';

  if (isAppWiped) {
    return (
      <WipedExitScreen
        strings={strings}
        onReopen={() => {
          window.location.reload();
        }}
      />
    );
  }

  return (
    <div
      className="relative min-h-screen w-full"
      style={{
        backgroundColor: 'var(--app-bg)',
        color: 'var(--app-text)',
      }}
    >
      {/* Static Coding Studio Background Blueprint Motifs (mounted once, GPU painted) */}
      <BackgroundSchematics locale={progress.settings.locale} />

      {/* Step 1: Real Functional Async Startup Loader (z-[60]) */}
      {!splashDone && (
        <SplashScreen
          loadingLabel={startupStatusLabel}
          progress={startupProgress}
          isReady={startupReady}
          displayVersion={displayVersion}
          onComplete={handleSplashComplete}
        />
      )}

      {/* First-Time Interactive Bitty Onboarding Flow (shown immediately after Splash on first launch) */}
      {!onboardingDone ? (
        splashDone ? (
          <div className="relative z-20">
            <Suspense fallback={null}>
              <OnboardingScreen
                catalog={catalog}
                locale={progress.settings.locale}
                soundEnabled={progress.settings.soundEnabled}
                bittyVoiceEnabled={progress.settings.bittyVoiceEnabled}
                sfxVolume={progress.settings.sfxVolume}
                hapticsEnabled={progress.settings.hapticsEnabled}
                onToggleBittyVoice={handleToggleBittyVoice}
                onComplete={handleCompleteOnboarding}
              />
            </Suspense>
          </div>
        ) : null
      ) : (
        <>
          {/* Step 2: Non-blocking Startup Update Check Popup (z-30) */}
          <StartupUpdatePopup
            phase={startupUpdatePhase}
            downloadPercent={startupDownloadPercent}
            strings={strings}
          />

          <div className="relative z-10 overflow-x-clip">
            <div key={screenKey} className={screenAnimClass}>
              {route.screen === 'welcome' && (
                <PullToRefresh
                  mode="window"
                  locale={progress.settings.locale}
                  disabled={
                    isCoursesFolderOpen ||
                    isCheatSheetsLibraryOpen ||
                    isSettingsOpen ||
                    isAboutOpen ||
                    isReleaseNotesOpen ||
                    isTourOpen ||
                    isImportSheetOpen ||
                    resourceModal.open ||
                    updateDialogState.open ||
                    Boolean(updateOffer) ||
                    Boolean(activeLegalDoc)
                  }
                  onRefresh={handlePullToRefreshAll}
                  testId="welcome-pull-to-refresh"
                >
                  <WelcomeScreen
                    catalog={catalog}
                    progress={progress}
                    displayVersion={displayVersion}
                    strings={strings}
                    splashFinished={splashDone}
                    isCoursesFolderOpen={isCoursesFolderOpen || isCoursesFolderEjected}
                    isCheatSheetsLibraryOpen={isCheatSheetsLibraryOpen || isCheatSheetsFolderEjected}
                    onOpenTour={handleOpenTour}
                    onOpenAbout={handleOpenAbout}
                    onOpenReleaseNotes={handleOpenReleaseNotes}
                    onOpenImportSheet={handleOpenImportSheet}
                    onOpenPointShop={handleOpenPointShop}
                    onOpenAllCourses={handleOpenAllCourses}
                    onOpenCheatSheetsLibrary={handleOpenCheatSheetsLibrary}
                    onToggleBittyVoice={handleToggleBittyVoice}
                    onContinueActiveLesson={() => void handleContinueActiveLessonDirect()}
                    onOpenCoursePath={handleSelectCourse}
                  />
                </PullToRefresh>
              )}

              {route.screen === 'path' && (
                activePathCourse ? (
                  <Suspense
                    fallback={
                      <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
                        <RefreshCw
                          className="h-6 w-6 animate-spin"
                          style={{ color: 'var(--app-accent)' }}
                          aria-hidden="true"
                        />
                      </div>
                    }
                  >
                    <LearningPathScreen
                    course={activePathCourse}
                    progress={progress}
                    justAdvancedLessonId={justAdvancedLessonId}
                    onBack={() => {
                      setJustAdvancedLessonId(null);
                      navigate({ screen: 'welcome' }, 'back');
                    }}
                    onOpenCheatSheet={handleOpenCheatSheet}
                    onOpenPointShop={handleOpenPointShop}
                    onClaimUnitChest={handleClaimUnitChest}
                    onOpenHeartsDepleted={(targetUnit, targetLesson) => {
                      const fallbackUnit = activePathCourse.units[0];
                      const fallbackLesson = fallbackUnit?.lessons[0];
                      const resolvedUnit = targetUnit ?? fallbackUnit;
                      const resolvedLesson = targetLesson ?? fallbackLesson;
                      handleOpenHeartsDepleted(
                        resolvedUnit && resolvedLesson
                          ? {
                              courseId: activePathCourse.id,
                              unit: resolvedUnit,
                              lesson: resolvedLesson,
                            }
                          : undefined
                      );
                    }}
                    onStartLesson={(unit, lesson, partNumber) => {
                      setJustAdvancedLessonId(null);
                      navigate(
                        {
                          screen: 'lesson',
                          courseId: activePathCourse.id,
                          unit,
                          lesson,
                          partNumber,
                          isRefillMode: false,
                        },
                        'forward'
                      );
                    }}
                    onStartRefillPractice={(unit, lesson) => {
                      setJustAdvancedLessonId(null);
                      navigate(
                        {
                          screen: 'lesson',
                          courseId: activePathCourse.id,
                          unit,
                          lesson,
                          partNumber: 1,
                          isRefillMode: true,
                        },
                        'forward'
                      );
                    }}
                  />
                  </Suspense>
                ) : (
                  <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
                    <RefreshCw
                      className={`h-6 w-6 ${isLoadingCourseModule ? 'animate-spin' : ''}`}
                      style={{ color: 'var(--app-accent)' }}
                      aria-hidden="true"
                    />
                    <p className="mt-3 text-sm font-medium" style={{ color: 'var(--app-text-muted)' }}>
                      {strings.loadingCourseModule}
                    </p>
                    {!isLoadingCourseModule && (
                      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => void ensureCourseLoaded(route.courseId)}
                          className="tactile-btn min-h-[44px] cursor-pointer rounded-[12px] border px-4 text-xs font-bold"
                          style={{
                            backgroundColor: 'var(--app-accent)',
                            borderColor: 'var(--app-accent-depth)',
                            color: 'var(--app-on-accent)',
                          }}
                        >
                          {strings.retryCheck}
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate({ screen: 'welcome' }, 'back')}
                          className="interactive-card min-h-[44px] cursor-pointer rounded-[12px] border px-4 text-xs font-bold"
                          style={{
                            backgroundColor: 'var(--app-surface)',
                            borderColor: 'var(--app-border)',
                            color: 'var(--app-text)',
                          }}
                        >
                          {strings.back}
                        </button>
                      </div>
                    )}
                  </div>
                )
              )}

              {route.screen === 'competition' && (
                <Suspense
                  fallback={
                    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
                      <RefreshCw
                        className="h-6 w-6 animate-spin"
                        style={{ color: 'var(--app-accent)' }}
                        aria-hidden="true"
                      />
                    </div>
                  }
                >
                  <PullToRefresh
                    mode="window"
                    locale={progress.settings.locale}
                    disabled={
                      isSettingsOpen ||
                      isAboutOpen ||
                      isReleaseNotesOpen ||
                      resourceModal.open ||
                      updateDialogState.open ||
                      Boolean(updateOffer) ||
                      Boolean(activeLegalDoc)
                    }
                    onRefresh={handlePullToRefreshAll}
                    testId="competition-pull-to-refresh"
                  >
                    <CompetitionScreen
                      progress={progress}
                      leaguesDataset={leaguesDataset}
                      realPlayers={realLeaguePlayers}
                      myPlayerId={myPlayerId}
                      isSyncingLeagues={isSyncingLeagues}
                      onRefreshLeagues={() => void syncLeaguesRemote(true)}
                      onDismissRolloverBanner={handleDismissLeagueRolloverBanner}
                      onJoinLeague={handleJoinLeague}
                    />
                  </PullToRefresh>
                </Suspense>
              )}

              {route.screen === 'account' && (
                <Suspense
                  fallback={
                    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
                      <RefreshCw
                        className="h-6 w-6 animate-spin"
                        style={{ color: 'var(--app-accent)' }}
                        aria-hidden="true"
                      />
                    </div>
                  }
                >
                  <AccountScreen
                    catalog={catalog}
                    progress={progress}
                    onOpenSettings={handleOpenSettings}
                    onOpenLegalDoc={handleOpenLegalDoc}
                    onSelectCourse={handleSelectCourse}
                    onSaveProfile={handleSaveProfile}
                  />
                </Suspense>
              )}

              {route.screen === 'lesson' && (
                <Suspense
                  fallback={
                    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
                      <RefreshCw
                        className="h-6 w-6 animate-spin"
                        style={{ color: 'var(--app-accent)' }}
                        aria-hidden="true"
                      />
                    </div>
                  }
                >
                  <LessonScreen
                  unit={route.unit}
                  lesson={route.lesson}
                  partNumber={route.partNumber}
                  progress={progress}
                  isRefillMode={route.isRefillMode}
                  onConsumeClue={handleConsumeClue}
                  onCluesDepleted={handleOpenCluesDepleted}
                  onHeartsDepleted={() =>
                    handleOpenHeartsDepleted({
                      courseId: route.courseId,
                      unit: route.unit,
                      lesson: route.lesson,
                    })
                  }
                  onUpdateHearts={handleUpdateHearts}
                  onOpenPointShop={handleOpenPointShop}
                  onOpenCheatSheet={handleOpenCheatSheet}
                  onCompleteLesson={handleCompleteLesson}
                  onStartNextPart={(nextPart) => {
                    if (progress.hearts <= 0) {
                      handleOpenHeartsDepleted({
                        courseId: route.courseId,
                        unit: route.unit,
                        lesson: route.lesson,
                      });
                      return;
                    }
                    navigate(
                      {
                        screen: 'lesson',
                        courseId: route.courseId,
                        unit: route.unit,
                        lesson: route.lesson,
                        partNumber: nextPart,
                        isRefillMode: false,
                      },
                      'forward'
                    );
                  }}
                  onExit={() => {
                    void ensureCourseLoaded(route.courseId);
                    navigate({ screen: 'path', courseId: route.courseId }, 'back');
                  }}
                />
                </Suspense>
              )}
            </div>
          </div>

          {/* Floating Pill Bottom Navigation Dock (hidden on Splash, Onboarding, and Lessons) */}
          {showBottomNav && (
            <BottomNavBar
              activeTab={activeBottomTab}
              avatar={progress.profile.avatar}
              displayName={progress.profile.displayName}
              hasUnjoinedLeague={!progress.league.joined}
              strings={strings}
              soundEnabled={progress.settings.soundEnabled}
              hapticsEnabled={progress.settings.hapticsEnabled}
              onSelectTab={handleSelectBottomNavTab}
            />
          )}

          {/* Step 3: Interactive Spotlight Tour (z-50, above all bottom sheets) */}
          <SpotlightTour
            isOpen={isTourOpen}
            steps={tourSteps}
            strings={strings}
            soundEnabled={progress.settings.soundEnabled}
            hapticsEnabled={progress.settings.hapticsEnabled}
            onComplete={handleCloseTour}
            onSkip={handleCloseTour}
          />

          {/* Global Slide-Up Bottom Sheets (z-40 primary, z-[45] sub-sheets, z-50 destructive confirm) */}
          <Suspense fallback={null}>
            {(hasMountedSettings || isSettingsOpen) && (
              <SettingsSheet
                isOpen={isSettingsOpen}
                displayVersion={displayVersion}
                progress={progress}
                onUpdateSettings={handleUpdateSettings}
                onSelectThemePreset={handleSelectThemePreset}
                onExportProgress={() => exportProgressJsonFile(progress)}
                onImportProgress={handleImportRestoredProgress}
                onResetProgress={handleResetProgress}
                onRequestWipeData={handleRequestWipeData}
                onCheckUpdates={() => void handleRunManualUpdateCheck()}
                onTestNotification={handleTestNotification}
                onClose={handleCloseSettings}
              />
            )}
          </Suspense>

          <WipeDataConfirmModal
            isOpen={isWipeConfirmOpen}
            strings={strings}
            onCancel={() => setIsWipeConfirmOpen(false)}
            onConfirmWipe={handleConfirmWipeData}
          />

          <Suspense fallback={null}>
            {(hasMountedReleaseNotes || isReleaseNotesOpen) && (
              <ReleaseNotesModal
                isOpen={isReleaseNotesOpen}
                displayVersion={displayVersion}
                releases={releases}
                isSyncing={isSyncingReleases}
                locale={progress.settings.locale}
                strings={strings}
                soundEnabled={progress.settings.soundEnabled}
                hapticsEnabled={progress.settings.hapticsEnabled}
                onPullRefresh={handlePullToRefreshAll}
                onStartLearning={() => {
                  setIsReleaseNotesOpen(false);
                  if (route.screen !== 'lesson') {
                    void handleContinueActiveLessonDirect();
                  }
                }}
                onOpenAbout={handleOpenAbout}
                onClose={handleCloseReleaseNotes}
              />
            )}
          </Suspense>

          <ImportProgressSheet
            isOpen={isImportSheetOpen}
            strings={strings}
            soundEnabled={progress.settings.soundEnabled}
            hapticsEnabled={progress.settings.hapticsEnabled}
            onImportProgress={handleImportRestoredProgress}
            onClose={handleCloseImportSheet}
          />

          <AboutAwanModal
            isOpen={isAboutOpen}
            displayVersion={displayVersion}
            locale={progress.settings.locale}
            aboutConfig={aboutConfig}
            strings={strings}
            onPullRefresh={handlePullToRefreshAll}
            onOpenLegalDoc={handleOpenLegalDoc}
            onClose={handleCloseAbout}
          />

          <LegalDocModal
            docKind={activeLegalDoc}
            locale={progress.settings.locale}
            strings={strings}
            soundEnabled={progress.settings.soundEnabled}
            hapticsEnabled={progress.settings.hapticsEnabled}
            onClose={handleCloseLegalDoc}
          />

          <ResourceShopModal
            isOpen={resourceModal.open}
            mode={resourceModal.mode}
            progress={progress}
            strings={strings}
            onExchangeHeart={handleExchangeHeart}
            onExchangeClue={handleExchangeClue}
            onApplyRedeemReward={handleApplyRedeemReward}
            onStartRefillPractice={
              resourceModal.refillContext
                ? () => {
                    const ctx = resourceModal.refillContext!;
                    setResourceModal((prev) => ({ ...prev, open: false }));
                    navigate(
                      {
                        screen: 'lesson',
                        courseId: ctx.courseId,
                        unit: ctx.unit,
                        lesson: ctx.lesson,
                        partNumber: 1,
                        isRefillMode: true,
                      },
                      'forward'
                    );
                  }
                : undefined
            }
            onClose={handleCloseResourceModal}
          />

          <CheatSheetModal
            isOpen={activeCheatSheet !== null}
            cheatSheet={activeCheatSheet}
            locale={progress.settings.locale}
            codeFontSize={progress.settings.codeFontSize}
            onClose={handleCloseCheatSheet}
          />

          <CoursesFolderModal
            open={isCoursesFolderOpen}
            originRect={coursesOriginRect}
            getOriginRect={getLiveCoursesOriginRect}
            onFlightStateChange={setIsCoursesFolderEjected}
            catalog={catalog}
            progress={progress}
            strings={strings}
            onSelectCourse={handleSelectCourse}
            onContinueActiveCourse={handleContinueActiveCourse}
            onOpenPointShop={() => {
              setIsCoursesFolderOpen(false);
              handleOpenPointShop();
            }}
            onClose={handleCloseAllCourses}
          />

          <CheatSheetsLibraryModal
            open={isCheatSheetsLibraryOpen}
            originRect={cheatsheetsOriginRect}
            getOriginRect={getLiveCheatSheetsOriginRect}
            onFlightStateChange={setIsCheatSheetsFolderEjected}
            catalog={catalog}
            completedLessonIds={progress.completedLessonIds}
            lessonStars={progress.lessonStars}
            initialCourseId={progress.activeCourseId}
            locale={progress.settings.locale}
            codeFontSize={progress.settings.codeFontSize}
            soundEnabled={progress.settings.soundEnabled}
            hapticsEnabled={progress.settings.hapticsEnabled}
            strings={strings}
            getCachedCourse={getCachedCourseById}
            onLoadCourse={ensureCourseLoaded}
            onClose={handleCloseCheatSheetsLibrary}
          />

          <UpdateDialog
            isOpen={updateDialogState.open}
            isChecking={updateDialogState.checking}
            result={updateDialogState.result}
            contentVersion={progress.contentVersion}
            displayVersion={displayVersion}
            locale={progress.settings.locale}
            onRetry={() => void handleRunManualUpdateCheck()}
            onClose={handleCloseUpdateDialog}
          />

          <BittyNotificationBanner
            notification={activeNotification}
            closeLabel={strings.close}
            onDismiss={() => setActiveNotification(null)}
          />

          <UpdateOfferModal
            offer={splashDone && onboardingDone ? updateOffer : null}
            locale={progress.settings.locale}
            onUpdateNow={(url) => {
              window.open(url, '_blank', 'noopener,noreferrer');
            }}
            onDismissLater={(ver) => {
              dismissUpdateOfferForSession(ver);
              setUpdateOffer(null);
            }}
          />
        </>
      )}
    </div>
  );
}
