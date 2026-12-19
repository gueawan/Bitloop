import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Coins,
  Flame,
  HelpCircle,
  Info,
  Play,
  Star,
  Upload,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { CourseMeta, FolderOriginRect, UserProgress } from '../models/types';
import { APP_NAME, AppStrings, pickText } from '../l10n/strings';
import {
  getCourseMetaProgress,
  getTotalStars,
} from '../utils/lessonEngine';
import { pickNextBittyLine } from '../utils/bittyDialogue';
import { getPersonalizedTimeGreeting } from '../utils/timeLocale';
import {
  triggerBittyEasterEggFeedback,
  triggerBittyPokeFeedback,
  triggerFolderPopFeedback,
  triggerTapFeedback,
} from '../services/audioHapticService';
import {
  isBittyVoiceSupportedForLocale,
  playBittyVoice,
  playWelcomeBackVoiceOnce,
  stopBittyVoice,
} from '../services/bittyVoice';
import { BitloopLogo } from '../components/BitloopLogo';
import { BittyCompanion } from '../components/BittyCompanion';
import { CrosshairGridBackdrop } from '../components/CrosshairGridBackdrop';
import {
  getSessionEasterEggs,
  InlineEasterEggPill,
} from '../components/BackgroundSchematics';
import { FolderIcon3D } from '../components/FolderIcon3D';
import { LanguageIcon } from '../components/LanguageIcon';

interface WelcomeScreenProps {
  catalog: CourseMeta[];
  progress: UserProgress;
  displayVersion: string;
  strings: AppStrings;
  splashFinished: boolean;
  isCoursesFolderOpen?: boolean;
  isCheatSheetsLibraryOpen?: boolean;
  onOpenAbout: () => void;
  onOpenTour: () => void;
  onOpenReleaseNotes: () => void;
  onOpenImportSheet: () => void;
  onOpenPointShop: () => void;
  onOpenAllCourses: (
    originRect?: FolderOriginRect,
    getOriginRect?: () => FolderOriginRect | null
  ) => void;
  onOpenCheatSheetsLibrary: (
    originRect?: FolderOriginRect,
    getOriginRect?: () => FolderOriginRect | null
  ) => void;
  onToggleBittyVoice: () => void;
  onContinueActiveLesson: () => void;
  onOpenCoursePath: (courseId: string) => void;
}

function captureOriginRect(el: HTMLElement): FolderOriginRect {
  const trigger = el.closest<HTMLElement>('.folder-3d-trigger');
  const prevTriggerTransform = trigger ? trigger.style.transform : '';
  const prevTriggerTransition = trigger ? trigger.style.transition : '';

  if (trigger) {
    trigger.style.transition = 'none';
    trigger.style.transform = 'none';
  }

  const rect = el.getBoundingClientRect();

  if (trigger) {
    trigger.style.transform = prevTriggerTransform;
    trigger.style.transition = prevTriggerTransition;
  }

  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

const TimeGreetingText: React.FC<{
  locale: 'id' | 'en';
  displayName?: string | null;
}> = React.memo(({ locale, displayName }) => {
  const [clockTick, setClockTick] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setClockTick(Date.now());
    }, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const greeting = useMemo(
    () => getPersonalizedTimeGreeting(locale, displayName, new Date(clockTick)),
    [locale, displayName, clockTick]
  );

  return (
    <p
      data-testid="welcome-time-greeting"
      className="mb-1.5 truncate px-0.5 text-xs font-semibold tracking-tight sm:mb-2.5 sm:text-[13px]"
      style={{ color: 'var(--app-text-muted)' }}
    >
      {greeting}
    </p>
  );
});

TimeGreetingText.displayName = 'TimeGreetingText';

