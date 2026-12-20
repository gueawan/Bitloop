import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  FadeInDown,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Line, Path, Polygon, Rect } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { AppStrings, getStrings } from '../l10n/strings';
import { AppLocale, BittyPersonality, CheatSheet, Course, CourseMeta, Lesson, Unit, UserProgress } from '../models/types';
import { getCachedCourseById, loadCourseById } from '../services/courseRepository';
import { playNativeSfx, playNativeSfxAuto, triggerNativeHaptic } from '../services/audioService';
import { resolveCodeFontNumericSize } from '../theme/fonts';
import { pickNextBittyLine } from '../utils/bittyDialogue';
import {
  BONUS_CHEST_POINTS,
  getLessonBasePointReward,
  getLessonCompletedParts,
  getLessonNodeStatus,
  getLessonTotalParts,
  getNextLessonPartNumber,
  getUnitProgress,
  isUnitChestUnlocked,
  isUnitUnlocked,
} from '../utils/lessonEngine';
import { AnimatedPresence } from '../components/AnimatedPresence';
import { AppText } from '../components/AppText';
import { BittyMascot } from '../components/BittyMascot';
import { CheatSheetModal } from '../components/CheatSheetModal';
import { CrosshairGridBackdrop } from '../components/CrosshairGridBackdrop';
import { SlideUpSheet } from '../components/SlideUpSheet';
import { TactilePressable } from '../components/TactileButton';
import {
  BookIcon,
  CheckIcon,
  ChevronIcon,
  CloseIcon,
  CoinsIcon,
  CrownIcon,
  HeartIcon,
  LockIcon,
  PlayIcon,
  RefreshIcon,
  StarIcon,
  TrophyIcon,
  ZapIcon,
} from '../components/Icons';

interface LearnScreenProps {
  progress: UserProgress;
  catalog: CourseMeta[];
  onBack: () => void;
  onOpenResourceShop: (mode?: 'shop' | 'hearts_depleted') => void;
  onStartLesson: (course: Course, unit: Unit, lesson: Lesson, isRefillMode: boolean) => void;
  onClaimChest: (unitId: string) => void;
  isActive?: boolean;
}

const SECTION_SIZE = 4;
const S_CURVE_EVEN = [0, -48, -58, -14, 46, 0];
const S_CURVE_ODD = [0, 48, 58, 14, -46, 0];

const LayersSmallIcon: React.FC<{ size?: number; color: string }> = ({ size = 12, color }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Polygon
      points="12 2 2 7 12 12 22 7 12 2"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M2 12l10 5 10-5M2 17l10 5 10-5"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const ArrowLeftSmallIcon: React.FC<{ size?: number; color: string }> = ({ size = 19, color }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Line x1="19" y1="12" x2="5" y2="12" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
    <Path d="M12 19l-7-7 7-7" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const PathConnector: React.FC<{
  prevOffset: number;
  currOffset: number;
  active: boolean;
  dashed: boolean;
  accent: string;
  border: string;
}> = React.memo(({ prevOffset, currOffset, active, dashed, accent, border }) => {
  const prevX = 120 + prevOffset;
  const currX = 120 + currOffset;
  return (
    <Svg width={240} height={32} viewBox="0 0 240 32" style={styles.connectorSvg}>
      <Path
        d={`M ${prevX} 0 C ${prevX} 16, ${currX} 16, ${currX} 32`}
        fill="none"
        stroke={active ? accent : border}
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeDasharray={dashed ? '6 6' : undefined}
        opacity={active ? 0.88 : 0.78}
      />
    </Svg>
  );
});

const TreasureChestSvg: React.FC<{
  open: boolean;
  unlocked: boolean;
  warning: string;
  warningBg: string;
  accent: string;
  surfaceElevated: string;
  bg: string;
  surface: string;
  textMuted: string;
}> = React.memo(({ open, unlocked, warning, warningBg, accent, surfaceElevated, bg, surface, textMuted }) => {
  const strokeColor = unlocked || open ? warning : textMuted;
  const bodyFill = open ? surfaceElevated : unlocked ? warningBg : bg;
  return (
    <Svg width={30} height={30} viewBox="0 0 36 36" fill="none">
      {open ? (
        <Path
          d="M6 15L9 7.5C9.5 6.3 10.6 5.5 12 5.5H24C25.4 5.5 26.5 6.3 27 7.5L30 15"
          fill={bodyFill}
          stroke={strokeColor}
          strokeWidth={2.4}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <Path
          d="M5.5 16.5V12.5C5.5 9.8 7.7 7.5 10.5 7.5H25.5C28.3 7.5 30.5 9.8 30.5 12.5V16.5H5.5Z"
          fill={bodyFill}
          stroke={strokeColor}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      )}
      <Rect x="5.5" y="16.5" width="25" height="13.5" rx="3.5" fill={bodyFill} stroke={strokeColor} strokeWidth={2.4} />
      <Line x1="6.5" y1="20.5" x2="29.5" y2="20.5" stroke={strokeColor} strokeWidth={2} opacity={0.7} />
      {open ? (
        <Circle cx="18" cy="12" r="2.6" fill={accent} />
      ) : (
        <Rect
          x="15.2"
          y="14.5"
          width="5.6"
          height="6.2"
          rx="1.6"
          fill={unlocked ? warning : surface}
          stroke={strokeColor}
          strokeWidth={1.8}
        />
      )}
    </Svg>
  );
});

const FloatingStartCallout: React.FC<{
  label: string;
  strokeColor: string;
  animationsEnabled: boolean;
}> = React.memo(({ label, strokeColor, animationsEnabled }) => {
  const { theme } = useTheme();
  const bobY = useSharedValue(0);

  useEffect(() => {
    cancelAnimation(bobY);
    if (!animationsEnabled) {
      bobY.value = 0;
      return;
    }
    bobY.value = withRepeat(
      withSequence(
        withTiming(-4, { duration: 950, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 950, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      true
    );
    return () => {
      cancelAnimation(bobY);
    };
  }, [animationsEnabled, bobY]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bobY.value }],
  }));

  return (
    <Animated.View style={[styles.calloutWrap, animStyle]} pointerEvents="none">
      <View
        style={[
          styles.calloutPill,
          { backgroundColor: theme.surface, borderColor: strokeColor },
        ]}
      >
        <AppText weight="extraBold" style={[styles.calloutText, { color: strokeColor }]}>
          {label}
        </AppText>
      </View>
      <View
        style={[
          styles.calloutCaret,
          { backgroundColor: theme.surface, borderColor: strokeColor },
        ]}
      />
    </Animated.View>
  );
});

