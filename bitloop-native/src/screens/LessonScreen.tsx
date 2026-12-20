import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  LayoutChangeEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeInRight,
  LinearTransition,
  SlideInDown,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { getStrings } from '../l10n/strings';
import { Course, Lesson, Unit, UserProgress } from '../models/types';
import {
  isBittyVoiceSupportedForLocale,
  playBittyVoice,
  playNativeSfx,
  stopBittyVoice,
  triggerNativeHaptic,
} from '../services/audioService';
import { resolveTextFontStyle } from '../theme/typography';
import { pickNextBittyLine } from '../utils/bittyDialogue';
import {
  calculateLessonReward,
  calculateStarsFromAccuracy,
  computeHeartsAfterAnswer,
  computeNextCombo,
  computeStage2VisualAssist,
  evaluateComboMilestone,
  evaluateQuestionAnswer,
  getLessonPartQuestions,
  getLessonTotalParts,
  getMistakeDiagnosis,
  getNextLessonPartNumber,
  requestHintProgression,
} from '../utils/lessonEngine';
import { resolveCodeFontNumericSize } from '../theme/fonts';
import { AppText } from '../components/AppText';
import { BittyMascot } from '../components/BittyMascot';
import { TactilePressable } from '../components/TactileButton';
import { BulbIcon, CheckIcon, CloseIcon, HeartIcon, StarIcon } from '../components/Icons';

export interface NativeLessonCompleteResult {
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
}

interface LessonScreenProps {
  course: Course;
  unit: Unit;
  lesson: Lesson;
  progress: UserProgress;
  isRefillMode: boolean;
  onUpdateHearts: (nextHearts: number) => void;
  onConsumeClue: () => void;
  onCompleteLesson: (result: NativeLessonCompleteResult) => void;
  onExit: () => void;
}

/**
 * Duolingo-style spring pop for placed word-bank chips (`scale: 0.85 -> 1.04 -> 1`, `translateY: 10 -> 0`).
 */