export const WelcomeScreen: React.FC<WelcomeScreenProps> = React.memo(({
  catalog,
  progress,
  displayVersion,
  strings,
  splashFinished,
  isCoursesFolderOpen = false,
  isCheatSheetsLibraryOpen = false,
  onOpenAbout,
  onOpenTour,
  onOpenReleaseNotes,
  onOpenImportSheet,
  onOpenPointShop,
  onOpenAllCourses,
  onOpenCheatSheetsLibrary,
  onToggleBittyVoice,
  onContinueActiveLesson,
  onOpenCoursePath,
}) => {
  const locale = progress.settings.locale;
  const soundOn = progress.settings.soundEnabled;
  const bittyVoiceOn = progress.settings.bittyVoiceEnabled ?? true;
  const sfxVolume = progress.settings.sfxVolume;
  const hapticsOn = progress.settings.hapticsEnabled;
  const bittyPersonality = progress.settings.bittyPersonality ?? 'normal';
  const learnerName =
    progress.profile.displayName?.trim() || strings.motivationalFallbackName;

  // 4 per-session non-repeating dev easter eggs placed in open mobile/tablet canvas slots
  const mobileEasterEggs = useMemo(() => getSessionEasterEggs(locale, 4), [locale]);

  // Interactive Bitty companion tap-toast state (brief floating toast on tap, zero layout shift)
  const [bittyMessage, setBittyMessage] = useState<string>('');
  const [bittyToastVisible, setBittyToastVisible] = useState(false);
  const [wiggleTrigger, setWiggleTrigger] = useState(1);
  const [bittyMood, setBittyMood] = useState<'welcome' | 'happy' | 'easterEgg'>('welcome');
  const [dockTab, setDockTab] = useState<'recent' | 'stats'>('recent');
  const [isDesktopLayout, setIsDesktopLayout] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const cheerTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const rapidTapTimestampsRef = useRef<number[]>([]);
  const coursesFolderIconRef = useRef<HTMLSpanElement | null>(null);
  const syntaxFolderIconRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(min-width: 1024px)');
    const sync = () => setIsDesktopLayout(mql.matches);
    sync();
    mql.addEventListener('change', sync);
    return () => mql.removeEventListener('change', sync);
  }, []);

  // Reset Bitty mood and clean up active timers on dependency change / unmount
  useEffect(() => {
    if (!splashFinished) return;
    setBittyMood('welcome');
    setWiggleTrigger((n) => n + 1);

    return () => {
      if (cheerTimerRef.current !== null) {
        window.clearTimeout(cheerTimerRef.current);
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [splashFinished, bittyPersonality, locale, learnerName]);

  const voiceSupported = isBittyVoiceSupportedForLocale(locale);

  // Play returning-user welcome greeting voice clip at most once per session (Indonesian only)
  useEffect(() => {
    if (!splashFinished || !bittyVoiceOn || !voiceSupported) return;
    playWelcomeBackVoiceOnce({
      locale,
      personality: bittyPersonality,
      enabled: bittyVoiceOn,
      volumePercent: sfxVolume,
    });
  }, [splashFinished, bittyVoiceOn, voiceSupported, locale, bittyPersonality, sfxVolume]);

  useEffect(() => {
    return () => {
      stopBittyVoice();
    };
  }, []);

  const handleTapBitty = () => {
    const now = Date.now();
    const recent = rapidTapTimestampsRef.current.filter((t) => now - t <= 1200);
    recent.push(now);
    rapidTapTimestampsRef.current = recent;

    const isRapidEasterEgg = recent.length >= 3;
    setWiggleTrigger((n) => n + 1);

    if (isRapidEasterEgg) {
      rapidTapTimestampsRef.current = [];
      triggerBittyEasterEggFeedback(soundOn, hapticsOn);
      if (bittyVoiceOn && voiceSupported) {
        playBittyVoice('bitty_rapid_tap', {
          locale,
          personality: bittyPersonality,
          enabled: true,
          volumePercent: sfxVolume,
        });
      }
      setBittyMood('easterEgg');
      setBittyMessage(pickNextBittyLine(bittyPersonality, 'rapidTap', locale, learnerName));
    } else {
      triggerBittyPokeFeedback(soundOn, hapticsOn);
      if (bittyVoiceOn && voiceSupported) {
        playBittyVoice('bitty_tap', {
          locale,
          personality: bittyPersonality,
          enabled: true,
          volumePercent: sfxVolume,
        });
      }
      setBittyMood('happy');
      setBittyMessage(pickNextBittyLine(bittyPersonality, 'welcomeTip', locale, learnerName));
    }

    setBittyToastVisible(true);

    if (cheerTimerRef.current !== null) {
      window.clearTimeout(cheerTimerRef.current);
    }
    cheerTimerRef.current = window.setTimeout(
      () => {
        setBittyMood('welcome');
      },
      isRapidEasterEgg ? 1600 : 1000
    );

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setBittyToastVisible(false);
    }, 3200);
  };

  const activeCourse = useMemo(() => {
    return catalog.find((c) => c.id === progress.activeCourseId) ?? catalog[0] ?? null;
  }, [catalog, progress.activeCourseId]);

  const totalStars = useMemo(
    () => getTotalStars(progress.lessonStars),
    [progress.lessonStars]
  );

  const unlockedCheatSheetCounts = useMemo(() => {
    let unlocked = 0;
    let total = 0;
    for (const meta of catalog) {
      const prog = getCourseMetaProgress(meta, progress.completedLessonIds, progress.lessonStars);
      unlocked += prog.unlockedUnits;
      total += prog.totalUnits;
    }
    return { unlocked, total };
  }, [catalog, progress.completedLessonIds, progress.lessonStars]);

  const recentCoursesWithProgress = useMemo(() => {
    const hasAnyPartProgress = Object.values(progress.lessonPartsCompleted ?? {}).some(
      (count) => count > 0
    );
    if (progress.completedLessonIds.length === 0 && !hasAnyPartProgress) {
      return [];
    }

    const completedSet = new Set(progress.completedLessonIds);
    const partialIds = new Set(
      Object.entries(progress.lessonPartsCompleted ?? {})
        .filter(([, count]) => count > 0)
        .map(([lessonId]) => lessonId)
    );
    const touchedCourseIds = new Set<string>();

    for (const id of progress.recentCourseIds ?? []) {
      touchedCourseIds.add(id);
    }

    for (const meta of catalog) {
      const hasDone = meta.unitLessonIds.some((uLessons) =>
        uLessons.some((lId) => completedSet.has(lId) || partialIds.has(lId))
      );
      if (hasDone) touchedCourseIds.add(meta.id);
    }

    const orderedIds = Array.from(touchedCourseIds);
    return orderedIds
      .map((id) => catalog.find((c) => c.id === id))
      .filter((c): c is CourseMeta => Boolean(c))
      .map((meta) => ({
        meta,
        summary: getCourseMetaProgress(meta, progress.completedLessonIds, progress.lessonStars),
      }))
      .slice(0, 2);
  }, [
    catalog,
    progress.completedLessonIds,
    progress.lessonPartsCompleted,
    progress.recentCourseIds,
    progress.lessonStars,
  ]);

  const brandWordmark = (
    <div className="flex min-w-0 items-center gap-2 lg:flex-wrap lg:gap-2.5">
      <h1 className="truncate text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[42px]">
        {APP_NAME}
      </h1>
      <button
        type="button"
        onClick={() => {
          triggerFolderPopFeedback(soundOn, hapticsOn);
          onOpenReleaseNotes();
        }}
        data-testid="welcome-version-btn"
        aria-label={strings.releaseNotesOpenAria(displayVersion)}
        className="group -my-2 inline-flex min-h-[44px] shrink-0 cursor-pointer items-center"
      >
        <span
          className="interactive-card inline-flex min-h-[26px] items-center rounded-full border px-2 py-0.5 text-[11px] font-bold tracking-wide tabular-nums sm:min-h-[28px] sm:px-2.5 sm:text-xs"
          style={{
            backgroundColor: 'var(--app-accent-soft)',
            borderColor: 'var(--app-accent)',
            color: 'var(--app-accent)',
          }}
        >
          {displayVersion}
        </span>
      </button>
    </div>
  );

  return (
    <div className="pt-safe relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-2.5 sm:px-6 sm:pb-5 lg:px-8">
      {/* Top Bar: Mobile/Tablet Wordmark + Version on left, 3 Circular Utility Buttons on right */}
      <header className="mb-1.5 flex w-full max-w-[680px] items-center justify-between gap-2 self-center sm:mb-3 lg:max-w-none lg:justify-end">
        {!isDesktopLayout && <div className="min-w-0">{brandWordmark}</div>}

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {voiceSupported && (
            <button
              type="button"
              onClick={() => {
                triggerTapFeedback(soundOn, hapticsOn);
                onToggleBittyVoice();
              }}
              data-testid="welcome-voice-toggle"
              aria-pressed={bittyVoiceOn}
              aria-label={bittyVoiceOn ? strings.bittyVoiceOnLabel : strings.bittyVoiceOffLabel}
              title={bittyVoiceOn ? strings.bittyVoiceOnLabel : strings.bittyVoiceOffLabel}
              className="interactive-card group flex h-11 w-11 min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border"
              style={{
                backgroundColor: bittyVoiceOn ? 'var(--app-surface)' : 'var(--app-surface-elevated)',
                borderColor: 'var(--app-border)',
                color: bittyVoiceOn ? 'var(--app-accent)' : 'var(--app-text-muted)',
              }}
            >
              {bittyVoiceOn ? (
                <Volume2 size={20} className="icon-pop-hover" aria-hidden="true" />
              ) : (
                <VolumeX size={20} className="icon-pop-hover" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              triggerFolderPopFeedback(soundOn, hapticsOn);
              onOpenAbout();
            }}
            data-testid="welcome-info-btn"
            aria-label={strings.aboutAppAria}
            className="interactive-card group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            <Info size={20} className="icon-pop-hover" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => {
              triggerFolderPopFeedback(soundOn, hapticsOn);
              onOpenTour();
            }}
            data-testid="welcome-help-btn"
            aria-label={strings.helpGuideAria}
            className="interactive-card group flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            <HelpCircle size={20} className="icon-pop-hover" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Responsive Studio Grid: Symmetrical Compact 2-Col Hero + Tray below (<1024px) | 3-Col Studio (>=1024px) */}
      <main className="mx-auto grid w-full max-w-[680px] flex-1 grid-cols-[minmax(112px,38%)_minmax(0,1fr)] content-start items-stretch gap-x-2.5 gap-y-2 pb-28 pt-0 sm:gap-x-4 sm:gap-y-3.5 lg:my-auto lg:max-w-none lg:grid-cols-12 lg:content-center lg:items-center lg:gap-7 lg:pb-28 lg:pt-2">
        {/* Mobile/Tablet Easter-Egg Slot 1: Top open canvas space above hero (never collides with header) */}
        <div className="pointer-events-none col-span-2 flex justify-end px-0.5 lg:hidden">
          <InlineEasterEggPill
            testId="welcome-easter-egg-1"
            text={mobileEasterEggs[0]}
          />
        </div>

        {/* LEFT COLUMN: Compact 3D Folder Tiles (<1024px) | Wordmark + Full Folder Cards (>=1024px) */}
        <section className="col-span-1 flex min-w-0 flex-col justify-between gap-2.5 sm:gap-3 lg:col-span-4 lg:justify-center lg:gap-5">
          {isDesktopLayout && <div>{brandWordmark}</div>}

          {/* 3D Layered Folder Quick-Access Tiles (Single refs kept intact across all viewports) */}
          <div className="flex flex-1 flex-col gap-2.5 sm:gap-3 lg:flex-none">
            <button
              type="button"
              onClick={() => {
                const getLiveRect = () => {
                  const target = coursesFolderIconRef.current;
                  return target && target.isConnected ? captureOriginRect(target) : null;
                };
                onOpenAllCourses(getLiveRect() ?? undefined, getLiveRect);
              }}
              data-testid="welcome-all-courses-btn"
              data-tour-id="tour-all-courses"
              data-folder-active={isCoursesFolderOpen ? 'true' : 'false'}
              aria-expanded={isCoursesFolderOpen}
              className={`${
                isDesktopLayout
                  ? 'interactive-card border'
                  : 'border-0 transition-transform duration-150 active:scale-95'
              } folder-3d-trigger group flex min-h-[102px] w-full flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[18px] px-2 py-2.5 text-center sm:min-h-[112px] sm:px-3 lg:min-h-[76px] lg:flex-none lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:p-4 lg:text-left`}
              style={{
                backgroundColor: isDesktopLayout ? 'var(--app-surface)' : 'transparent',
                borderColor: isDesktopLayout ? 'var(--app-border)' : 'transparent',
                color: 'var(--app-text)',
              }}
            >
              <div className="flex min-w-0 flex-col items-center gap-1.5 lg:flex-row lg:items-center lg:gap-3.5">
                <span
                  ref={coursesFolderIconRef}
                  data-testid="welcome-courses-folder-icon"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center"
                >
                  <FolderIcon3D
                    variant="courses"
                    size={48}
                    isEjected={isCoursesFolderOpen}
                  />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight sm:text-sm">
                    {strings.allCourses}
                  </div>
                  <div
                    className="mt-0.5 hidden text-xs leading-snug lg:block"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {strings.allCoursesDescDynamic(
                      catalog.length,
                      catalog[0]?.unitCount ?? 16
                    )}
                  </div>
                </div>
              </div>
              <ArrowRight
                size={18}
                className="icon-arrow-nudge hidden shrink-0 lg:block"
                style={{ color: 'var(--app-text-muted)' }}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => {
                const getLiveRect = () => {
                  const target = syntaxFolderIconRef.current;
                  return target && target.isConnected ? captureOriginRect(target) : null;
                };
                onOpenCheatSheetsLibrary(getLiveRect() ?? undefined, getLiveRect);
              }}
              data-testid="welcome-cheatsheets-btn"
              data-tour-id="tour-cheat-sheets"
              data-folder-active={isCheatSheetsLibraryOpen ? 'true' : 'false'}
              aria-expanded={isCheatSheetsLibraryOpen}
              className={`${
                isDesktopLayout
                  ? 'interactive-card border'
                  : 'border-0 transition-transform duration-150 active:scale-95'
              } folder-3d-trigger group flex min-h-[102px] w-full flex-1 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[18px] px-2 py-2.5 text-center sm:min-h-[112px] sm:px-3 lg:min-h-[76px] lg:flex-none lg:flex-row lg:items-center lg:justify-between lg:gap-3 lg:p-4 lg:text-left`}
              style={{
                backgroundColor: isDesktopLayout ? 'var(--app-surface)' : 'transparent',
                borderColor: isDesktopLayout ? 'var(--app-border)' : 'transparent',
                color: 'var(--app-text)',
              }}
            >
              <div className="flex min-w-0 flex-col items-center gap-1.5 lg:flex-row lg:items-center lg:gap-3.5">
                <span
                  ref={syntaxFolderIconRef}
                  data-testid="welcome-syntax-folder-icon"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center"
                >
                  <FolderIcon3D
                    variant="syntax"
                    size={48}
                    isEjected={isCheatSheetsLibraryOpen}
                  />
                </span>
                <div className="min-w-0">
                  <div className="flex flex-col items-center gap-1 lg:flex-row lg:flex-wrap lg:items-center lg:gap-2">
                    <span className="text-xs font-bold leading-tight sm:text-sm">
                      {strings.cheatSheetsLibrary}
                    </span>
                    <span
                      className="rounded-[6px] px-1.5 py-0.5 text-[10px] font-semibold tabular-nums"
                      style={{
                        backgroundColor: 'var(--app-accent-soft)',
                        color: 'var(--app-accent)',
                      }}
                    >
                      {unlockedCheatSheetCounts.unlocked}/{unlockedCheatSheetCounts.total}
                    </span>
                  </div>
                  <div
                    className="mt-0.5 hidden text-xs leading-snug lg:block"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {strings.cheatSheetsLibraryDesc}
                  </div>
                </div>
              </div>
              <ArrowRight
                size={18}
                className="icon-arrow-nudge hidden shrink-0 lg:block"
                style={{ color: 'var(--app-text-muted)' }}
                aria-hidden="true"
              />
            </button>
          </div>
        </section>

        {/* CENTER / RIGHT HERO: Symmetrical Bitty + Open Terminal Wireframe ({>_}) over Subtle Grid */}
        <section className="relative col-span-1 flex min-w-0 flex-col items-center justify-between lg:col-span-4 lg:min-h-[400px] lg:justify-center lg:py-4">
          <CrosshairGridBackdrop showRadialTint />

          <div
            data-tour-id="tour-welcome-hero"
            className="relative z-10 flex h-full w-full flex-col items-center justify-between gap-2.5 sm:gap-3 lg:h-auto lg:max-w-[290px] lg:justify-center lg:gap-4"
          >
            {/* Interactive Bitty Companion centered directly above main.loop */}
            <div className="flex w-full justify-center">
              <button
                type="button"
                onClick={handleTapBitty}
                data-testid="welcome-bitty-btn"
                data-bitty-mood={bittyMood}
                aria-label={strings.bittyTapAria}
                className="interactive-card flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-[14px] border sm:h-14 sm:w-14 lg:h-16 lg:w-16 lg:rounded-[18px]"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor:
                    bittyMood === 'easterEgg' ? 'var(--app-accent)' : 'var(--app-border)',
                }}
              >
                <BittyCompanion
                  mood={bittyMood}
                  personality={bittyPersonality}
                  size={isDesktopLayout ? 52 : 40}
                  wiggleTrigger={wiggleTrigger}
                  label={strings.bittyTapAria}
                />
              </button>
            </div>

            {/* Transparent Terminal / IDE Wireframe floating directly over the background grid */}
            <div
              data-testid="welcome-emblem-card"
              className="flex w-full max-w-[228px] flex-1 flex-col overflow-hidden rounded-2xl border sm:max-w-[260px] lg:max-w-[276px] lg:flex-none"
              style={{
                backgroundColor: 'transparent',
                borderColor: 'color-mix(in srgb, var(--app-accent) 44%, var(--app-border) 56%)',
              }}
            >
              {/* Compact Window Titlebar */}
              <div
                data-testid="welcome-ide-titlebar"
                className="flex shrink-0 items-center justify-between gap-2 border-b px-3 py-1.5 sm:px-3.5 sm:py-2"
                style={{
                  borderColor: 'color-mix(in srgb, var(--app-border) 88%, transparent)',
                }}
              >
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span
                    className="h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2"
                    style={{ backgroundColor: 'var(--app-text)', opacity: 0.65 }}
                  />
                  <span
                    className="h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2"
                    style={{ backgroundColor: 'var(--app-text)', opacity: 0.45 }}
                  />
                  <span
                    className="h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2"
                    style={{ backgroundColor: 'var(--app-text)', opacity: 0.28 }}
                  />
                </div>
                <span
                  data-testid="welcome-ide-filename"
                  className="font-code text-[10px] font-semibold tracking-tight opacity-80 select-none"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  main.loop
                </span>
              </div>

              {/* Open Wireframe Body: Left Line-Number Gutter + Centered {>_} & Pill */}
              <div className="relative flex min-h-[126px] flex-1 flex-col items-center justify-center px-8 py-4 text-center sm:min-h-[144px] sm:px-9 sm:py-5 lg:min-h-[176px] lg:flex-none lg:px-11 lg:py-7">
                <div
                  data-testid="welcome-ide-gutter"
                  aria-hidden="true"
                  className="font-code pointer-events-none absolute inset-y-3 left-2.5 flex flex-col justify-between text-[10px] font-medium leading-none tabular-nums opacity-50 select-none sm:inset-y-3.5 sm:left-3 lg:inset-y-4 lg:left-3.5"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  <span>01</span>
                  <span>02</span>
                  <span>03</span>
                  <span>04</span>
                </div>

                <BitloopLogo
                  variant="glyph"
                  size={isDesktopLayout ? 112 : 76}
                />
                <span
                  className="mt-3 rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase sm:mt-3.5 sm:px-3 sm:py-1 sm:text-[11px] lg:mt-4"
                  style={{
                    backgroundColor: 'var(--app-surface)',
                    borderColor: 'var(--app-border)',
                    color: 'var(--app-accent)',
                  }}
                >
                  {strings.offlineStudioBadge}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile/Tablet Easter-Egg Slot 2: Clean divider gap between Hero and Action Tray */}
        <div className="pointer-events-none col-span-2 flex justify-center py-0.5 lg:hidden">
          <InlineEasterEggPill
            testId="welcome-easter-egg-2"
            text={mobileEasterEggs[1]}
          />
        </div>

        {/* RIGHT / BOTTOM DOCK: Unified Minimalist Studio Tray */}
        <section className="col-span-2 w-full min-w-0 lg:col-span-4">
          <div
            data-testid="welcome-studio-tray"
            className="space-y-2.5 rounded-[26px] border p-3 sm:space-y-3 sm:rounded-[28px] sm:p-4"
            style={{
              backgroundColor: 'color-mix(in srgb, var(--app-surface) 78%, var(--app-accent-soft) 22%)',
              borderColor: 'var(--app-border)',
            }}
          >
            {/* Device-Aware Local Time-of-Day Greeting (isolated leaf ticker) */}
            <TimeGreetingText
              locale={locale}
              displayName={progress.profile.displayName}
            />

            {/* Top Row: 2 Equal Compact Action Cards */}
            <div
              data-tour-id="tour-continue-import"
              className="grid grid-cols-2 items-stretch gap-2.5 sm:gap-3"
            >
              <button
                type="button"
                onClick={() => {
                  triggerFolderPopFeedback(soundOn, hapticsOn);
                  onContinueActiveLesson();
                }}
                data-testid="welcome-continue-btn"
                className="tactile-btn group flex min-h-[82px] min-w-0 cursor-pointer flex-col justify-between rounded-[18px] border p-3 text-left sm:min-h-[96px] sm:rounded-[20px] sm:p-3.5"
                style={{
                  backgroundColor: 'var(--app-accent)',
                  borderColor: 'var(--app-accent-depth)',
                  color: 'var(--app-on-accent)',
                }}
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px]"
                  style={{
                    backgroundColor: 'var(--app-accent-badge-bg)',
                    color: 'var(--app-on-accent)',
                  }}
                >
                  <Play size={16} className="fill-current" aria-hidden="true" />
                </span>
                <div className="mt-2.5 min-w-0">
                  <div className="truncate text-sm font-bold leading-tight">
                    {strings.continueLearning}
                  </div>
                  <div className="mt-0.5 truncate text-xs leading-snug opacity-85">
                    {activeCourse
                      ? pickText(activeCourse.title, locale)
                      : strings.continueLearningDesc}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerFolderPopFeedback(soundOn, hapticsOn);
                  onOpenImportSheet();
                }}
                data-testid="welcome-import-btn"
                className="interactive-card group flex min-h-[82px] min-w-0 cursor-pointer flex-col justify-between rounded-[18px] border p-3 text-left sm:min-h-[96px] sm:rounded-[20px] sm:p-3.5"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px] border"
                  style={{
                    backgroundColor: 'var(--app-surface-elevated)',
                    borderColor: 'var(--app-border)',
                    color: 'var(--app-accent)',
                  }}
                >
                  <Upload size={16} aria-hidden="true" />
                </span>
                <div className="mt-2.5 min-w-0">
                  <div className="truncate text-sm font-bold leading-tight">
                    {strings.importProgressShort}
                  </div>
                  <div
                    className="mt-0.5 truncate text-xs leading-snug"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {strings.importProgressCompactDesc}
                  </div>
                </div>
              </button>
            </div>

            {/* Bottom Inner Card: Segmented Recent / Stats Panel + Minimalist Footer Strip */}
            <div
              data-tour-id="tour-stats"
              className="rounded-[22px] border p-3.5 sm:p-4"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
            >
              {/* Segmented 2-Tab Switcher */}
              <div
                role="tablist"
                aria-label={strings.recentCoursesTitle}
                className="grid grid-cols-2 gap-1.5 rounded-2xl border p-1"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                }}
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={dockTab === 'recent'}
                  aria-controls="welcome-dock-panel-recent"
                  id="welcome-dock-tab-recent"
                  data-testid="welcome-tab-recent"
                  onClick={() => {
                    if (dockTab !== 'recent') {
                      triggerTapFeedback(soundOn, hapticsOn);
                      setDockTab('recent');
                    }
                  }}
                  className="flex min-h-[44px] min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-[12px] px-2.5 py-2 text-xs font-bold transition-colors duration-150"
                  style={
                    dockTab === 'recent'
                      ? {
                          backgroundColor: 'var(--app-surface-elevated)',
                          color: 'var(--app-text)',
                          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.14)',
                        }
                      : {
                          backgroundColor: 'transparent',
                          color: 'var(--app-text-muted)',
                        }
                  }
                >
                  <span className="truncate">{strings.dockTabRecent}</span>
                  <span
                    className="shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums"
                    style={{
                      backgroundColor:
                        dockTab === 'recent'
                          ? 'var(--app-accent-soft)'
                          : 'var(--app-surface)',
                      color:
                        dockTab === 'recent'
                          ? 'var(--app-accent)'
                          : 'var(--app-text-muted)',
                    }}
                  >
                    {recentCoursesWithProgress.length}
                  </span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={dockTab === 'stats'}
                  aria-controls="welcome-dock-panel-stats"
                  id="welcome-dock-tab-stats"
                  data-testid="welcome-tab-stats"
                  onClick={() => {
                    if (dockTab !== 'stats') {
                      triggerTapFeedback(soundOn, hapticsOn);
                      setDockTab('stats');
                    }
                  }}
                  className="flex min-h-[44px] min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-[12px] px-2.5 py-2 text-xs font-bold transition-colors duration-150"
                  style={
                    dockTab === 'stats'
                      ? {
                          backgroundColor: 'var(--app-surface-elevated)',
                          color: 'var(--app-text)',
                          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.14)',
                        }
                      : {
                          backgroundColor: 'transparent',
                          color: 'var(--app-text-muted)',
                        }
                  }
                >
                  <span className="truncate">{strings.dockTabStats}</span>
                  <span
                    className="shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums"
                    style={{
                      backgroundColor:
                        dockTab === 'stats'
                          ? 'var(--app-accent-soft)'
                          : 'var(--app-surface)',
                      color:
                        dockTab === 'stats'
                          ? 'var(--app-accent)'
                          : 'var(--app-text-muted)',
                    }}
                  >
                    {progress.xp} XP
                  </span>
                </button>
              </div>

              {/* Compact Tab Panel Body (tight vertical spacing, zero hollow void) */}
              <div className="mt-2.5">
                {dockTab === 'recent' ? (
                  <div
                    key="recent"
                    id="welcome-dock-panel-recent"
                    role="tabpanel"
                    aria-labelledby="welcome-dock-tab-recent"
                    className="animate-dock-tab flex flex-col gap-2"
                  >
                    {recentCoursesWithProgress.length === 0 && activeCourse ? (
                      <button
                        type="button"
                        onClick={() => {
                          triggerFolderPopFeedback(soundOn, hapticsOn);
                          onContinueActiveLesson();
                        }}
                        data-testid="welcome-start-first-btn"
                        className="interactive-card group flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-[16px] border px-3 py-2.5 text-left"
                        style={{
                          backgroundColor: 'var(--app-bg)',
                          borderColor: 'var(--app-border)',
                          color: 'var(--app-text)',
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px]"
                            style={{
                              backgroundColor: 'var(--app-accent-soft)',
                              color: 'var(--app-accent)',
                            }}
                          >
                            <LanguageIcon languageKey={activeCourse.languageKey} size={17} />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-bold leading-tight">
                              {pickText(activeCourse.title, locale)}
                            </div>
                            <div
                              className="mt-0.5 truncate text-[11px] sm:text-xs"
                              style={{ color: 'var(--app-text-muted)' }}
                            >
                              {strings.dockStartFirstLesson}
                            </div>
                          </div>
                        </div>
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                          style={{
                            backgroundColor: 'var(--app-accent-soft)',
                            color: 'var(--app-accent)',
                          }}
                        >
                          <ChevronRight size={16} className="icon-arrow-nudge" aria-hidden="true" />
                        </span>
                      </button>
                    ) : (
                      recentCoursesWithProgress.map(({ meta, summary }) => (
                        <button
                          key={meta.id}
                          type="button"
                          onClick={() => {
                            triggerFolderPopFeedback(soundOn, hapticsOn);
                            onOpenCoursePath(meta.id);
                          }}
                          className="interactive-card flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-2.5 rounded-[16px] border px-3 py-2 text-left"
                          style={{
                            backgroundColor: 'var(--app-bg)',
                            borderColor: 'var(--app-border)',
                            color: 'var(--app-text)',
                          }}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[11px]"
                              style={{
                                backgroundColor: 'var(--app-accent-soft)',
                                color: 'var(--app-accent)',
                              }}
                            >
                              <LanguageIcon languageKey={meta.languageKey} size={17} />
                            </span>
                            <div className="min-w-0">
                              <div className="truncate text-sm font-bold leading-tight">
                                {pickText(meta.title, locale)}
                              </div>
                              <div
                                className="mt-0.5 truncate text-[11px] tabular-nums"
                                style={{ color: 'var(--app-text-muted)' }}
                              >
                                {strings.unitLabel(summary.unlockedUnits)}/{summary.totalUnits}
                              </div>
                            </div>
                          </div>
                          <div className="shrink-0 text-right tabular-nums">
                            <div
                              className="text-xs font-bold"
                              style={{ color: 'var(--app-accent)' }}
                            >
                              {summary.percent}%
                            </div>
                            <div
                              className="text-[11px]"
                              style={{ color: 'var(--app-text-muted)' }}
                            >
                              {summary.completedLessons}/{summary.totalLessons}
                            </div>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                ) : (
                  <div
                    key="stats"
                    id="welcome-dock-panel-stats"
                    role="tabpanel"
                    aria-labelledby="welcome-dock-tab-stats"
                    className="animate-dock-tab grid grid-cols-2 gap-2"
                  >
                    <div
                      className="flex min-w-0 flex-col justify-between rounded-[14px] border px-3 py-2"
                      style={{
                        backgroundColor: 'var(--app-bg)',
                        borderColor: 'var(--app-border)',
                      }}
                    >
                      <div
                        className="flex items-center gap-1.5 text-[11px] font-medium"
                        style={{ color: 'var(--app-text-muted)' }}
                      >
                        <Zap size={12} className="shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
                        <span className="truncate">{strings.totalXp}</span>
                      </div>
                      <div className="mt-0.5 truncate text-sm font-bold tabular-nums">
                        {progress.xp} XP
                      </div>
                    </div>

                    <div
                      className="flex min-w-0 flex-col justify-between rounded-[14px] border px-3 py-2"
                      style={{
                        backgroundColor: 'var(--app-bg)',
                        borderColor: 'var(--app-border)',
                      }}
                    >
                      <div
                        className="flex items-center gap-1.5 text-[11px] font-medium"
                        style={{ color: 'var(--app-text-muted)' }}
                      >
                        <Flame size={12} className="shrink-0" style={{ color: 'var(--app-warning)' }} aria-hidden="true" />
                        <span className="truncate">{strings.streak}</span>
                      </div>
                      <div className="mt-0.5 truncate text-sm font-bold tabular-nums">
                        {progress.streak} {strings.days}
                      </div>
                    </div>

                    <div
                      data-testid="welcome-total-stars"
                      className="flex min-w-0 flex-col justify-between rounded-[14px] border px-3 py-2"
                      style={{
                        backgroundColor: 'var(--app-bg)',
                        borderColor: 'var(--app-border)',
                      }}
                    >
                      <div
                        className="flex items-center gap-1.5 text-[11px] font-medium"
                        style={{ color: 'var(--app-text-muted)' }}
                      >
                        <Star
                          size={12}
                          className="shrink-0 fill-current"
                          style={{ color: 'var(--app-warning)' }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{strings.totalStars}</span>
                      </div>
                      <div className="mt-0.5 truncate text-sm font-bold tabular-nums">
                        {totalStars}
                      </div>
                    </div>

                    <div
                      className="flex min-w-0 flex-col justify-between rounded-[14px] border px-3 py-2"
                      style={{
                        backgroundColor: 'var(--app-bg)',
                        borderColor: 'var(--app-border)',
                      }}
                    >
                      <div
                        className="flex items-center gap-1.5 text-[11px] font-medium"
                        style={{ color: 'var(--app-text-muted)' }}
                      >
                        <Coins size={12} className="shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
                        <span className="truncate">{strings.points}</span>
                      </div>
                      <div className="mt-0.5 truncate text-sm font-bold tabular-nums">
                        {progress.points}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Compact Centered Point Shop Footer Strip */}
              <div
                className="mt-2.5 flex flex-wrap items-center justify-center border-t pt-1 text-xs"
                style={{ borderColor: 'var(--app-border)' }}
              >
                <button
                  type="button"
                  onClick={() => {
                    triggerFolderPopFeedback(soundOn, hapticsOn);
                    onOpenPointShop();
                  }}
                  data-testid="welcome-point-shop-btn"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-2 font-semibold transition-opacity hover:opacity-80"
                  style={{ color: 'var(--app-accent)' }}
                >
                  <span className="tabular-nums">
                    {progress.points} {strings.points}
                  </span>
                  <span aria-hidden="true" style={{ color: 'var(--app-text-muted)' }}>
                    &bull;
                  </span>
                  <span>{strings.pointShopShort}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile/Tablet Easter-Egg Slots 3 & 4: Balanced side-by-side cleanly above Bottom Nav */}
        <div className="pointer-events-none col-span-2 flex flex-wrap items-center justify-between gap-2 px-0.5 pt-0.5 lg:hidden">
          <InlineEasterEggPill
            testId="welcome-easter-egg-3"
            text={mobileEasterEggs[2]}
          />
          <InlineEasterEggPill
            testId="welcome-easter-egg-4"
            text={mobileEasterEggs[3]}
          />
        </div>
      </main>

      {bittyToastVisible && bittyMessage && (
        <div
          className="pointer-events-none fixed inset-x-0 top-[72px] z-30 flex justify-center px-4"
          role="status"
          aria-live="polite"
        >
          <div
            key={wiggleTrigger}
            data-testid="welcome-bitty-toast"
            className="animate-fade-in max-w-[340px] rounded-2xl border px-4 py-2.5 text-center text-xs font-medium leading-snug shadow-sm"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor:
                bittyMood === 'easterEgg' ? 'var(--app-accent)' : 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            {bittyMessage}
          </div>
        </div>
      )}
    </div>
  );
});

WelcomeScreen.displayName = 'WelcomeScreen';