const UnitBittyFloating: React.FC<{
  side: 'left' | 'right';
  personality: BittyPersonality;
  locale: AppLocale;
  learnerName: string;
  celebrating: boolean;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
}> = React.memo(
  ({ side, personality, locale, learnerName, celebrating, hapticsEnabled, animationsEnabled }) => {
    const { theme } = useTheme();
    const [mood, setMood] = useState<'welcome' | 'happy' | 'easterEgg'>('welcome');
    const [tip, setTip] = useState<string | null>(null);
    const [tick, setTick] = useState(0);
    const tapsRef = useRef<number[]>([]);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
      if (!celebrating) return;
      setTick((n) => n + 1);
      setMood('happy');
      setTip(pickNextBittyLine(personality, 'bonusChest', locale, learnerName));
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setMood('welcome');
        setTip(null);
      }, 2800);
    }, [celebrating, personality, locale, learnerName]);

    useEffect(() => {
      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }, []);

    const tapScale = useSharedValue(1);

    const triggerBounce = () => {
      if (!animationsEnabled) return;
      tapScale.value = withSequence(
        withTiming(0.92, { duration: 70, easing: Easing.out(Easing.quad) }),
        withTiming(1.05, { duration: 110, easing: Easing.out(Easing.cubic) }),
        withTiming(1, { duration: 100, easing: Easing.out(Easing.quad) })
      );
    };

    const btnBounceStyle = useAnimatedStyle(() => ({
      transform: [{ scale: tapScale.value }],
    }));

    const handleTap = () => {
      const now = Date.now();
      const recent = tapsRef.current.filter((t) => now - t <= 1200);
      recent.push(now);
      tapsRef.current = recent;
      setTick((n) => n + 1);
      triggerBounce();

      if (recent.length >= 3) {
        tapsRef.current = [];
        void triggerNativeHaptic('levelUp', hapticsEnabled);
        playNativeSfxAuto('bittyBoop');
        setMood('easterEgg');
        setTip(pickNextBittyLine(personality, 'rapidTap', locale, learnerName));
      } else {
        void triggerNativeHaptic('tap', hapticsEnabled);
        playNativeSfxAuto('bittyBoop');
        setMood('happy');
        setTip(pickNextBittyLine(personality, 'welcomeTip', locale, learnerName));
      }

      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setMood('welcome');
        setTip(null);
      }, 3200);
    };

    return (
      <View
        pointerEvents="box-none"
        style={[
          styles.unitBittyHost,
          side === 'right' ? styles.unitBittyRight : styles.unitBittyLeft,
        ]}
      >
        <AnimatedPresence
          visible={Boolean(tip)}
          animationsEnabled={animationsEnabled}
          pointerEvents="none"
          style={[
            styles.unitBittyTipWrap,
            side === 'right' ? styles.unitBittyTipRight : styles.unitBittyTipLeft,
          ]}
        >
          <View
            style={[
              styles.unitBittyTip,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <AppText
              weight="semiBold"
              style={{ fontSize: 11, lineHeight: 15, color: theme.text }}
            >
              {tip}
            </AppText>
          </View>
        </AnimatedPresence>
        <Animated.View style={btnBounceStyle}>
          <Pressable
            onPress={handleTap}
            hitSlop={6}
            style={[
              styles.unitBittyBtn,
              {
                backgroundColor: theme.surface,
                borderColor: mood === 'easterEgg' ? theme.accent : theme.border,
              },
            ]}
          >
            <BittyMascot
              mood={mood}
              personality={personality}
              size={48}
              animationsEnabled={animationsEnabled}
              bounceTrigger={tick}
            />
          </Pressable>
        </Animated.View>
      </View>
    );
  }
);

interface SectionSummary {
  index: number;
  startUnitIndex: number;
  endUnitIndex: number;
  title: string;
  description: string;
  units: Unit[];
  completedLessons: number;
  totalLessons: number;
  earnedStars: number;
  maxStars: number;
  percent: number;
  isCompleted: boolean;
  hasActiveLesson: boolean;
}

/**
 * Smooth GPU-animated expand/collapse wrapper for the `PELAJARAN X DARI 5` level node card:
 * glides open (`opacity: 0->1`, `scale: 0.94->1`, `translateY: -8->0`, smooth height reveal)
 * and glides closed cleanly without jolting the path layout below.
 */
const AnimatedNodePopover: React.FC<{
  visible: boolean;
  animationsEnabled: boolean;
  children: React.ReactNode;
}> = React.memo(({ visible, animationsEnabled, children }) => {
  const [mounted, setMounted] = useState(visible);
  const progress = useSharedValue(visible ? 1 : 0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const finishClose = useCallback(() => {
    setMounted(false);
  }, []);

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    cancelAnimation(progress);

    if (visible) {
      setMounted(true);
      if (!animationsEnabled) {
        progress.value = 1;
        return;
      }
      progress.value = withTiming(1, {
        duration: 215,
        easing: Easing.out(Easing.cubic),
      });
    } else if (mounted) {
      if (!animationsEnabled) {
        progress.value = 0;
        setMounted(false);
        return;
      }
      progress.value = withTiming(
        0,
        { duration: 175, easing: Easing.in(Easing.cubic) },
        (finished) => {
          if (finished) runOnJS(finishClose)();
        }
      );
      timerRef.current = setTimeout(finishClose, 210);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible, mounted, animationsEnabled, progress, finishClose]);

  const outerStyle = useAnimatedStyle(() => ({
    maxHeight: progress.value * 310,
    opacity: progress.value,
    overflow: 'hidden' as const,
  }));

  const innerStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: (1 - progress.value) * -8 },
      { scale: 0.94 + progress.value * 0.06 },
    ],
  }));

  if (!mounted) return null;

  return (
    <Animated.View style={[{ width: '100%', alignItems: 'center' }, outerStyle]}>
      <Animated.View style={[{ width: '100%', alignItems: 'center' }, innerStyle]}>
        {children}
      </Animated.View>
    </Animated.View>
  );
});