const PopPlacedChip: React.FC<{
  animationsEnabled: boolean;
  children: React.ReactNode;
}> = React.memo(({ animationsEnabled, children }) => {
  const scale = useSharedValue(animationsEnabled ? 0.85 : 1);
  const translateY = useSharedValue(animationsEnabled ? 10 : 0);
  const opacity = useSharedValue(animationsEnabled ? 0 : 1);

  useEffect(() => {
    if (!animationsEnabled) {
      scale.value = 1;
      translateY.value = 0;
      opacity.value = 1;
      return;
    }
    opacity.value = withTiming(1, { duration: 120, easing: Easing.out(Easing.quad) });
    translateY.value = withTiming(0, { duration: 190, easing: Easing.out(Easing.cubic) });
    scale.value = withSequence(
      withTiming(1.04, { duration: 130, easing: Easing.out(Easing.cubic) }),
      withSpring(1, { damping: 14, stiffness: 320 })
    );
  }, [animationsEnabled, scale, translateY, opacity]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return (
    <Animated.View
      layout={animationsEnabled ? LinearTransition.duration(170) : undefined}
      style={style}
    >
      {children}
    </Animated.View>
  );
});

/**
 * Smoothly dims/recesses a word-bank slot when placed and bounces it back when returned.
 */
const AnimatedBankSlot: React.FC<{
  used: boolean;
  animationsEnabled: boolean;
  children: React.ReactNode;
}> = React.memo(({ used, animationsEnabled, children }) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(used ? 0.48 : 1);
  const prevUsedRef = useRef(used);

  useEffect(() => {
    const wasUsed = prevUsedRef.current;
    prevUsedRef.current = used;

    if (!animationsEnabled) {
      scale.value = 1;
      opacity.value = used ? 0.48 : 1;
      return;
    }
    if (used) {
      opacity.value = withTiming(0.48, { duration: 150, easing: Easing.out(Easing.quad) });
      scale.value = withTiming(0.95, { duration: 150, easing: Easing.out(Easing.quad) });
    } else if (wasUsed) {
      opacity.value = withTiming(1, { duration: 160, easing: Easing.out(Easing.quad) });
      scale.value = withSequence(
        withTiming(1.04, { duration: 120, easing: Easing.out(Easing.cubic) }),
        withSpring(1, { damping: 14, stiffness: 300 })
      );
    } else {
      opacity.value = 1;
      scale.value = 1;
    }
  }, [used, animationsEnabled, scale, opacity]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return <Animated.View style={animStyle}>{children}</Animated.View>;
});

/**
 * Subtle spring confirmation pop when an option/bug-line/tile becomes selected.
 */
const AnimatedSelectPop: React.FC<{
  selected: boolean;
  animationsEnabled: boolean;
  children: React.ReactNode;
}> = React.memo(({ selected, animationsEnabled, children }) => {
  const scale = useSharedValue(1);
  const prevRef = useRef(selected);

  useEffect(() => {
    const was = prevRef.current;
    prevRef.current = selected;
    if (selected && !was && animationsEnabled) {
      scale.value = withSequence(
        withTiming(1.018, { duration: 95, easing: Easing.out(Easing.cubic) }),
        withSpring(1, { damping: 14, stiffness: 320 })
      );
    }
  }, [selected, animationsEnabled, scale]);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return <Animated.View style={style}>{children}</Animated.View>;
});

export const LessonScreen: React.FC<LessonScreenProps> = ({
  lesson,
  progress,
  isRefillMode,
  onUpdateHearts,
  onConsumeClue,
  onCompleteLesson,
  onExit,
}) => {
  const { theme, fonts } = useTheme();
  const locale = progress.settings.locale;
  const strings = useMemo(() => getStrings(locale), [locale]);
  const personality = progress.settings.bittyPersonality ?? 'normal';
  const hapticsOn = progress.settings.hapticsEnabled;
  const soundOn = progress.settings.soundEnabled;
  const animOn = progress.settings.animationsEnabled;
  const sfxVolume = progress.settings.sfxVolume ?? 70;
  const voiceOn =
    (progress.settings.bittyVoiceEnabled ?? true) && isBittyVoiceSupportedForLocale(locale);
  const codeFontSize = resolveCodeFontNumericSize(progress.settings.codeFontSize);
  const codeLineHeight = Math.round(codeFontSize * 1.48);
  const learnerName = progress.profile.displayName || 'Coder';

  const totalParts = useMemo(() => getLessonTotalParts(lesson), [lesson]);
  const activePartNumber = useMemo(
    () =>
      isRefillMode
        ? 1
        : getNextLessonPartNumber(
            lesson,
            progress.completedLessonIds,
            progress.lessonPartsCompleted
          ),
    [isRefillMode, lesson, progress.completedLessonIds, progress.lessonPartsCompleted]
  );

  const questions = useMemo(
    () => getLessonPartQuestions(lesson, activePartNumber),
    [lesson, activePartNumber]
  );

  const [questionIndex, setQuestionIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [comboBonusXp, setComboBonusXp] = useState(0);
  const [comboBonusPoints, setComboBonusPoints] = useState(0);
  const [comboNotice, setComboNotice] = useState<string | null>(null);

  const [placedIndices, setPlacedIndices] = useState<number[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedBugLine, setSelectedBugLine] = useState<number | null>(null);
  const [typedCode, setTypedCode] = useState('');
  const [typeCodeFocused, setTypeCodeFocused] = useState(false);
  const [selectedMultiIds, setSelectedMultiIds] = useState<string[]>([]);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [wrongPairFlash, setWrongPairFlash] = useState(false);

  const [hintStage, setHintStage] = useState<0 | 1 | 2>(0);
  const [hintNotice, setHintNotice] = useState<string | null>(null);
  const usedAnyClueRef = useRef(false);
  const sandboxRunsRef = useRef(0);

  const [feedback, setFeedback] = useState<{
    open: boolean;
    isCorrect: boolean;
    explanation: string;
    diagnosis?: string;
    bittyLine: string;
  } | null>(null);

  const [completedSummary, setCompletedSummary] = useState<{
    xpEarned: number;
    pointsEarned: number;
    accuracyPercent: number;
    starsEarned: number;
    bestCombo: number;
    completedWholeLesson: boolean;
    victoryLine: string;
  } | null>(null);

  const [trackWidth, setTrackWidth] = useState(0);
  const progressWidth = useSharedValue(0);
  const shakeX = useSharedValue(0);
  const pulseScale = useSharedValue(1);

  const triggerShake = useCallback(() => {
    if (!animOn) return;
    shakeX.value = withSequence(
      withTiming(-6, { duration: 48 }),
      withTiming(6, { duration: 48 }),
      withTiming(-4, { duration: 46 }),
      withTiming(4, { duration: 44 }),
      withTiming(0, { duration: 42 })
    );
  }, [animOn, shakeX]);

  const triggerCorrectPulse = useCallback(() => {
    if (!animOn) return;
    pulseScale.value = withSequence(
      withTiming(1.022, { duration: 110, easing: Easing.out(Easing.cubic) }),
      withSpring(1, { damping: 12, stiffness: 280 })
    );
  }, [animOn, pulseScale]);

  const progressAnimStyle = useAnimatedStyle(() => ({
    width: progressWidth.value,
  }));

  const questionMotionStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }, { scale: pulseScale.value }],
  }));

  useEffect(() => {
    return () => {
      stopBittyVoice();
    };
  }, []);

  const currentQuestion = questions[questionIndex];
  const totalQuestions = Math.max(1, questions.length);
  const progressRatio = (questionIndex + (feedback?.open ? 1 : 0)) / totalQuestions;

  useEffect(() => {
    if (trackWidth <= 0) return;
    const target = Math.max(0, Math.min(trackWidth, trackWidth * progressRatio));
    if (animOn) {
      progressWidth.value = withTiming(target, {
        duration: 280,
        easing: Easing.out(Easing.cubic),
      });
    } else {
      progressWidth.value = target;
    }
  }, [trackWidth, progressRatio, animOn, progressWidth]);

  const handleTrackLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setTrackWidth(w);
    progressWidth.value = w * progressRatio;
  };

  const shuffledRightPairs = useMemo(() => {
    if (!currentQuestion || currentQuestion.type !== 'match_pairs') return [];
    return [...currentQuestion.pairs].sort((a, b) =>
      a.right[locale].localeCompare(b.right[locale])
    );
  }, [currentQuestion, locale]);

  const stage2Assist = useMemo(() => {
    if (!currentQuestion || hintStage < 2) return null;
    return computeStage2VisualAssist(currentQuestion, matchedPairIds);
  }, [currentQuestion, hintStage, matchedPairIds]);

  const resetForNextQuestion = () => {
    setPlacedIndices([]);
    setSelectedOption(null);
    setSelectedBugLine(null);
    setTypedCode('');
    setSelectedMultiIds([]);
    setSelectedBool(null);
    setSelectedLeftId(null);
    setMatchedPairIds([]);
    setWrongPairFlash(false);
    setHintStage(0);
    setHintNotice(null);
    setFeedback(null);
  };

  const canCheck = useMemo(() => {
    if (!currentQuestion || feedback?.open) return false;
    switch (currentQuestion.type) {
      case 'arrange_blocks':
        return placedIndices.length > 0;
      case 'fill_blank':
      case 'predict_output':
        return selectedOption !== null;
      case 'bug_hunter':
        return selectedBugLine !== null;
      case 'type_code':
        return typedCode.trim().length > 0;
      case 'multi_select':
        return selectedMultiIds.length > 0;
      case 'true_false':
        return selectedBool !== null;
      case 'match_pairs':
        return matchedPairIds.length === currentQuestion.pairs.length;
    }
  }, [
    currentQuestion,
    feedback?.open,
    placedIndices.length,
    selectedOption,
    selectedBugLine,
    typedCode,
    selectedMultiIds.length,
    selectedBool,
    matchedPairIds.length,
  ]);

  const handleRequestHint = () => {
    if (!currentQuestion || feedback?.open) return;
    const outcome = requestHintProgression(hintStage, progress.clues);
    if (!outcome.allowed) {
      void triggerNativeHaptic('wrong', hapticsOn);
      playNativeSfx('wrong', soundOn, sfxVolume);
      triggerShake();
      setHintNotice(
        outcome.reason === 'out_of_clues'
          ? locale === 'id'
            ? 'Clue habis! Tukar Poin di tab Profil.'
            : 'No Clues left! Exchange Points in Profile.'
          : strings.hintAlreadyMax
      );
      return;
    }

    void triggerNativeHaptic('selection', hapticsOn);
    playNativeSfx('tap', soundOn, sfxVolume);
    usedAnyClueRef.current = true;
    onConsumeClue();
    setHintStage(outcome.nextStage);
    setHintNotice(null);

    if (voiceOn) {
      void playBittyVoice('lesson_hint', {
        locale,
        personality,
        enabled: true,
        volumePercent: sfxVolume,
      });
    }

    if (outcome.nextStage === 2 && currentQuestion.type === 'arrange_blocks') {
      const firstToken = currentQuestion.correctOrder[0];
      const idx = currentQuestion.blocks.findIndex((b) => b === firstToken);
      if (idx !== -1 && !placedIndices.includes(idx)) {
        setPlacedIndices((prev) => [idx, ...prev.filter((i) => i !== idx)]);
      }
    }
  };

  const handleTapMatchRight = (rightPairId: string) => {
    if (!currentQuestion || currentQuestion.type !== 'match_pairs' || !selectedLeftId) return;
    if (matchedPairIds.includes(rightPairId)) return;

    if (selectedLeftId === rightPairId) {
      void triggerNativeHaptic('correct', hapticsOn);
      playNativeSfx('correct', soundOn, sfxVolume);
      triggerCorrectPulse();
      setMatchedPairIds((prev) => [...prev, rightPairId]);
      setSelectedLeftId(null);
      setWrongPairFlash(false);
    } else {
      void triggerNativeHaptic('wrong', hapticsOn);
      playNativeSfx('wrong', soundOn, sfxVolume);
      triggerShake();
      setWrongPairFlash(true);
      setSelectedLeftId(null);
      setTimeout(() => setWrongPairFlash(false), 480);
    }
  };

  const handleCheckAnswer = () => {
    if (!currentQuestion || !canCheck) return;

    let isCorrect = false;
    switch (currentQuestion.type) {
      case 'arrange_blocks': {
        const arrangedBlocks = placedIndices.map((i) => currentQuestion.blocks[i]);
        isCorrect = evaluateQuestionAnswer(currentQuestion, { arrangedBlocks });
        break;
      }
      case 'fill_blank':
        isCorrect = evaluateQuestionAnswer(currentQuestion, {
          selectedOption: selectedOption ?? '',
        });
        break;
      case 'bug_hunter':
        isCorrect = evaluateQuestionAnswer(currentQuestion, {
          selectedLineIndex: selectedBugLine ?? -1,
        });
        break;
      case 'match_pairs':
        isCorrect = evaluateQuestionAnswer(currentQuestion, {
          matchedPairIds,
        });
        break;
      case 'type_code':
        sandboxRunsRef.current += 1;
        isCorrect = evaluateQuestionAnswer(currentQuestion, {
          typedCode,
        });
        break;
      case 'predict_output':
        isCorrect = evaluateQuestionAnswer(currentQuestion, {
          selectedOption: selectedOption ?? '',
        });
        break;
      case 'multi_select':
        isCorrect = evaluateQuestionAnswer(currentQuestion, {
          selectedOptionIds: selectedMultiIds,
        });
        break;
      case 'true_false':
        isCorrect = evaluateQuestionAnswer(currentQuestion, {
          booleanChoice: selectedBool,
        });
        break;
    }

    const nextCombo = computeNextCombo(combo, isCorrect);
    setCombo(nextCombo);
    if (nextCombo > bestCombo) setBestCombo(nextCombo);

    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      triggerCorrectPulse();
      const milestone = evaluateComboMilestone(
        nextCombo,
        questionIndex + 1 === totalQuestions,
        totalQuestions,
        isRefillMode
      );
      if (milestone) {
        setComboBonusXp((x) => x + milestone.bonusXp);
        setComboBonusPoints((p) => p + milestone.bonusPoints);
        setComboNotice(
          `${nextCombo}x Combo · +${milestone.bonusXp} XP · +${milestone.bonusPoints} ${
            locale === 'id' ? 'Poin' : 'Points'
          }`
        );
        void triggerNativeHaptic('levelUp', hapticsOn);
        playNativeSfx('combo', soundOn, sfxVolume);
        if (voiceOn) {
          void playBittyVoice('lesson_combo', {
            locale,
            personality,
            enabled: true,
            volumePercent: sfxVolume,
          });
        }
      } else {
        setComboNotice(null);
        void triggerNativeHaptic('correct', hapticsOn);
        playNativeSfx('correct', soundOn, sfxVolume);
        if (voiceOn) {
          void playBittyVoice('lesson_correct', {
            locale,
            personality,
            enabled: true,
            volumePercent: sfxVolume,
          });
        }
      }
    } else {
      setComboNotice(null);
      triggerShake();
      void triggerNativeHaptic('wrong', hapticsOn);
      playNativeSfx('wrong', soundOn, sfxVolume);
      const nextHearts = computeHeartsAfterAnswer(progress.hearts, false, isRefillMode);
      if (nextHearts !== progress.hearts) {
        onUpdateHearts(nextHearts);
      }
      if (voiceOn) {
        void playBittyVoice(
          !isRefillMode && nextHearts === 1 ? 'lesson_low_hearts' : 'lesson_wrong',
          {
            locale,
            personality,
            enabled: true,
            volumePercent: sfxVolume,
          }
        );
      }
    }

    setFeedback({
      open: true,
      isCorrect,
      explanation: currentQuestion.explanation[locale],
      diagnosis: isCorrect ? undefined : getMistakeDiagnosis(currentQuestion, locale),
      bittyLine: pickNextBittyLine(
        personality,
        isCorrect ? 'correct' : 'wrong',
        locale,
        learnerName
      ),
    });
  };

  const handleContinue = () => {
    if (!isRefillMode && progress.hearts <= 0) {
      stopBittyVoice();
      onExit();
      return;
    }

    if (questionIndex + 1 < totalQuestions) {
      playNativeSfx('tap', soundOn, sfxVolume);
      setQuestionIndex((i) => i + 1);
      resetForNextQuestion();
      return;
    }

    const alreadyCompleted = progress.completedLessonIds.includes(lesson.id);
    const reward = calculateLessonReward(
      lesson,
      correctCount,
      totalQuestions,
      alreadyCompleted,
      isRefillMode,
      comboBonusXp,
      comboBonusPoints
    );
    const starsEarned = calculateStarsFromAccuracy(reward.accuracyPercent);
    const completedWholeLesson = alreadyCompleted || activePartNumber >= totalParts;

    void triggerNativeHaptic('levelUp', hapticsOn);
    playNativeSfx('levelComplete', soundOn, sfxVolume);

    if (voiceOn) {
      const victoryClip = isRefillMode
        ? 'lesson_hearts_refill'
        : !completedWholeLesson
        ? 'lesson_part_complete'
        : lesson.isCheckpoint || lesson.isFinalBoss
        ? 'lesson_unit_victory'
        : 'lesson_level_up';
      void playBittyVoice(victoryClip, {
        locale,
        personality,
        enabled: true,
        volumePercent: sfxVolume,
      });
    }

    const victoryEvent = isRefillMode
      ? 'recovery'
      : !completedWholeLesson
      ? 'partComplete'
      : lesson.isCheckpoint || lesson.isFinalBoss
      ? 'unitVictory'
      : 'lessonVictory';

    const victoryLine = pickNextBittyLine(personality, victoryEvent, locale, learnerName);

    setCompletedSummary({
      xpEarned: reward.xpEarned,
      pointsEarned: reward.pointsEarned,
      accuracyPercent: reward.accuracyPercent,
      starsEarned,
      bestCombo,
      completedWholeLesson,
      victoryLine,
    });

    onCompleteLesson({
      lessonId: lesson.id,
      partNumber: activePartNumber,
      totalParts,
      xpEarned: reward.xpEarned,
      pointsEarned: reward.pointsEarned,
      starsEarned,
      accuracyPercent: reward.accuracyPercent,
      usedAnyClue: usedAnyClueRef.current,
      sandboxRuns: sandboxRunsRef.current,
      bestCombo,
      isRefillMode,
    });
  };

  const monoInputFont = resolveTextFontStyle(fonts, 'semiBold', true);

  // Celebration Summary View
  if (completedSummary) {
    return (
      <SafeAreaView style={[styles.safeRoot, { backgroundColor: theme.bg }]}>
        <View style={styles.celebrationWrap}>
          <Animated.View
            entering={animOn ? ZoomIn.springify().damping(14).stiffness(180) : undefined}
            style={[
              styles.celebrationCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <BittyMascot
              mood="happy"
              personality={personality}
              size={88}
              animationsEnabled={animOn}
              bounceTrigger={1}
            />

            <View style={styles.celebStarsRow}>
              {[1, 2, 3].map((starIdx) => {
                const earned = starIdx <= completedSummary.starsEarned;
                const isCenter = starIdx === 2;
                return (
                  <Animated.View
                    key={starIdx}
                    entering={
                      animOn
                        ? ZoomIn.delay(starIdx * 110).springify().damping(11).stiffness(220)
                        : undefined
                    }
                    style={isCenter ? styles.centerStarLift : undefined}
                  >
                    <StarIcon
                      size={isCenter ? 38 : 30}
                      color={earned ? theme.warning : theme.border}
                      filled={earned}
                    />
                  </Animated.View>
                );
              })}
            </View>

            <AppText weight="extraBold" style={[styles.celebTitle, { color: theme.text }]}>
              {isRefillMode
                ? locale === 'id'
                  ? 'Hati Terisi Kembali!'
                  : 'Heart Restored!'
                : completedSummary.completedWholeLesson
                ? locale === 'id'
                  ? 'Level Selesai!'
                  : 'Level Complete!'
                : locale === 'id'
                ? `Bagian ${activePartNumber}/${totalParts} Selesai!`
                : `Part ${activePartNumber}/${totalParts} Complete!`}
            </AppText>
            <AppText weight="medium" style={[styles.celebSub, { color: theme.textMuted }]}>
              {completedSummary.victoryLine}
            </AppText>

            <View style={styles.celebStatsRow}>
              <View
                style={[
                  styles.celebStat,
                  { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
                ]}
              >
                <AppText weight="extraBold" tabular style={[styles.celebStatVal, { color: theme.accent }]}>
                  +{completedSummary.xpEarned}
                </AppText>
                <AppText mono weight="semiBold" style={[styles.celebStatLbl, { color: theme.textMuted }]}>
                  XP
                </AppText>
              </View>
              <View
                style={[
                  styles.celebStat,
                  { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
                ]}
              >
                <AppText weight="extraBold" tabular style={[styles.celebStatVal, { color: theme.success }]}>
                  {completedSummary.accuracyPercent}%
                </AppText>
                <AppText weight="semiBold" style={[styles.celebStatLbl, { color: theme.textMuted }]}>
                  {locale === 'id' ? 'Akurasi' : 'Accuracy'}
                </AppText>
              </View>
              <View
                style={[
                  styles.celebStat,
                  { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
                ]}
              >
                <AppText weight="extraBold" tabular style={[styles.celebStatVal, { color: theme.warning }]}>
                  +{completedSummary.pointsEarned}
                </AppText>
                <AppText weight="semiBold" style={[styles.celebStatLbl, { color: theme.textMuted }]}>
                  {locale === 'id' ? 'Poin' : 'Points'}
                </AppText>
              </View>
            </View>

            <View style={styles.fullWidth}>
              <TactilePressable
                onPress={() => {
                  void triggerNativeHaptic('tap', hapticsOn);
                  stopBittyVoice();
                  onExit();
                }}
                style={[
                  styles.primaryBtn,
                  { backgroundColor: theme.accent, borderColor: theme.accentDepth },
                ]}
              >
                <AppText weight="extraBold" style={[styles.primaryBtnText, { color: theme.onAccent }]}>
                  {locale === 'id' ? 'Kembali ke Jalur Belajar' : 'Back to Learning Path'}
                </AppText>
              </TactilePressable>
            </View>
          </Animated.View>
        </View>
      </SafeAreaView>
    );
  }

  if (!currentQuestion) return null;

  return (
    <SafeAreaView style={[styles.safeRoot, { backgroundColor: theme.bg }]}>
      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Top Progress Header */}
        <View style={[styles.topHeader, { borderBottomColor: theme.border }]}>
          <Pressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsOn);
              stopBittyVoice();
              onExit();
            }}
            accessibilityLabel={locale === 'id' ? 'Keluar pelajaran' : 'Exit lesson'}
            style={[styles.iconBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
          >
            <CloseIcon size={19} color={theme.text} />
          </Pressable>

          <View
            onLayout={handleTrackLayout}
            style={[styles.progressTrack, { backgroundColor: theme.surfaceElevated }]}
          >
            <Animated.View
              style={[
                styles.progressFill,
                progressAnimStyle,
                { backgroundColor: theme.accent },
              ]}
            />
          </View>

          <View style={styles.rightBadges}>
            <TactilePressable
              onPress={handleRequestHint}
              disabled={Boolean(feedback?.open)}
              style={[
                styles.miniBadge,
                {
                  backgroundColor: hintStage > 0 ? theme.accentSoft : theme.surface,
                  borderColor: hintStage > 0 ? theme.accent : theme.border,
                },
              ]}
            >
              <BulbIcon size={15} color={theme.accent} />
              <AppText weight="extraBold" tabular style={[styles.miniBadgeText, { color: theme.text }]}>
                {progress.clues}
              </AppText>
            </TactilePressable>

            <View
              style={[
                styles.miniBadge,
                {
                  backgroundColor: !isRefillMode && progress.hearts <= 1 ? theme.errorBg : theme.surface,
                  borderColor: !isRefillMode && progress.hearts <= 1 ? theme.errorBorder : theme.border,
                },
              ]}
            >
              <HeartIcon size={15} color={theme.error} filled />
              <AppText weight="extraBold" tabular style={[styles.miniBadgeText, { color: theme.text }]}>
                {isRefillMode ? '∞' : progress.hearts}
              </AppText>
            </View>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollBody}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AppText mono weight="semiBold" style={[styles.metaEyebrow, { color: theme.accent }]}>
            {isRefillMode
              ? locale === 'id'
                ? 'LATIHAN ISI HATI'
                : 'HEART REFILL DRILL'
              : `${lesson.title[locale].toUpperCase()} · ${questionIndex + 1}/${totalQuestions}`}
          </AppText>

          {comboNotice && (
            <Animated.View
              entering={animOn ? ZoomIn.springify().damping(13).stiffness(240) : undefined}
              style={[
                styles.comboBanner,
                { backgroundColor: theme.successBg, borderColor: theme.successBorder },
              ]}
            >
              <AppText weight="extraBold" style={[styles.comboText, { color: theme.success }]}>
                {comboNotice}
              </AppText>
            </Animated.View>
          )}

          <Animated.View
            key={currentQuestion.id}
            entering={animOn ? FadeInRight.duration(220) : undefined}
            style={[styles.questionBodyWrap, questionMotionStyle]}
          >
            <AppText weight="extraBold" style={[styles.promptText, { color: theme.text }]}>
              {currentQuestion.prompt[locale]}
            </AppText>

            {hintStage >= 1 && (
              <Animated.View
                entering={animOn ? FadeIn.duration(180) : undefined}
                style={[
                  styles.hintCard,
                  { backgroundColor: theme.warningBg, borderColor: theme.warningBorder },
                ]}
              >
                <AppText weight="extraBold" style={[styles.hintTitle, { color: theme.warning }]}>
                  {strings.hintStage1Title}
                </AppText>
                <AppText weight="medium" style={[styles.hintBody, { color: theme.text }]}>
                  {currentQuestion.conceptHint[locale]}
                </AppText>
              </Animated.View>
            )}

            {hintNotice && (
              <AppText weight="bold" style={[styles.hintNoticeText, { color: theme.warning }]}>
                {hintNotice}
              </AppText>
            )}

            {/* 1. ARRANGE BLOCKS */}
            {currentQuestion.type === 'arrange_blocks' && (
              <View style={styles.questionSection}>
                <View
                  style={[
                    styles.answerTray,
                    { backgroundColor: theme.codeBg, borderColor: theme.border },
                  ]}
                >
                  {placedIndices.length === 0 ? (
                    <AppText weight="medium" style={[styles.placeholderText, { color: theme.textMuted }]}>
                      {locale === 'id'
                        ? 'Ketuk blok di bawah untuk menyusun kode...'
                        : 'Tap code blocks below to build the answer...'}
                    </AppText>
                  ) : (
                    <View style={styles.chipsWrap}>
                      {placedIndices.map((blockIdx) => (
                        <PopPlacedChip key={`placed-${blockIdx}`} animationsEnabled={animOn}>
                          <TactilePressable
                            pressScale={0.95}
                            disabled={Boolean(feedback?.open)}
                            onPress={() => {
                              void triggerNativeHaptic('selection', hapticsOn);
                              playNativeSfx('blockRemove', soundOn, sfxVolume);
                              setPlacedIndices((prev) => prev.filter((i) => i !== blockIdx));
                            }}
                            style={[
                              styles.codeChip,
                              {
                                backgroundColor: theme.accent,
                                borderColor: theme.accentDepth,
                                borderBottomWidth: 3,
                              },
                            ]}
                          >
                            <AppText
                              mono
                              weight="semiBold"
                              style={{ color: theme.onAccent, fontSize: codeFontSize, lineHeight: codeLineHeight }}
                            >
                              {currentQuestion.blocks[blockIdx]}
                            </AppText>
                          </TactilePressable>
                        </PopPlacedChip>
                      ))}
                    </View>
                  )}
                </View>

                <View style={styles.chipsWrap}>
                  {currentQuestion.blocks.map((block, idx) => {
                    const used = placedIndices.includes(idx);
                    return (
                      <AnimatedBankSlot key={`bank-${idx}`} used={used} animationsEnabled={animOn}>
                        <TactilePressable
                          pressScale={0.95}
                          disabled={used || Boolean(feedback?.open)}
                          onPress={() => {
                            void triggerNativeHaptic('tap', hapticsOn);
                            playNativeSfx('blockPick', soundOn, sfxVolume);
                            setPlacedIndices((prev) => [...prev, idx]);
                          }}
                          style={[
                            styles.codeChip,
                            {
                              backgroundColor: used ? theme.codeBg : theme.surface,
                              borderColor: used ? theme.border : theme.accent,
                              borderBottomColor: used ? theme.border : theme.accentDepth,
                              borderBottomWidth: used ? 1 : 3,
                              borderStyle: used ? 'dashed' : 'solid',
                            },
                          ]}
                        >
                          <AppText
                            mono
                            weight="semiBold"
                            style={{
                              color: used ? 'transparent' : theme.text,
                              fontSize: codeFontSize,
                              lineHeight: codeLineHeight,
                            }}
                          >
                            {block}
                          </AppText>
                        </TactilePressable>
                      </AnimatedBankSlot>
                    );
                  })}
                </View>
              </View>
            )}

            {/* 2. FILL BLANK */}
            {currentQuestion.type === 'fill_blank' && (
              <View style={styles.questionSection}>
                <View
                  style={[
                    styles.codeBlock,
                    { backgroundColor: theme.codeBg, borderColor: theme.border },
                  ]}
                >
                  <AppText mono style={[styles.monoText, { color: theme.text, fontSize: codeFontSize, lineHeight: codeLineHeight }]}>
                    {currentQuestion.codeBefore}
                    <AppText mono weight="semiBold" style={{ color: theme.accent, fontSize: codeFontSize, lineHeight: codeLineHeight }}>
                      {selectedOption ?? ' ____ '}
                    </AppText>
                    {currentQuestion.codeAfter}
                  </AppText>
                </View>

                <View style={styles.optionsColumn}>
                  {currentQuestion.options.map((opt) => {
                    const selected = selectedOption === opt;
                    const eliminated = stage2Assist?.eliminatedOptions?.includes(opt);
                    return (
                      <AnimatedSelectPop key={opt} selected={selected} animationsEnabled={animOn}>
                        <TactilePressable
                          pressScale={0.97}
                          disabled={Boolean(feedback?.open) || Boolean(eliminated)}
                          onPress={() => {
                            void triggerNativeHaptic('selection', hapticsOn);
                            playNativeSfx('tap', soundOn, sfxVolume);
                            setSelectedOption(opt);
                          }}
                          style={[
                            styles.choiceCard,
                            {
                              backgroundColor: selected ? theme.accentSoft : theme.surface,
                              borderColor: selected ? theme.accent : theme.border,
                              borderBottomColor: selected ? theme.accentDepth : theme.border,
                              borderBottomWidth: selected ? 3.5 : 2,
                              opacity: eliminated ? 0.32 : 1,
                            },
                          ]}
                        >
                          <AppText
                            mono
                            weight="semiBold"
                            style={[styles.monoText, { color: theme.text, fontSize: codeFontSize, lineHeight: codeLineHeight }]}
                          >
                            {opt}
                          </AppText>
                        </TactilePressable>
                      </AnimatedSelectPop>
                    );
                  })}
                </View>
              </View>
            )}

            {/* 3. BUG HUNTER */}
            {currentQuestion.type === 'bug_hunter' && (
              <View style={styles.optionsColumn}>
                {currentQuestion.codeLines.map((line, idx) => {
                  const selected = selectedBugLine === idx;
                  const eliminated = stage2Assist?.eliminatedLineIndices?.includes(idx);
                  return (
                    <AnimatedSelectPop key={`line-${idx}`} selected={selected} animationsEnabled={animOn}>
                      <TactilePressable
                        pressScale={0.97}
                        disabled={Boolean(feedback?.open) || Boolean(eliminated)}
                        onPress={() => {
                          void triggerNativeHaptic('selection', hapticsOn);
                          playNativeSfx('tap', soundOn, sfxVolume);
                          setSelectedBugLine(idx);
                        }}
                        style={[
                          styles.bugLineRow,
                          {
                            backgroundColor: selected ? theme.accentSoft : theme.codeBg,
                            borderColor: selected ? theme.accent : theme.border,
                            borderBottomColor: selected ? theme.accentDepth : theme.border,
                            borderBottomWidth: selected ? 3 : 1.5,
                            opacity: eliminated ? 0.32 : 1,
                          },
                        ]}
                      >
                        <AppText mono weight="semiBold" tabular style={[styles.lineNum, { color: theme.textMuted, fontSize: Math.max(11, codeFontSize - 2) }]}>
                          {String(idx + 1).padStart(2, '0')}
                        </AppText>
                        <AppText
                          mono
                          style={[styles.monoText, styles.flexOne, { color: theme.text, fontSize: codeFontSize, lineHeight: codeLineHeight }]}
                        >
                          {line}
                        </AppText>
                      </TactilePressable>
                    </AnimatedSelectPop>
                  );
                })}
              </View>
            )}

            {/* 4. MATCH PAIRS */}
            {currentQuestion.type === 'match_pairs' && (
              <View style={styles.questionSection}>
                {wrongPairFlash && (
                  <AppText weight="bold" style={[styles.errorBanner, { color: theme.error }]}>
                    {locale === 'id'
                      ? 'Pasangan belum cocok, coba lagi.'
                      : 'Pair did not match, try again.'}
                  </AppText>
                )}
                <View style={styles.matchGrid}>
                  <View style={styles.matchCol}>
                    {currentQuestion.pairs.map((pair) => {
                      const matched = matchedPairIds.includes(pair.id);
                      const active = selectedLeftId === pair.id;
                      const hinted = stage2Assist?.highlightedPairId === pair.id;
                      return (
                        <AnimatedSelectPop key={`L-${pair.id}`} selected={active} animationsEnabled={animOn}>
                          <TactilePressable
                            pressScale={0.97}
                            disabled={matched || Boolean(feedback?.open)}
                            onPress={() => {
                              void triggerNativeHaptic('selection', hapticsOn);
                              playNativeSfx('tap', soundOn, sfxVolume);
                              setSelectedLeftId(pair.id);
                            }}
                            style={[
                              styles.matchTile,
                              {
                                backgroundColor: matched
                                  ? theme.successBg
                                  : active
                                  ? theme.accentSoft
                                  : hinted
                                  ? theme.warningBg
                                  : theme.surface,
                                borderColor: matched
                                  ? theme.successBorder
                                  : active
                                  ? theme.accent
                                  : hinted
                                  ? theme.warningBorder
                                  : theme.border,
                                borderBottomWidth: matched ? 1.5 : 3,
                                opacity: matched ? 0.55 : 1,
                              },
                            ]}
                          >
                            <AppText mono weight="semiBold" style={[styles.monoText, { color: theme.text, fontSize: codeFontSize, lineHeight: codeLineHeight }]}>
                              {pair.left}
                            </AppText>
                          </TactilePressable>
                        </AnimatedSelectPop>
                      );
                    })}
                  </View>

                  <View style={styles.matchCol}>
                    {shuffledRightPairs.map((pair) => {
                      const matched = matchedPairIds.includes(pair.id);
                      const hinted = stage2Assist?.highlightedPairId === pair.id;
                      return (
                        <TactilePressable
                          key={`R-${pair.id}`}
                          disabled={matched || !selectedLeftId || Boolean(feedback?.open)}
                          onPress={() => handleTapMatchRight(pair.id)}
                          style={[
                            styles.matchTile,
                            {
                              backgroundColor: matched
                                ? theme.successBg
                                : hinted
                                ? theme.warningBg
                                : theme.surface,
                              borderColor: matched
                                ? theme.successBorder
                                : hinted
                                ? theme.warningBorder
                                : theme.border,
                              borderBottomWidth: matched ? 1.5 : 3,
                              opacity: matched ? 0.55 : 1,
                            },
                          ]}
                        >
                          <AppText weight="semiBold" style={[styles.matchRightText, { color: theme.text }]}>
                            {pair.right[locale]}
                          </AppText>
                        </TactilePressable>
                      );
                    })}
                  </View>
                </View>
              </View>
            )}

            {/* 5. TYPE CODE */}
            {currentQuestion.type === 'type_code' && (
              <View style={styles.questionSection}>
                {(currentQuestion.codePrefix || currentQuestion.codeSuffix) && (
                  <View
                    style={[
                      styles.codeBlock,
                      { backgroundColor: theme.codeBg, borderColor: theme.border },
                    ]}
                  >
                    {currentQuestion.codePrefix ? (
                      <AppText mono style={[styles.monoText, { color: theme.textMuted, fontSize: codeFontSize, lineHeight: codeLineHeight }]}>
                        {currentQuestion.codePrefix}
                      </AppText>
                    ) : null}
                    {currentQuestion.codeSuffix ? (
                      <AppText mono style={[styles.monoText, { color: theme.textMuted, fontSize: codeFontSize, lineHeight: codeLineHeight }]}>
                        {currentQuestion.codeSuffix}
                      </AppText>
                    ) : null}
                  </View>
                )}

                <View
                  style={[
                    styles.codeInputGlowWrap,
                    {
                      borderColor: typeCodeFocused ? theme.accentSoft : 'transparent',
                      backgroundColor: typeCodeFocused ? theme.accentSoft : 'transparent',
                    },
                  ]}
                >
                  <TextInput
                    value={typedCode}
                    onChangeText={setTypedCode}
                    onFocus={() => setTypeCodeFocused(true)}
                    onBlur={() => setTypeCodeFocused(false)}
                    editable={!feedback?.open}
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholder={
                      currentQuestion.placeholder ??
                      (locale === 'id' ? 'Ketik kode di sini...' : 'Type code here...')
                    }
                    placeholderTextColor={theme.textMuted}
                    style={[
                      styles.codeInput,
                      monoInputFont,
                      {
                        backgroundColor: theme.codeBg,
                        borderColor: typeCodeFocused || typedCode ? theme.accent : theme.border,
                        borderWidth: typeCodeFocused ? 2 : 1.5,
                        color: theme.text,
                        fontSize: codeFontSize,
                        lineHeight: codeLineHeight,
                      },
                    ]}
                  />
                </View>

                {currentQuestion.helperChips && currentQuestion.helperChips.length > 0 && (
                  <View style={styles.chipsWrap}>
                    {currentQuestion.helperChips.map((chip, idx) => (
                      <TactilePressable
                        key={`sym-${idx}`}
                        pressScale={0.92}
                        disabled={Boolean(feedback?.open)}
                        onPress={() => {
                          void triggerNativeHaptic('tap', hapticsOn);
                          playNativeSfx('tap', soundOn, sfxVolume);
                          setTypedCode((prev) => `${prev}${chip}`);
                        }}
                        style={[
                          styles.symbolChip,
                          { backgroundColor: theme.surface, borderColor: theme.border },
                        ]}
                      >
                        <AppText mono weight="semiBold" style={[styles.monoText, { color: theme.accent, fontSize: codeFontSize, lineHeight: codeLineHeight }]}>
                          {chip}
                        </AppText>
                      </TactilePressable>
                    ))}
                  </View>
                )}
              </View>
            )}

            {/* 6. PREDICT OUTPUT */}
            {currentQuestion.type === 'predict_output' && (
              <View style={styles.questionSection}>
                <View
                  style={[
                    styles.codeBlock,
                    { backgroundColor: theme.codeBg, borderColor: theme.border },
                  ]}
                >
                  <AppText mono style={[styles.monoText, { color: theme.text, fontSize: codeFontSize, lineHeight: codeLineHeight }]}>
                    {currentQuestion.codeSnippet}
                  </AppText>
                </View>
                <View style={styles.optionsColumn}>
                  {currentQuestion.options.map((opt) => {
                    const selected = selectedOption === opt;
                    const eliminated = stage2Assist?.eliminatedOptions?.includes(opt);
                    return (
                      <AnimatedSelectPop key={opt} selected={selected} animationsEnabled={animOn}>
                        <TactilePressable
                          pressScale={0.97}
                          disabled={Boolean(feedback?.open) || Boolean(eliminated)}
                          onPress={() => {
                            void triggerNativeHaptic('selection', hapticsOn);
                            playNativeSfx('tap', soundOn, sfxVolume);
                            setSelectedOption(opt);
                          }}
                          style={[
                            styles.choiceCard,
                            {
                              backgroundColor: selected ? theme.accentSoft : theme.surface,
                              borderColor: selected ? theme.accent : theme.border,
                              borderBottomColor: selected ? theme.accentDepth : theme.border,
                              borderBottomWidth: selected ? 3.5 : 2,
                              opacity: eliminated ? 0.32 : 1,
                            },
                          ]}
                        >
                          <AppText
                            mono
                            weight="semiBold"
                            style={[styles.monoText, { color: theme.text, fontSize: codeFontSize, lineHeight: codeLineHeight }]}
                          >
                            {opt}
                          </AppText>
                        </TactilePressable>
                      </AnimatedSelectPop>
                    );
                  })}
                </View>
              </View>
            )}

            {/* 7. MULTI SELECT */}
            {currentQuestion.type === 'multi_select' && (
              <View style={styles.questionSection}>
                {currentQuestion.codeSnippet ? (
                  <View
                    style={[
                      styles.codeBlock,
                      { backgroundColor: theme.codeBg, borderColor: theme.border },
                    ]}
                  >
                    <AppText mono style={[styles.monoText, { color: theme.text, fontSize: codeFontSize, lineHeight: codeLineHeight }]}>
                      {currentQuestion.codeSnippet}
                    </AppText>
                  </View>
                ) : null}
                <View style={styles.optionsColumn}>
                  {currentQuestion.options.map((opt) => {
                    const selected = selectedMultiIds.includes(opt.id);
                    const hinted = stage2Assist?.highlightedOptionId === opt.id;
                    return (
                      <AnimatedSelectPop key={opt.id} selected={selected} animationsEnabled={animOn}>
                        <TactilePressable
                          pressScale={0.97}
                          disabled={Boolean(feedback?.open)}
                          onPress={() => {
                            void triggerNativeHaptic('selection', hapticsOn);
                            playNativeSfx('tap', soundOn, sfxVolume);
                            setSelectedMultiIds((prev) =>
                              prev.includes(opt.id)
                                ? prev.filter((id) => id !== opt.id)
                                : [...prev, opt.id]
                            );
                          }}
                        style={[
                          styles.choiceCard,
                          styles.multiRow,
                          {
                            backgroundColor: selected
                              ? theme.accentSoft
                              : hinted
                              ? theme.warningBg
                              : theme.surface,
                            borderColor: selected
                              ? theme.accent
                              : hinted
                              ? theme.warningBorder
                              : theme.border,
                            borderBottomColor: selected ? theme.accentDepth : theme.border,
                            borderBottomWidth: selected ? 3.5 : 2,
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.checkbox,
                            {
                              backgroundColor: selected ? theme.accent : 'transparent',
                              borderColor: selected ? theme.accent : theme.border,
                            },
                          ]}
                        >
                          {selected && <CheckIcon size={14} color={theme.onAccent} />}
                        </View>
                        <AppText weight="bold" style={[styles.choiceLabel, styles.flexOne, { color: theme.text }]}>
                          {opt.label[locale]}
                        </AppText>
                      </TactilePressable>
                      </AnimatedSelectPop>
                    );
                  })}
                </View>
              </View>
            )}

            {/* 8. TRUE / FALSE */}
            {currentQuestion.type === 'true_false' && (
              <View style={styles.questionSection}>
                {currentQuestion.codeSnippet ? (
                  <View
                    style={[
                      styles.codeBlock,
                      { backgroundColor: theme.codeBg, borderColor: theme.border },
                    ]}
                  >
                    <AppText mono style={[styles.monoText, { color: theme.text, fontSize: codeFontSize, lineHeight: codeLineHeight }]}>
                      {currentQuestion.codeSnippet}
                    </AppText>
                  </View>
                ) : null}
                <View
                  style={[
                    styles.statementCard,
                    { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
                  ]}
                >
                  <AppText weight="bold" style={[styles.statementText, { color: theme.text }]}>
                    {currentQuestion.statement[locale]}
                  </AppText>
                </View>
                <View style={styles.tfRow}>
                  {[
                    { val: true, label: locale === 'id' ? 'Benar' : 'True' },
                    { val: false, label: locale === 'id' ? 'Salah' : 'False' },
                  ].map((btn) => {
                    const selected = selectedBool === btn.val;
                    return (
                      <View key={String(btn.val)} style={styles.flexOne}>
                        <AnimatedSelectPop selected={selected} animationsEnabled={animOn}>
                          <TactilePressable
                            pressScale={0.97}
                            disabled={Boolean(feedback?.open)}
                            onPress={() => {
                              void triggerNativeHaptic('selection', hapticsOn);
                              playNativeSfx('tap', soundOn, sfxVolume);
                              setSelectedBool(btn.val);
                            }}
                            style={[
                              styles.tfBtn,
                              {
                                backgroundColor: selected ? theme.accent : theme.surface,
                                borderColor: selected ? theme.accentDepth : theme.border,
                                borderBottomWidth: selected ? 3.5 : 2,
                              },
                            ]}
                          >
                            <AppText
                              weight="extraBold"
                              style={[styles.tfBtnText, { color: selected ? theme.onAccent : theme.text }]}
                            >
                              {btn.label}
                            </AppText>
                          </TactilePressable>
                        </AnimatedSelectPop>
                      </View>
                    );
                  })}
                </View>
              </View>
            )}
          </Animated.View>
        </ScrollView>

        {/* Bottom Dock */}
        {feedback?.open ? (
          <Animated.View
            entering={animOn ? SlideInDown.duration(220) : undefined}
            style={[
              styles.feedbackDock,
              {
                backgroundColor: feedback.isCorrect ? theme.successBg : theme.errorBg,
                borderTopColor: feedback.isCorrect ? theme.successBorder : theme.errorBorder,
              },
            ]}
          >
            <View style={styles.feedbackHeader}>
              <BittyMascot
                mood={feedback.isCorrect ? 'happy' : 'diagnose'}
                personality={personality}
                size={46}
                animationsEnabled={animOn}
                bounceTrigger={1}
              />
              <View style={styles.flexOne}>
                <AppText
                  weight="extraBold"
                  style={[
                    styles.feedbackTitle,
                    { color: feedback.isCorrect ? theme.success : theme.error },
                  ]}
                >
                  {feedback.isCorrect
                    ? locale === 'id'
                      ? 'Benar!'
                      : 'Correct!'
                    : locale === 'id'
                    ? 'Belum Tepat'
                    : 'Not Quite'}
                </AppText>
                <AppText weight="semiBold" style={[styles.feedbackBitty, { color: theme.text }]}>
                  {feedback.bittyLine}
                </AppText>
              </View>
            </View>

            {!feedback.isCorrect && feedback.diagnosis ? (
              <View
                style={[
                  styles.diagnosisBox,
                  { backgroundColor: theme.surface, borderColor: theme.errorBorder },
                ]}
              >
                <AppText mono weight="semiBold" style={[styles.diagnosisLabel, { color: theme.error }]}>
                  {locale === 'id' ? 'PENYEBAB SALAH' : 'WHY IT WAS WRONG'}
                </AppText>
                <AppText
                  mono
                  weight="medium"
                  style={[
                    styles.diagnosisBody,
                    {
                      color: theme.text,
                      fontSize: Math.max(12, codeFontSize - 1),
                      lineHeight: Math.round(Math.max(12, codeFontSize - 1) * 1.48),
                    },
                  ]}
                >
                  {feedback.diagnosis}
                </AppText>
              </View>
            ) : null}

            <AppText weight="regular" style={[styles.feedbackExplain, { color: theme.textMuted }]}>
              {feedback.explanation}
            </AppText>

            <TactilePressable
              onPress={handleContinue}
              style={[
                styles.primaryBtn,
                {
                  backgroundColor: feedback.isCorrect ? theme.success : theme.error,
                  borderColor: feedback.isCorrect ? theme.successBorder : theme.errorBorder,
                },
              ]}
            >
              <AppText
                weight="extraBold"
                style={[
                  styles.primaryBtnText,
                  { color: feedback.isCorrect ? theme.onSuccess : theme.onError },
                ]}
              >
                {locale === 'id' ? 'Lanjut' : 'Continue'}
              </AppText>
            </TactilePressable>
          </Animated.View>
        ) : (
          <View style={[styles.footer, { borderTopColor: theme.border }]}>
            <TactilePressable
              onPress={handleCheckAnswer}
              disabled={!canCheck}
              style={[
                styles.primaryBtn,
                {
                  backgroundColor: theme.accent,
                  borderColor: theme.accentDepth,
                  opacity: canCheck ? 1 : 0.42,
                },
              ]}
            >
              <AppText weight="extraBold" style={[styles.primaryBtnText, { color: theme.onAccent }]}>
                {locale === 'id' ? 'Periksa Jawaban' : 'Check Answer'}
              </AppText>
            </TactilePressable>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeRoot: { flex: 1 },
  flexOne: { flex: 1 },
  fullWidth: { width: '100%' },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressTrack: { flex: 1, height: 10, borderRadius: 999, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 999 },
  rightBadges: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  miniBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    minHeight: 34,
    borderRadius: 999,
    borderWidth: 1,
  },
  miniBadgeText: { fontSize: 12 },
  scrollBody: { padding: 18, gap: 14, paddingBottom: 32 },
  questionBodyWrap: { gap: 14 },
  metaEyebrow: { fontSize: 11, letterSpacing: 0.7 },
  comboBanner: { borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 8 },
  comboText: { fontSize: 12.5 },
  promptText: { fontSize: 17.5, lineHeight: 25 },
  hintCard: { borderRadius: 14, borderWidth: 1, padding: 12, gap: 4 },
  hintTitle: { fontSize: 12 },
  hintBody: { fontSize: 13, lineHeight: 19 },
  hintNoticeText: { fontSize: 12 },
  questionSection: { gap: 12 },
  answerTray: {
    minHeight: 76,
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 12,
    justifyContent: 'center',
  },
  placeholderText: { fontSize: 13 },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  codeChip: {
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 11,
    borderWidth: 1.2,
  },
  codeBlock: { borderRadius: 14, borderWidth: 1, padding: 14 },
  monoText: { lineHeight: 22 },
  optionsColumn: { gap: 9 },
  choiceCard: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 12,
    justifyContent: 'center',
  },
  choiceLabel: { fontSize: 14, lineHeight: 20 },
  multiRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bugLineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  lineNum: { width: 22, fontSize: 11.5 },
  errorBanner: { fontSize: 12.5 },
  matchGrid: { flexDirection: 'row', gap: 10 },
  matchCol: { flex: 1, gap: 8 },
  matchTile: {
    minHeight: 54,
    borderRadius: 12,
    borderWidth: 1.5,
    padding: 10,
    justifyContent: 'center',
  },
  matchRightText: { fontSize: 12.5, lineHeight: 17 },
  codeInputGlowWrap: {
    borderRadius: 17,
    borderWidth: 2,
    padding: 2,
  },
  codeInput: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  symbolChip: {
    minWidth: 42,
    minHeight: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderBottomWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  statementCard: { borderRadius: 14, borderWidth: 1, padding: 14 },
  statementText: { fontSize: 15, lineHeight: 22 },
  tfRow: { flexDirection: 'row', gap: 10 },
  tfBtn: {
    minHeight: 52,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tfBtnText: { fontSize: 15 },
  footer: { paddingHorizontal: 18, paddingVertical: 12, borderTopWidth: 1 },
  feedbackDock: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderTopWidth: 1.5,
    gap: 10,
  },
  feedbackHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  feedbackTitle: { fontSize: 15.5 },
  feedbackBitty: { fontSize: 13, marginTop: 2 },
  diagnosisBox: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 3,
  },
  diagnosisLabel: { fontSize: 10, letterSpacing: 0.8 },
  diagnosisBody: { fontSize: 12.5, lineHeight: 18 },
  feedbackExplain: { fontSize: 12.5, lineHeight: 18 },
  primaryBtn: {
    minHeight: 52,
    borderRadius: 15,
    borderBottomWidth: 3.5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  primaryBtnText: { fontSize: 15 },
  celebrationWrap: { flex: 1, justifyContent: 'center', padding: 20 },
  celebrationCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 22,
    alignItems: 'center',
    gap: 14,
  },
  celebStarsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: 10,
    marginTop: 2,
  },
  centerStarLift: {
    marginBottom: 8,
  },
  celebTitle: { fontSize: 22, textAlign: 'center' },
  celebSub: { fontSize: 13.5, lineHeight: 20, textAlign: 'center' },
  celebStatsRow: { flexDirection: 'row', gap: 10, width: '100%' },
  celebStat: {
    flex: 1,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    alignItems: 'center',
    gap: 2,
  },
  celebStatVal: { fontSize: 16 },
  celebStatLbl: { fontSize: 11 },
});