const SectionPickerCard: React.FC<{
  sec: SectionSummary;
  isSelected: boolean;
  strings: AppStrings;
  onSelect: (index: number) => void;
}> = React.memo(({ sec, isSelected, strings, onSelect }) => {
  const { theme } = useTheme();
  return (
    <Pressable
      onPress={() => onSelect(sec.index)}
      style={({ pressed }) => [
        styles.pickerItem,
        {
          backgroundColor: isSelected ? theme.surfaceElevated : theme.bg,
          borderColor: isSelected ? theme.accent : theme.border,
          opacity: pressed ? 0.88 : 1,
        },
      ]}
    >
      <View style={styles.pickerItemTop}>
        <View style={styles.flexOne}>
          <View style={styles.sectionMetaRow}>
            <View
              style={[
                styles.sectionPill,
                { backgroundColor: isSelected ? theme.accent : theme.accentSoft },
              ]}
            >
              <AppText
                weight="extraBold"
                style={[
                  styles.sectionPillText,
                  { color: isSelected ? theme.onAccent : theme.accent },
                ]}
              >
                {strings.sectionLabel(sec.index + 1).toUpperCase()}
              </AppText>
            </View>
            <AppText
              weight="semiBold"
              tabular
              style={[styles.sectionUnitRange, { color: theme.textMuted }]}
            >
              {strings.sectionUnitRange(sec.startUnitIndex + 1, sec.endUnitIndex + 1)}
            </AppText>
            {sec.isCompleted && (
              <View style={[styles.statusBadge, { backgroundColor: theme.successBg }]}>
                <CheckIcon size={11} color={theme.success} />
                <AppText weight="bold" style={{ fontSize: 10, color: theme.success }}>
                  {strings.sectionCompletedBadge}
                </AppText>
              </View>
            )}
            {sec.hasActiveLesson && !sec.isCompleted && (
              <View style={[styles.statusBadge, { backgroundColor: theme.accentSoft }]}>
                <AppText weight="bold" style={{ fontSize: 10, color: theme.accent }}>
                  {strings.sectionActiveBadge}
                </AppText>
              </View>
            )}
          </View>
          <AppText weight="bold" style={{ fontSize: 14.5, color: theme.text, marginTop: 6 }}>
            {sec.title}
          </AppText>
          <AppText
            weight="regular"
            style={{ fontSize: 12, lineHeight: 17, color: theme.textMuted, marginTop: 2 }}
          >
            {sec.description}
          </AppText>
        </View>

        <View style={styles.starMetricRow}>
          <StarIcon size={13} color={theme.warning} filled />
          <AppText weight="bold" tabular style={{ fontSize: 12, color: theme.warning }}>
            {sec.earnedStars}/{sec.maxStars}
          </AppText>
        </View>
      </View>

      <View style={styles.pickerProgressRow}>
        <View style={[styles.pickerTrack, { backgroundColor: theme.surface }]}>
          <View
            style={[
              styles.sectionFill,
              { width: `${sec.percent}%`, backgroundColor: theme.accent },
            ]}
          />
        </View>
        <AppText weight="semiBold" tabular style={{ fontSize: 11, color: theme.textMuted }}>
          {sec.completedLessons}/{sec.totalLessons} ({sec.percent}%)
        </AppText>
      </View>
    </Pressable>
  );
});

export const LearnScreen: React.FC<LearnScreenProps> = React.memo(({
  progress,
  catalog,
  onBack,
  onOpenResourceShop,
  onStartLesson,
  onClaimChest,
  isActive = true,
}) => {
  const { theme } = useTheme();
  const locale = progress.settings.locale;
  const strings = useMemo(() => getStrings(locale), [locale]);
  const hapticsOn = progress.settings.hapticsEnabled;
  const soundOn = progress.settings.soundEnabled;
  const sfxVolume = progress.settings.sfxVolume ?? 70;
  const animOn = progress.settings.animationsEnabled;
  const idleAnimOn = animOn && isActive;
  const codeFontSizePx = resolveCodeFontNumericSize(progress.settings.codeFontSize);
  const sectionEnterSv = useSharedValue(1);
  const sectionContentAnimStyle = useAnimatedStyle(() => ({
    opacity: 0.25 + sectionEnterSv.value * 0.75,
    transform: [{ translateY: (1 - sectionEnterSv.value) * 10 }],
  }));

  const scrollRef = useRef<React.ComponentRef<typeof ScrollView> | null>(null);
  const activeMeta = useMemo(
    () => catalog.find((c) => c.id === progress.activeCourseId) ?? catalog[0],
    [catalog, progress.activeCourseId]
  );

  const [course, setCourse] = useState<Course | null>(() =>
    getCachedCourseById(progress.activeCourseId)
  );
  const [activeSection, setActiveSection] = useState(0);
  const [sectionPickerOpen, setSectionPickerOpen] = useState(false);
  const [openPopoverLessonId, setOpenPopoverLessonId] = useState<string | null>(null);
  const [justClaimedChestId, setJustClaimedChestId] = useState<string | null>(null);
  const [activeCheatSheet, setActiveCheatSheet] = useState<{
    sheet: CheatSheet;
    unitTitle: string;
  } | null>(null);

  useEffect(() => {
    setOpenPopoverLessonId(null);
    const cached = getCachedCourseById(progress.activeCourseId);
    if (cached) {
      setCourse(cached);
      const targetIdx = cached.units.findIndex((u, idx) => {
        const unlocked = isUnitUnlocked(cached, idx, progress.completedLessonIds);
        const prog = getUnitProgress(u, progress.completedLessonIds);
        return unlocked && prog.completed < prog.total;
      });
      setActiveSection(Math.floor(Math.max(0, targetIdx) / SECTION_SIZE));
      return;
    }

    let active = true;
    void loadCourseById(progress.activeCourseId).then((loaded) => {
      if (!active || !loaded) return;
      setCourse(loaded);
      const targetIdx = loaded.units.findIndex((u, idx) => {
        const unlocked = isUnitUnlocked(loaded, idx, progress.completedLessonIds);
        const prog = getUnitProgress(u, progress.completedLessonIds);
        return unlocked && prog.completed < prog.total;
      });
      setActiveSection(Math.floor(Math.max(0, targetIdx) / SECTION_SIZE));
    });
    return () => {
      active = false;
    };
  }, [progress.activeCourseId]);

  // Compute exact 4-section metrics matching `../src/screens/LearningPathScreen.tsx`
  const sections = useMemo<SectionSummary[]>(() => {
    if (!course) return [];
    const completedSet = new Set(progress.completedLessonIds);
    const count = Math.ceil(course.units.length / SECTION_SIZE);
    const list: SectionSummary[] = [];

    for (let i = 0; i < count; i += 1) {
      const startUnitIndex = i * SECTION_SIZE;
      const units = course.units.slice(startUnitIndex, startUnitIndex + SECTION_SIZE);
      const endUnitIndex = startUnitIndex + units.length - 1;
      let totalLessons = 0;
      let completedLessons = 0;
      let earnedStars = 0;
      let hasActiveLesson = false;

      for (const u of units) {
        for (const l of u.lessons) {
          totalLessons += 1;
          if (completedSet.has(l.id)) {
            completedLessons += 1;
            earnedStars += Math.max(1, Math.min(3, progress.lessonStars[l.id] ?? 1));
          } else if (
            !hasActiveLesson &&
            getLessonNodeStatus(course, l.id, progress.completedLessonIds) === 'active'
          ) {
            hasActiveLesson = true;
          }
        }
      }

      const maxStars = totalLessons * 3;
      const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
      list.push({
        index: i,
        startUnitIndex,
        endUnitIndex,
        title: strings.sectionTitles[i] ?? `${strings.sectionLabel(i + 1)}`,
        description: strings.sectionDescriptions[i] ?? '',
        units,
        completedLessons,
        totalLessons,
        earnedStars,
        maxStars,
        percent,
        isCompleted: totalLessons > 0 && completedLessons >= totalLessons,
        hasActiveLesson,
      });
    }
    return list;
  }, [course, progress.completedLessonIds, progress.lessonStars, strings]);

  const safeSectionIndex =
    sections.length > 0 ? Math.min(activeSection, sections.length - 1) : 0;
  const currentSection = sections[safeSectionIndex] ?? null;
  const nextSection = sections[safeSectionIndex + 1] ?? null;
  const outOfHearts = progress.hearts <= 0;

  const handleSelectSection = useCallback(
    (index: number) => {
      void triggerNativeHaptic('selection', hapticsOn);
      playNativeSfx('tap', soundOn, sfxVolume);
      setSectionPickerOpen(false);
      setOpenPopoverLessonId(null);
      if (index !== activeSection) {
        setActiveSection(index);
        if (animOn) {
          cancelAnimation(sectionEnterSv);
          sectionEnterSv.value = 0;
          sectionEnterSv.value = withTiming(1, {
            duration: 210,
            easing: Easing.out(Easing.cubic),
          });
        }
      }
      scrollRef.current?.scrollTo({ y: 0, animated: true });
    },
    [hapticsOn, soundOn, sfxVolume, activeSection, animOn, sectionEnterSv]
  );

  const handleStartRefill = () => {
    if (!course || course.units.length === 0) return;
    const firstUnit = course.units[0];
    const firstLesson = firstUnit.lessons[0];
    if (!firstLesson) return;
    void triggerNativeHaptic('tap', hapticsOn);
    onStartLesson(course, firstUnit, firstLesson, true);
  };

  const headerTitle = course ? course.title[locale] : activeMeta?.title[locale] ?? 'Bitloop';
  const headerSub = course ? course.subtitle[locale] : activeMeta?.subtitle[locale] ?? '';

  return (
    <View style={styles.root}>
      {/* Exact 1:1 Web LearningPathScreen Top Bar: [← Back] + Active Course + Points + Hearts */}
      <View
        style={[
          styles.topBar,
          { backgroundColor: theme.bg, borderBottomColor: theme.border },
        ]}
      >
        <View style={styles.topBarLeft}>
          <TactilePressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsOn);
              onBack();
            }}
            accessibilityLabel={strings.back}
            style={[
              styles.backBtn,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <ArrowLeftSmallIcon size={19} color={theme.text} />
          </TactilePressable>

          <View style={styles.flexOne}>
            <AppText
              weight="bold"
              numberOfLines={1}
              style={[styles.courseTitle, { color: theme.text }]}
            >
              {headerTitle}
            </AppText>
            <AppText
              weight="medium"
              numberOfLines={1}
              style={[styles.courseSub, { color: theme.textMuted }]}
            >
              {headerSub}
            </AppText>
          </View>
        </View>

        <View style={styles.topBarRight}>
          <TactilePressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsOn);
              onOpenResourceShop('shop');
            }}
            style={[
              styles.statPill,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <CoinsIcon size={15} color={theme.accent} />
            <AppText weight="bold" tabular style={[styles.statPillText, { color: theme.text }]}>
              {progress.points}
            </AppText>
          </TactilePressable>

          <TactilePressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsOn);
              onOpenResourceShop(outOfHearts ? 'hearts_depleted' : 'shop');
            }}
            style={[
              styles.statPill,
              {
                backgroundColor: outOfHearts ? theme.errorBg : theme.surface,
                borderColor: outOfHearts ? theme.errorBorder : theme.border,
              },
            ]}
          >
            <HeartIcon size={15} color={theme.error} filled />
            <AppText
              weight="bold"
              tabular
              style={[
                styles.statPillText,
                { color: outOfHearts ? theme.error : theme.text },
              ]}
            >
              {progress.hearts}/{progress.maxHearts}
            </AppText>
          </TactilePressable>
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollBody}
        showsVerticalScrollIndicator={false}
      >
        {/* Out of Hearts Banner */}
        {outOfHearts && course && (
          <View
            style={[
              styles.refillBanner,
              { backgroundColor: theme.errorBg, borderColor: theme.errorBorder },
            ]}
          >
            <View style={styles.flexOne}>
              <AppText weight="extraBold" style={[styles.refillTitle, { color: theme.error }]}>
                {strings.outOfHeartsTitle}
              </AppText>
              <AppText weight="regular" style={[styles.refillSub, { color: theme.text }]}>
                {strings.outOfHeartsBody}
              </AppText>
              <View style={styles.refillActionsRow}>
                <TactilePressable
                  onPress={() => {
                    void triggerNativeHaptic('tap', hapticsOn);
                    onOpenResourceShop('hearts_depleted');
                  }}
                  style={[
                    styles.refillPrimaryBtn,
                    { backgroundColor: theme.accent, borderColor: theme.accentDepth },
                  ]}
                >
                  <CoinsIcon size={14} color={theme.onAccent} />
                  <AppText weight="bold" style={{ fontSize: 12.5, color: theme.onAccent }}>
                    {strings.pointShopTitle}
                  </AppText>
                </TactilePressable>

                <TactilePressable
                  onPress={handleStartRefill}
                  style={[
                    styles.refillSecondaryBtn,
                    { backgroundColor: theme.bg, borderColor: theme.border },
                  ]}
                >
                  <RefreshIcon size={14} color={theme.text} />
                  <AppText weight="semiBold" style={{ fontSize: 12.5, color: theme.text }}>
                    {strings.practiceToRefill}
                  </AppText>
                </TactilePressable>
              </View>
            </View>
          </View>
        )}

        {/* Exact 1:1 Material 3 Section Card (`BAGIAN 1 · Unit 1–4`, `Dasar`, `Ganti Bagian ⌄`, progress bar, `0/20`, `★ 0/60`) */}
        {currentSection && (
          <View
            style={[
              styles.sectionCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <View style={styles.sectionCardTop}>
              <View style={styles.flexOne}>
                <View style={styles.sectionMetaRow}>
                  <View style={[styles.sectionPill, { backgroundColor: theme.accentSoft }]}>
                    <LayersSmallIcon size={11} color={theme.accent} />
                    <AppText
                      weight="extraBold"
                      style={[styles.sectionPillText, { color: theme.accent }]}
                    >
                      {strings.sectionLabel(currentSection.index + 1).toUpperCase()}
                    </AppText>
                  </View>
                  <AppText
                    weight="semiBold"
                    tabular
                    style={[styles.sectionUnitRange, { color: theme.textMuted }]}
                  >
                    · {strings.sectionUnitRange(currentSection.startUnitIndex + 1, currentSection.endUnitIndex + 1)}
                  </AppText>
                </View>

                <AppText
                  weight="extraBold"
                  numberOfLines={1}
                  style={[styles.sectionTitle, { color: theme.text }]}
                >
                  {currentSection.title}
                </AppText>
              </View>

              <TactilePressable
                onPress={() => {
                  void triggerNativeHaptic('selection', hapticsOn);
                  setOpenPopoverLessonId(null);
                  setSectionPickerOpen(true);
                }}
                style={[
                  styles.switchSectionBtn,
                  { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
                ]}
              >
                <AppText weight="bold" style={[styles.switchSectionText, { color: theme.text }]}>
                  {strings.sectionSwitchBtn}
                </AppText>
                <ChevronIcon direction="down" size={15} color={theme.text} />
              </TactilePressable>
            </View>

            <View style={styles.sectionProgressRow}>
              <View style={[styles.sectionTrack, { backgroundColor: theme.bg }]}>
                <View
                  style={[
                    styles.sectionFill,
                    { width: `${currentSection.percent}%`, backgroundColor: theme.accent },
                  ]}
                />
              </View>
              <AppText weight="bold" tabular style={[styles.sectionMetric, { color: theme.textMuted }]}>
                {currentSection.completedLessons}/{currentSection.totalLessons}
              </AppText>
              <View style={styles.starMetricRow}>
                <StarIcon size={13} color={theme.warning} filled />
                <AppText weight="bold" tabular style={[styles.sectionMetric, { color: theme.warning }]}>
                  {currentSection.earnedStars}/{currentSection.maxStars}
                </AppText>
              </View>
            </View>
          </View>
        )}

        {/* Active Section Units (4 units mounted for locked 60fps scroll over fixed root AppBackground) */}
        <Animated.View style={sectionContentAnimStyle}>
        {course &&
          currentSection &&
          currentSection.units.map((unit, localIdx) => {
            const globalIndex = currentSection.startUnitIndex + localIdx;
            const unitProg = getUnitProgress(unit, progress.completedLessonIds);
            const unitPct = unitProg.total > 0 ? Math.round((unitProg.completed / unitProg.total) * 100) : 0;
            const curve = globalIndex % 2 === 0 ? S_CURVE_EVEN : S_CURVE_ODD;
            const chestUnlocked = isUnitChestUnlocked(unit, progress.completedLessonIds);
            const chestClaimed = (progress.claimedChestUnitIds ?? []).includes(unit.id);

            const pathItems: Array<
              | { kind: 'lesson'; lesson: Lesson; lessonIdx: number; offset: number }
              | { kind: 'chest'; offset: number }
            > = [];
            unit.lessons.forEach((l, idx) => {
              if (idx === 2) {
                pathItems.push({ kind: 'chest', offset: curve[2] ?? 0 });
              }
              const curveIdx = idx >= 2 ? idx + 1 : idx;
              pathItems.push({
                kind: 'lesson',
                lesson: l,
                lessonIdx: idx,
                offset: curve[curveIdx] ?? 0,
              });
            });

            return (
              <View key={unit.id} style={styles.unitSection}>
                {/* Solid Accent Unit Banner */}
                <View
                  style={[
                    styles.unitBanner,
                    { backgroundColor: theme.accent, borderColor: theme.accentDepth },
                  ]}
                >
                  <View style={styles.unitBannerTop}>
                    <View style={styles.flexOne}>
                      <View style={styles.unitEyebrowRow}>
                        <AppText
                          weight="extraBold"
                          style={[styles.unitBannerEyebrow, { color: theme.onAccent }]}
                        >
                          {strings.unitLabel(globalIndex + 1).toUpperCase()}
                        </AppText>
                        <View style={styles.unitCountPill}>
                          <AppText
                            weight="bold"
                            tabular
                            style={[styles.unitCountText, { color: theme.onAccent }]}
                          >
                            {unitProg.completed}/{unitProg.total}
                          </AppText>
                        </View>
                      </View>

                      <AppText
                        weight="extraBold"
                        style={[styles.unitBannerTitle, { color: theme.onAccent }]}
                      >
                        {unit.title[locale]}
                      </AppText>

                      <AppText
                        weight="medium"
                        style={[styles.unitBannerDesc, { color: theme.onAccent }]}
                      >
                        {unit.description[locale]}
                      </AppText>
                    </View>

                    <View style={[styles.bannerDivider, { backgroundColor: theme.onAccent }]} />

                    <TactilePressable
                      onPress={() => {
                        void triggerNativeHaptic('tap', hapticsOn);
                        playNativeSfx('tap', soundOn, sfxVolume);
                        setActiveCheatSheet({
                          sheet: unit.cheatSheet,
                          unitTitle: `${strings.unitLabel(globalIndex + 1)} · ${unit.title[locale]}`,
                        });
                      }}
                      accessibilityLabel={strings.openCheatSheet}
                      style={styles.bannerBookBtn}
                    >
                      <BookIcon size={20} color={theme.onAccent} />
                    </TactilePressable>
                  </View>

                  <View style={styles.bannerProgressTrack}>
                    <View
                      style={[
                        styles.bannerProgressFill,
                        { width: `${unitPct}%`, backgroundColor: theme.onAccent },
                      ]}
                    />
                  </View>
                </View>

                {/* S-Curve Circular Nodes Path over crisp + CrosshairGridBackdrop & floating Bitty */}
                <View style={styles.pathStage}>
                  <View style={styles.pathGridClip} pointerEvents="none">
                    <CrosshairGridBackdrop opacityMultiplier={0.95} />
                  </View>

                  <UnitBittyFloating
                    side={globalIndex % 2 === 0 ? 'right' : 'left'}
                    personality={progress.settings.bittyPersonality ?? 'normal'}
                    locale={locale}
                    learnerName={progress.profile.displayName || strings.motivationalFallbackName}
                    celebrating={justClaimedChestId === unit.id}
                    hapticsEnabled={hapticsOn}
                    animationsEnabled={idleAnimOn}
                  />

                  <View style={styles.pathColumn}>
                  {pathItems.map((item, itemIdx) => {
                    const prevOffset = itemIdx > 0 ? pathItems[itemIdx - 1].offset : null;

                    if (item.kind === 'chest') {
                      const isReady = chestUnlocked && !chestClaimed;
                      return (
                        <View key={`chest-${unit.id}`} style={styles.nodeWrapper}>
                          {prevOffset !== null && (
                            <PathConnector
                              prevOffset={prevOffset}
                              currOffset={item.offset}
                              active={chestUnlocked}
                              dashed={!chestUnlocked}
                              accent={theme.accent}
                              border={theme.border}
                            />
                          )}
                          <View style={{ alignItems: 'center', transform: [{ translateX: item.offset }] }}>
                            {justClaimedChestId === unit.id && (
                              <Animated.View
                                entering={animOn ? FadeInDown.duration(200) : undefined}
                                style={[
                                  styles.chestToast,
                                  { backgroundColor: theme.warningBg, borderColor: theme.warning },
                                ]}
                              >
                                <AppText weight="extraBold" tabular style={{ color: theme.warning, fontSize: 11 }}>
                                  +{BONUS_CHEST_POINTS} {strings.points}
                                </AppText>
                              </Animated.View>
                            )}
                            <TactilePressable
                              disabled={!isReady}
                              onPress={() => {
                                void triggerNativeHaptic('levelUp', hapticsOn);
                                playNativeSfx('reward', soundOn, sfxVolume);
                                onClaimChest(unit.id);
                                setJustClaimedChestId(unit.id);
                                setTimeout(() => setJustClaimedChestId(null), 1600);
                              }}
                              style={[
                                styles.chestNode,
                                {
                                  backgroundColor: chestClaimed
                                    ? theme.surfaceElevated
                                    : isReady
                                    ? theme.warningBg
                                    : theme.surface,
                                  borderColor: isReady ? theme.warning : theme.border,
                                  borderBottomColor: isReady ? theme.warningBorder : theme.border,
                                  opacity: !chestUnlocked ? 0.65 : 1,
                                },
                              ]}
                            >
                              <TreasureChestSvg
                                open={chestClaimed}
                                unlocked={chestUnlocked}
                                warning={theme.warning}
                                warningBg={theme.warningBg}
                                accent={theme.accent}
                                surfaceElevated={theme.surfaceElevated}
                                bg={theme.bg}
                                surface={theme.surface}
                                textMuted={theme.textMuted}
                              />
                            </TactilePressable>
                          </View>
                        </View>
                      );
                    }

                    const { lesson, lessonIdx, offset } = item;
                    const status = getLessonNodeStatus(course, lesson.id, progress.completedLessonIds);
                    const isLocked = status === 'locked';
                    const isCompleted = status === 'completed';
                    const isActive = status === 'active';
                    const isFinalBoss = Boolean(lesson.isFinalBoss);
                    const isMilestone = Boolean(lesson.isCheckpoint || isFinalBoss);
                    const totalParts = getLessonTotalParts(lesson);
                    const doneParts = getLessonCompletedParts(
                      lesson,
                      progress.completedLessonIds,
                      progress.lessonPartsCompleted
                    );
                    const nextPart = getNextLessonPartNumber(
                      lesson,
                      progress.completedLessonIds,
                      progress.lessonPartsCompleted
                    );
                    const earnedStars = progress.lessonStars[lesson.id] ?? 0;
                    const displayedStars = isCompleted ? Math.max(1, Math.min(3, earnedStars)) : 0;
                    const isPopoverOpen = openPopoverLessonId === lesson.id;

                    const diameter = isMilestone ? 76 : 68;
                    const ringSize = isMilestone ? 96 : 88;
                    const ringRadius = isMilestone ? 44 : 40;
                    const ringCirc = 2 * Math.PI * ringRadius;
                    const partRatio = totalParts > 0 ? Math.min(1, doneParts / totalParts) : 0;

                    const ringColor = isFinalBoss ? theme.warning : theme.accent;
                    const circleBg = isLocked
                      ? theme.surface
                      : isFinalBoss
                      ? isActive
                        ? theme.warning
                        : theme.warningBg
                      : isActive
                      ? theme.accent
                      : theme.surfaceElevated;
                    const circleBorder = isLocked ? theme.border : ringColor;
                    const circleLip = isLocked
                      ? theme.border
                      : isFinalBoss
                      ? theme.warningBorder
                      : theme.accentDepth;
                    const circleFg = isLocked
                      ? theme.textMuted
                      : isActive
                      ? theme.onAccent
                      : ringColor;

                    const basePoints = getLessonBasePointReward(lesson);
                    const displayXp = isCompleted
                      ? Math.max(10, Math.round(lesson.xpReward / 2))
                      : lesson.xpReward;
                    const displayPoints = isCompleted
                      ? Math.max(10, Math.round(basePoints / 2))
                      : basePoints;

                    return (
                      <View key={lesson.id} style={styles.nodeWrapper}>
                        {prevOffset !== null && (
                          <PathConnector
                            prevOffset={prevOffset}
                            currOffset={offset}
                            active={isCompleted || isActive}
                            dashed={isLocked}
                            accent={theme.accent}
                            border={theme.border}
                          />
                        )}

                        <View style={{ alignItems: 'center', transform: [{ translateX: offset }] }}>
                          {isActive && !isPopoverOpen && (
                            <FloatingStartCallout
                              label={
                                doneParts > 0
                                  ? `${strings.startNodeCallout} ${doneParts}/${totalParts}`
                                  : strings.startNodeCallout
                              }
                              strokeColor={ringColor}
                              animationsEnabled={idleAnimOn}
                            />
                          )}

                          <View
                            style={{
                              width: ringSize,
                              height: ringSize,
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            {(isActive || isCompleted) && (
                              <Svg
                                width={ringSize}
                                height={ringSize}
                                viewBox={`0 0 ${ringSize} ${ringSize}`}
                                style={StyleSheet.absoluteFill}
                              >
                                <Circle
                                  cx={ringSize / 2}
                                  cy={ringSize / 2}
                                  r={ringRadius}
                                  fill="none"
                                  stroke={theme.border}
                                  strokeWidth={5}
                                  strokeOpacity={isActive ? 0.58 : 0.34}
                                />
                                <Circle
                                  cx={ringSize / 2}
                                  cy={ringSize / 2}
                                  r={ringRadius}
                                  fill="none"
                                  stroke={ringColor}
                                  strokeWidth={5.5}
                                  strokeLinecap="round"
                                  strokeDasharray={ringCirc}
                                  strokeDashoffset={ringCirc * (1 - partRatio)}
                                  strokeOpacity={isCompleted ? 0.65 : 1}
                                  rotation={-90}
                                  origin={`${ringSize / 2}, ${ringSize / 2}`}
                                />
                              </Svg>
                            )}

                            <TactilePressable
                              disabled={isLocked}
                              pressTranslateY={4}
                              pressScale={0.96}
                              onPress={() => {
                                void triggerNativeHaptic('selection', hapticsOn);
                                playNativeSfx('tap', soundOn, sfxVolume);
                                setOpenPopoverLessonId((prev) =>
                                  prev === lesson.id ? null : lesson.id
                                );
                              }}
                              style={[
                                styles.nodeCircle3d,
                                {
                                  width: diameter,
                                  height: diameter,
                                  borderRadius: diameter / 2,
                                  backgroundColor: circleBg,
                                  borderColor: circleBorder,
                                  borderBottomColor: circleLip,
                                  opacity: isLocked ? 0.62 : 1,
                                },
                              ]}
                            >
                              {isCompleted ? (
                                <CheckIcon size={28} color={circleFg} strokeWidth={3} />
                              ) : isActive ? (
                                isFinalBoss ? (
                                  <CrownIcon size={28} color={circleFg} />
                                ) : lesson.isCheckpoint ? (
                                  <TrophyIcon size={26} color={circleFg} />
                                ) : (
                                  <PlayIcon size={26} color={circleFg} filled />
                                )
                              ) : isFinalBoss ? (
                                <CrownIcon size={23} color={circleFg} />
                              ) : lesson.isCheckpoint ? (
                                <TrophyIcon size={22} color={circleFg} />
                              ) : (
                                <LockIcon size={20} color={circleFg} />
                              )}
                            </TactilePressable>
                          </View>

                          {isCompleted && (
                            <View
                              style={[
                                styles.starsBadgePill,
                                { backgroundColor: theme.surface, borderColor: theme.border },
                              ]}
                            >
                              {[1, 2, 3].map((s) => (
                                <StarIcon
                                  key={s}
                                  size={12}
                                  color={s <= displayedStars ? theme.warning : theme.border}
                                  filled={s <= displayedStars}
                                />
                              ))}
                            </View>
                          )}

                          {isActive && !isMilestone && (
                            <View
                              style={[
                                styles.partCounterPill,
                                { backgroundColor: theme.surface, borderColor: theme.border },
                              ]}
                            >
                              <AppText weight="bold" tabular style={[styles.partCounterText, { color: theme.textMuted }]}>
                                {strings.partProgressBadge(doneParts, totalParts)}
                              </AppText>
                            </View>
                          )}

                          {isMilestone && !isCompleted && (
                            <View
                              style={[
                                styles.partCounterPill,
                                {
                                  backgroundColor: theme.surface,
                                  borderColor: isFinalBoss && !isLocked ? theme.warning : theme.border,
                                },
                              ]}
                            >
                              <AppText
                                weight="bold"
                                style={[
                                  styles.partCounterText,
                                  { color: isFinalBoss && !isLocked ? theme.warning : theme.textMuted },
                                ]}
                              >
                                {(isFinalBoss ? strings.finalBossLabel : strings.unitCheckpointLabel).toUpperCase()}
                              </AppText>
                            </View>
                          )}
                        </View>

                        {/* Smooth GPU Expand/Collapse Node Popover Bubble (zero layout jolt) */}
                        <AnimatedNodePopover
                          visible={isPopoverOpen && !isLocked}
                          animationsEnabled={animOn}
                        >
                          <View
                            style={[
                              styles.popoverCard,
                              { backgroundColor: theme.surface, borderColor: ringColor },
                            ]}
                          >
                            <View style={styles.popoverHeader}>
                              <AppText weight="extraBold" style={[styles.popoverEyebrow, { color: ringColor }]}>
                                {(isFinalBoss
                                  ? strings.finalBossLabel
                                  : lesson.isCheckpoint
                                  ? strings.unitCheckpointLabel
                                  : strings.lessonOfTotal(lessonIdx + 1, unit.lessons.length)
                                ).toUpperCase()}
                              </AppText>
                              <View style={styles.popoverRewards}>
                                <View style={[styles.rewardPill, { backgroundColor: theme.accentSoft }]}>
                                  <ZapIcon size={11} color={theme.accent} />
                                  <AppText weight="bold" tabular style={{ color: theme.accent, fontSize: 11 }}>
                                    +{displayXp}
                                  </AppText>
                                </View>
                                <View style={[styles.rewardPill, { backgroundColor: theme.surfaceElevated }]}>
                                  <CoinsIcon size={11} color={theme.warning} />
                                  <AppText weight="bold" tabular style={{ color: theme.text, fontSize: 11 }}>
                                    +{displayPoints}
                                  </AppText>
                                </View>
                              </View>
                            </View>

                            <AppText weight="extraBold" style={[styles.popoverTitle, { color: theme.text }]}>
                              {lesson.title[locale]}
                            </AppText>
                            <AppText weight="regular" style={[styles.popoverSub, { color: theme.textMuted }]}>
                              {lesson.subtitle[locale]}
                            </AppText>

                            <View style={[styles.partSegBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                              <AppText weight="bold" tabular style={[styles.partSegLabel, { color: theme.text }]}>
                                {isCompleted
                                  ? strings.partProgressBadge(totalParts, totalParts)
                                  : strings.partOfTotal(nextPart, totalParts)}
                              </AppText>
                              <View style={styles.partSegBarRow}>
                                {Array.from({ length: totalParts }, (_, idx) => {
                                  const isDoneSeg = idx < doneParts;
                                  const isCurSeg = !isCompleted && idx === nextPart - 1;
                                  return (
                                    <View
                                      key={idx}
                                      style={[
                                        styles.partSegBar,
                                        {
                                          backgroundColor: isDoneSeg
                                            ? ringColor
                                            : isCurSeg
                                            ? theme.accentSoft
                                            : theme.border,
                                          borderColor: isCurSeg ? ringColor : 'transparent',
                                          borderWidth: isCurSeg ? 1 : 0,
                                        },
                                      ]}
                                    />
                                  );
                                })}
                              </View>
                            </View>

                            <TactilePressable
                              onPress={() => {
                                void triggerNativeHaptic('tap', hapticsOn);
                                playNativeSfx('tap', soundOn, sfxVolume);
                                setOpenPopoverLessonId(null);
                                if (progress.hearts <= 0) {
                                  onOpenResourceShop('hearts_depleted');
                                } else {
                                  onStartLesson(course, unit, lesson, false);
                                }
                              }}
                              style={[
                                styles.popoverStartBtn,
                                {
                                  backgroundColor: ringColor,
                                  borderColor: isFinalBoss ? theme.warningBorder : theme.accentDepth,
                                },
                              ]}
                            >
                              <PlayIcon size={15} color={theme.onAccent} filled />
                              <AppText weight="extraBold" style={[styles.popoverStartText, { color: theme.onAccent }]}>
                                {isCompleted
                                  ? strings.replayLessonWithXp(displayXp)
                                  : strings.startPartWithXp(nextPart, displayXp)}
                              </AppText>
                            </TactilePressable>
                          </View>
                        </AnimatedNodePopover>
                      </View>
                    );
                  })}
                  </View>
                </View>
              </View>
            );
          })}
        </Animated.View>

        {/* Continue to Next Section Card (Sections 1-3) */}
        {nextSection && (
          <View
            style={[
              styles.nextSectionCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <View>
              <AppText weight="extraBold" style={{ fontSize: 11, letterSpacing: 0.7, color: theme.accent }}>
                {strings.sectionLabel(nextSection.index + 1).toUpperCase()} ·{' '}
                {strings.sectionUnitRange(nextSection.startUnitIndex + 1, nextSection.endUnitIndex + 1)}
              </AppText>
              <AppText weight="bold" style={{ fontSize: 14.5, color: theme.text, marginTop: 3 }}>
                {nextSection.title}
              </AppText>
            </View>
            <TactilePressable
              onPress={() => handleSelectSection(nextSection.index)}
              style={[
                styles.nextSectionBtn,
                { backgroundColor: theme.accent, borderColor: theme.accentDepth },
              ]}
            >
              <AppText weight="bold" numberOfLines={1} style={{ fontSize: 13, color: theme.onAccent }}>
                {strings.sectionContinueNextBtn(nextSection.index + 1, nextSection.title)}
              </AppText>
              <ChevronIcon direction="right" size={16} color={theme.onAccent} />
            </TactilePressable>
          </View>
        )}
      </ScrollView>

      {/* SlideUpSheet Section Picker (1:1 Port of Web Section Picker Modal) */}
      <SlideUpSheet
        visible={sectionPickerOpen}
        onClose={() => setSectionPickerOpen(false)}
        animationsEnabled={animOn}
        maxHeightRatio={0.84}
      >
        <View style={[styles.pickerHeader, { borderBottomColor: theme.border }]}>
          <View style={styles.flexOne}>
            <AppText weight="extraBold" numberOfLines={1} style={{ fontSize: 17, color: theme.text }}>
              {strings.sectionPickerTitle}
            </AppText>
            <AppText weight="regular" style={{ fontSize: 12, color: theme.textMuted, marginTop: 2 }}>
              {strings.sectionPickerSubtitle}
            </AppText>
          </View>
          <Pressable
            onPress={() => setSectionPickerOpen(false)}
            accessibilityLabel={strings.close}
            style={[
              styles.pickerCloseBtn,
              { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
            ]}
          >
            <CloseIcon size={18} color={theme.text} />
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.pickerScrollBody}
        >
          {sections.map((sec) => (
            <SectionPickerCard
              key={sec.index}
              sec={sec}
              isSelected={sec.index === safeSectionIndex}
              strings={strings}
              onSelect={handleSelectSection}
            />
          ))}
        </ScrollView>
      </SlideUpSheet>

      <CheatSheetModal
        visible={Boolean(activeCheatSheet)}
        cheatSheet={activeCheatSheet?.sheet ?? null}
        unitTitle={activeCheatSheet?.unitTitle}
        locale={locale}
        codeFontSizePx={codeFontSizePx}
        animationsEnabled={animOn}
        onClose={() => setActiveCheatSheet(null)}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  root: { flex: 1 },
  flexOne: { flex: 1 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  topBarLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseTitle: { fontSize: 16.5, lineHeight: 20 },
  courseSub: { fontSize: 11.5, marginTop: 1 },
  topBarRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  statPill: {
    minHeight: 40,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statPillText: { fontSize: 13 },
  scrollBody: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 136,
    gap: 18,
  },
  refillBanner: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 15,
  },
  refillTitle: { fontSize: 14.5 },
  refillSub: { fontSize: 12.5, marginTop: 4, lineHeight: 18 },
  refillActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  refillPrimaryBtn: {
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderBottomWidth: 3,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  refillSecondaryBtn: {
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  sectionCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  sectionMetaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
  },
  sectionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderRadius: 7,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  sectionPillText: { fontSize: 10.5, letterSpacing: 0.5 },
  sectionUnitRange: { fontSize: 11.5 },
  sectionTitle: { fontSize: 16, marginTop: 4 },
  switchSectionBtn: {
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  switchSectionText: { fontSize: 12 },
  sectionProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionTrack: {
    flex: 1,
    height: 8,
    borderRadius: 999,
    overflow: 'hidden',
  },
  sectionFill: {
    height: '100%',
    borderRadius: 999,
  },
  sectionMetric: { fontSize: 12 },
  starMetricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  unitSection: { gap: 14 },
  unitBanner: {
    borderRadius: 20,
    borderWidth: 1,
    borderBottomWidth: 4,
    overflow: 'hidden',
  },
  unitBannerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 15,
  },
  unitEyebrowRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  unitBannerEyebrow: { fontSize: 10.5, letterSpacing: 0.9, opacity: 0.85 },
  unitCountPill: {
    backgroundColor: 'rgba(0,0,0,0.16)',
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  unitCountText: { fontSize: 10.5 },
  unitBannerTitle: { fontSize: 17, lineHeight: 22, marginTop: 4 },
  unitBannerDesc: { fontSize: 12, lineHeight: 17, opacity: 0.85, marginTop: 2 },
  bannerDivider: { width: 1, alignSelf: 'stretch', opacity: 0.25, marginVertical: 2 },
  bannerBookBtn: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerProgressTrack: {
    height: 5,
    backgroundColor: 'rgba(0,0,0,0.16)',
    width: '100%',
  },
  bannerProgressFill: {
    height: '100%',
    opacity: 0.75,
  },
  pathStage: {
    position: 'relative',
    borderRadius: 24,
    paddingVertical: 22,
    alignItems: 'center',
  },
  pathGridClip: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    borderRadius: 24,
    overflow: 'hidden',
  },
  unitBittyHost: {
    position: 'absolute',
    top: '43%',
    width: 60,
    height: 60,
    zIndex: 12,
    overflow: 'visible',
  },
  unitBittyRight: {
    right: 8,
  },
  unitBittyLeft: {
    left: 8,
  },
  unitBittyBtn: {
    width: 60,
    height: 60,
    borderRadius: 18,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },
  unitBittyTipWrap: {
    position: 'absolute',
    bottom: '100%',
    marginBottom: 8,
    minWidth: 148,
    maxWidth: 196,
  },
  unitBittyTip: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 7,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
  },
  unitBittyTipRight: {
    right: 0,
  },
  unitBittyTipLeft: {
    left: 0,
  },
  pathColumn: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 4,
    zIndex: 4,
  },
  nodeWrapper: {
    width: '100%',
    alignItems: 'center',
  },
  connectorSvg: {
    marginVertical: -2,
  },
  calloutWrap: {
    alignItems: 'center',
    marginBottom: 8,
  },
  calloutPill: {
    borderRadius: 999,
    borderWidth: 2,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  calloutText: {
    fontSize: 10.5,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  calloutCaret: {
    width: 9,
    height: 9,
    marginTop: -5,
    transform: [{ rotate: '45deg' }],
    borderRightWidth: 2,
    borderBottomWidth: 2,
  },
  nodeCircle3d: {
    borderWidth: 2,
    borderBottomWidth: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chestNode: {
    width: 58,
    height: 58,
    borderRadius: 18,
    borderWidth: 2,
    borderBottomWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chestToast: {
    position: 'absolute',
    top: -32,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 3,
    zIndex: 10,
  },
  starsBadgePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 4,
  },
  partCounterPill: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 9,
    paddingVertical: 3,
    marginTop: 4,
  },
  partCounterText: { fontSize: 10 },
  popoverCard: {
    width: '92%',
    maxWidth: 310,
    marginTop: 12,
    marginBottom: 6,
    borderRadius: 18,
    borderWidth: 2,
    padding: 15,
    gap: 8,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.28,
    shadowRadius: 18,
  },
  popoverHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  popoverEyebrow: { fontSize: 10.5, letterSpacing: 0.6 },
  popoverRewards: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rewardPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  popoverTitle: { fontSize: 15.5, lineHeight: 20 },
  popoverSub: { fontSize: 12, lineHeight: 17 },
  partSegBox: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 9,
    gap: 7,
    marginTop: 2,
  },
  partSegLabel: { fontSize: 11 },
  partSegBarRow: { flexDirection: 'row', gap: 6 },
  partSegBar: { flex: 1, height: 7, borderRadius: 999 },
  popoverStartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderBottomWidth: 3.5,
    marginTop: 4,
  },
  popoverStartText: { fontSize: 13.5 },
  nextSectionCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
    gap: 12,
  },
  nextSectionBtn: {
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
  pickerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  pickerCloseBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickerScrollBody: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 24,
    gap: 10,
  },
  pickerItem: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  pickerItemTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  pickerProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  pickerTrack: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
});
