import {
  AppLocale,
  ArrangeBlocksQuestion,
  BugHunterQuestion,
  Course,
  CourseMeta,
  FillBlankQuestion,
  LanguagePreference,
  Lesson,
  MatchPairsQuestion,
  MultiSelectQuestion,
  PredictOutputQuestion,
  Question,
  TrueFalseQuestion,
  TypeCodeQuestion,
  Unit,
  UserProgress,
} from '../models/types';
import { DEFAULT_THEME_PRESET_ID, ALL_THEME_PRESETS } from '../theme/presets';
import { DEFAULT_UI_FONT, isValidUiFontId } from '../theme/fonts';
import {
  clampAvatarConfig,
  createDefaultLeagueState,
  createDefaultProfile,
  generateUsernameFromName,
  getLocalWeekKey,
  LEAGUE_ORDER,
} from './leagueEngine';
import { sanitizeBittyPersonality } from './bittyDialogue';
import { getLocalDateKey, parseTimeHHMM, resolveAppLocale } from './timeLocale';

export const MAX_HEARTS = 5;
export const MAX_FREE_CLUES = 3;
export const FREE_HINTS_PER_LESSON = MAX_FREE_CLUES;

// Unified Points Economy (v0.5.0)
export const POINT_REWARD_LESSON = 25;
export const POINT_REWARD_CHECKPOINT = 60;
export const POINT_REWARD_FINAL_BOSS = 120;
export const BONUS_CHEST_POINTS = 30;
export const HEART_POINT_COST = 50;
export const CLUE_POINT_COST = 25;
export const EXTRA_HINT_POINT_COST = CLUE_POINT_COST;

// Heart regeneration interval: 30 minutes per heart (0/5 -> 5/5 takes 2h 30m)
export const HEART_REGEN_INTERVAL_MS = 30 * 60 * 1000;
// Persistent 5-hour free clue recharge cooldown when clues hit 0 (ms)
export const COOLDOWN_DURATION_MS = 5 * 60 * 60 * 1000;
export const LAST_HEART_REGEN_STORAGE_KEY = 'lastHeartRegenAt';

export const DEFAULT_REGULAR_LESSON_PARTS = 3;
export const DEFAULT_MILESTONE_LESSON_PARTS = 2;

export function createInitialProgress(): UserProgress {
  return {
    schemaVersion: 5,
    xp: 0,
    streak: 0,
    lastStudyDate: null,
    hearts: MAX_HEARTS,
    maxHearts: MAX_HEARTS,
    clues: MAX_FREE_CLUES,
    maxFreeClues: MAX_FREE_CLUES,
    lastHeartRegenAt: null,
    heartsDepletedAt: null,
    cluesDepletedAt: null,
    points: 0,
    gems: 0,
    activeCourseId: 'python_basics',
    completedLessonIds: [],
    lessonPartsCompleted: {},
    lessonStars: {},
    claimedChestUnitIds: [],
    claimedAchievementIds: [],
    missionStats: {
      perfectLessons: 0,
      noClueLessons: 0,
      cheatSheetsRead: 0,
      sandboxRuns: 0,
      dailyGoalStreak: 0,
      lastDailyGoalDate: null,
      todayLessonsCount: 0,
      todayDateKey: null,
    },
    recentCourseIds: [],
    contentVersion: 1,
    bestCombo: 0,
    profile: createDefaultProfile(),
    league: createDefaultLeagueState(),
    settings: {
      themePresetId: DEFAULT_THEME_PRESET_ID,
      locale: resolveAppLocale('auto'),
      languagePreference: 'auto',
      uiFont: DEFAULT_UI_FONT,
      notificationsEnabled: false,
      reminderTime: '19:00',
      soundEnabled: true,
      bittyVoiceEnabled: true,
      sfxVolume: 70,
      hapticsEnabled: true,
      animationsEnabled: true,
      motivationalMessagesEnabled: true,
      bittyPersonality: 'normal',
      codeFontSize: 'medium',
      dailyGoalMinutes: 10,
    },
  };
}

/**
 * Computes remaining cooldown time in milliseconds (0 if recovered or not depleted).
 */
export function getRemainingCooldownMs(
  depletedAt: number | null,
  nowMs: number = Date.now()
): number {
  if (typeof depletedAt !== 'number' || !Number.isFinite(depletedAt) || depletedAt <= 0) {
    return 0;
  }
  const elapsed = Math.max(0, nowMs - depletedAt);
  return Math.max(0, COOLDOWN_DURATION_MS - elapsed);
}

/**
 * Formats milliseconds into HH:MM:SS (e.g., "04:59:12").
 */
export function formatCountdownHHMMSS(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Computes remaining milliseconds until the next +1 Heart regenerates (30 min interval).
 * Returns 0 when hearts are already full (>= maxHearts).
 */
export function getRemainingHeartRegenMs(
  hearts: number,
  maxHearts: number = MAX_HEARTS,
  lastHeartRegenAt: number | null | undefined = null,
  nowMs: number = Date.now()
): number {
  const cap = Math.max(1, maxHearts || MAX_HEARTS);
  if (hearts >= cap) return 0;
  if (
    typeof lastHeartRegenAt !== 'number' ||
    !Number.isFinite(lastHeartRegenAt) ||
    lastHeartRegenAt <= 0
  ) {
    return HEART_REGEN_INTERVAL_MS;
  }
  const elapsed = Math.max(0, nowMs - lastHeartRegenAt);
  const remainder = elapsed % HEART_REGEN_INTERVAL_MS;
  return remainder === 0 && elapsed > 0 ? 0 : HEART_REGEN_INTERVAL_MS - remainder;
}

/**
 * Formats milliseconds into MM:SS (e.g., "29:45").
 */
export function formatCountdownMMSS(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Automatically regenerates Hearts (+1 every 30 minutes, capped strictly at maxHearts=5)
 * using persisted `lastHeartRegenAt` timestamp, and restores free Clues when depleted (0 -> 3)
 * while allowing unlimited Clue balances above 3.
 */
export function applyCooldownRecovery(
  progress: UserProgress,
  nowMs: number = Date.now()
): { progress: UserProgress; changed: boolean } {
  const maxHearts = progress.maxHearts || MAX_HEARTS;
  let nextHearts = Math.min(maxHearts, Math.max(0, Math.floor(progress.hearts)));
  let nextLastHeartRegenAt: number | null =
    typeof progress.lastHeartRegenAt === 'number' &&
    Number.isFinite(progress.lastHeartRegenAt) &&
    progress.lastHeartRegenAt > 0
      ? progress.lastHeartRegenAt
      : null;
  let nextHeartsDepletedAt = progress.heartsDepletedAt;
  let nextClues = Math.max(0, Math.floor(progress.clues));
  let nextCluesDepletedAt = progress.cluesDepletedAt;
  let changed = nextHearts !== progress.hearts || nextClues !== progress.clues;

  if (nextHearts >= maxHearts) {
    if (nextLastHeartRegenAt !== null) {
      nextLastHeartRegenAt = null;
      changed = true;
    }
    if (nextHeartsDepletedAt !== null) {
      nextHeartsDepletedAt = null;
      changed = true;
    }
  } else {
    const anchor = nextLastHeartRegenAt ?? nextHeartsDepletedAt ?? nowMs;
    if (nextLastHeartRegenAt === null) {
      nextLastHeartRegenAt = anchor;
      changed = true;
    }
    const elapsed = Math.max(0, nowMs - anchor);
    const heartsGained = Math.floor(elapsed / HEART_REGEN_INTERVAL_MS);
    if (heartsGained > 0) {
      nextHearts = Math.min(maxHearts, nextHearts + heartsGained);
      if (nextHearts >= maxHearts) {
        nextLastHeartRegenAt = null;
        nextHeartsDepletedAt = null;
      } else {
        nextLastHeartRegenAt = anchor + heartsGained * HEART_REGEN_INTERVAL_MS;
        nextHeartsDepletedAt = null;
      }
      changed = true;
    } else if (nextHearts > 0 && nextHeartsDepletedAt !== null) {
      nextHeartsDepletedAt = null;
      changed = true;
    } else if (nextHearts <= 0 && nextHeartsDepletedAt === null) {
      nextHeartsDepletedAt = anchor;
      changed = true;
    }
  }

  if (nextClues > 0 && nextCluesDepletedAt !== null) {
    nextCluesDepletedAt = null;
    changed = true;
  } else if (nextClues <= 0) {
    if (nextCluesDepletedAt === null) {
      nextCluesDepletedAt = nowMs;
      changed = true;
    } else if (getRemainingCooldownMs(nextCluesDepletedAt, nowMs) === 0) {
      nextClues = progress.maxFreeClues || MAX_FREE_CLUES;
      nextCluesDepletedAt = null;
      changed = true;
    }
  }

  if (!changed) {
    return { progress, changed: false };
  }

  return {
    changed: true,
    progress: {
      ...progress,
      hearts: nextHearts,
      lastHeartRegenAt: nextLastHeartRegenAt,
      heartsDepletedAt: nextHeartsDepletedAt,
      clues: nextClues,
      cluesDepletedAt: nextCluesDepletedAt,
    },
  };
}

export interface PointExchangeOutcome {
  ok: boolean;
  reason?: 'insufficient_points' | 'already_full';
  nextProgress: UserProgress;
}

/**
 * Exchanges 50 Points for +1 Heart (strictly capped at maxHearts=5).
 * Clears heart regen timestamp once hearts reach maxHearts.
 */
export function exchangePointsForHeart(progress: UserProgress): PointExchangeOutcome {
  const maxHearts = progress.maxHearts || MAX_HEARTS;
  if (progress.hearts >= maxHearts) {
    return { ok: false, reason: 'already_full', nextProgress: progress };
  }
  if (progress.points < HEART_POINT_COST) {
    return { ok: false, reason: 'insufficient_points', nextProgress: progress };
  }
  const nextPoints = progress.points - HEART_POINT_COST;
  const nextHearts = Math.min(maxHearts, progress.hearts + 1);
  return {
    ok: true,
    nextProgress: {
      ...progress,
      points: nextPoints,
      gems: nextPoints,
      hearts: nextHearts,
      lastHeartRegenAt:
        nextHearts >= maxHearts ? null : progress.lastHeartRegenAt ?? Date.now(),
      heartsDepletedAt: nextHearts > 0 ? null : progress.heartsDepletedAt,
    },
  };
}

/**
 * Exchanges 25 Points for +1 Clue (unlimited clue balance). Clears clue cooldown timer once clues > 0.
 */
export function exchangePointsForClue(progress: UserProgress): PointExchangeOutcome {
  if (progress.points < CLUE_POINT_COST) {
    return { ok: false, reason: 'insufficient_points', nextProgress: progress };
  }
  const nextPoints = progress.points - CLUE_POINT_COST;
  const nextClues = progress.clues + 1;
  return {
    ok: true,
    nextProgress: {
      ...progress,
      points: nextPoints,
      gems: nextPoints,
      clues: nextClues,
      cluesDepletedAt: nextClues > 0 ? null : progress.cluesDepletedAt,
    },
  };
}

export interface RedeemRewardBundle {
  hearts?: number;
  clues?: number;
  points?: number;
  xp?: number;
  refillHeartsToMax?: boolean;
}

/**
 * Applies a combined reward bundle (Offline PLN Token, Creator Token, or GitHub Event Code):
 * - Hearts strictly capped at maxHearts (5)
 * - Clues uncapped (unlimited)
 * - Points added to balance
 * - XP added to total XP and weekly League XP
 */
export function applyRedeemBundleToProgress(
  progress: UserProgress,
  bundle: RedeemRewardBundle
): UserProgress {
  const maxHearts = progress.maxHearts || MAX_HEARTS;
  const heartDelta = Math.max(0, Math.floor(bundle.hearts ?? 0));
  const clueDelta = Math.max(0, Math.floor(bundle.clues ?? 0));
  const pointDelta = Math.max(0, Math.floor(bundle.points ?? 0));
  const xpDelta = Math.max(0, Math.floor(bundle.xp ?? 0));

  const nextHearts = bundle.refillHeartsToMax
    ? maxHearts
    : Math.min(maxHearts, progress.hearts + heartDelta);
  const nextClues = progress.clues + clueDelta;
  const nextPoints = progress.points + pointDelta;
  const nextXp = progress.xp + xpDelta;

  return {
    ...progress,
    xp: nextXp,
    hearts: nextHearts,
    lastHeartRegenAt:
      nextHearts >= maxHearts ? null : progress.lastHeartRegenAt ?? null,
    heartsDepletedAt: nextHearts > 0 ? null : progress.heartsDepletedAt,
    clues: nextClues,
    cluesDepletedAt: nextClues > 0 ? null : progress.cluesDepletedAt,
    points: nextPoints,
    gems: nextPoints,
    league:
      xpDelta > 0
        ? {
            ...progress.league,
            weeklyXp: progress.league.weeklyXp + xpDelta,
          }
        : progress.league,
  };
}

/**
 * Applies a verified single-use redeem token reward to UserProgress.
 */
export function applyRedeemRewardToProgress(
  progress: UserProgress,
  reward: { kind: 'hearts' | 'clues' | 'points'; amount: number }
): UserProgress {
  switch (reward.kind) {
    case 'hearts':
      return applyRedeemBundleToProgress(progress, { hearts: reward.amount });
    case 'clues':
      return applyRedeemBundleToProgress(progress, { clues: reward.amount });
    case 'points':
      return applyRedeemBundleToProgress(progress, { points: reward.amount });
  }
}

/**
 * A unit's mid-path Bonus Treasure Chest unlocks once the 2nd lesson in the unit is completed
 * (or the 1st lesson if the unit has fewer than 2 lessons).
 */
export function isUnitChestUnlocked(
  unit: Unit,
  completedLessonIds: string[]
): boolean {
  if (!unit.lessons || unit.lessons.length === 0) return false;
  const gateLesson = unit.lessons.length >= 2 ? unit.lessons[1] : unit.lessons[0];
  return completedLessonIds.includes(gateLesson.id);
}

/**
 * Claims a unit's one-time Bonus Treasure Chest (+30 Points).
 * Prevents double-claiming across sessions.
 */
export function claimUnitBonusChest(
  progress: UserProgress,
  unitId: string
): { ok: boolean; nextProgress: UserProgress; pointsAwarded: number } {
  const existing = Array.isArray(progress.claimedChestUnitIds)
    ? progress.claimedChestUnitIds
    : [];
  if (existing.includes(unitId)) {
    return { ok: false, nextProgress: progress, pointsAwarded: 0 };
  }
  const nextPoints = progress.points + BONUS_CHEST_POINTS;
  return {
    ok: true,
    pointsAwarded: BONUS_CHEST_POINTS,
    nextProgress: {
      ...progress,
      points: nextPoints,
      gems: nextPoints,
      claimedChestUnitIds: [...existing, unitId],
    },
  };
}

export interface QuestionSubmission {
  arrangedBlocks?: string[];
  selectedOption?: string | null;
  selectedLineIndex?: number | null;
  matchedPairIds?: string[];
  typedCode?: string;
  selectedOptionIds?: string[];
  booleanChoice?: boolean | null;
}

/**
 * Smart normalizer for type_code questions:
 * - trims outer whitespace
 * - normalizes curly quotes and single/double quote equivalence
 * - collapses redundant whitespace and spaces around punctuation
 * - optional case-insensitivity (useful for SQL keywords)
 */
export function normalizeTypedCode(raw: string, caseInsensitive = false): string {
  let out = raw
    .trim()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/'/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/\s*([(),;:])\s*/g, '$1')
    .replace(/\s*([=<>!+-]+)\s*/g, '$1');

  if (caseInsensitive) {
    out = out.toLowerCase();
  }
  return out;
}

export function evaluateQuestionAnswer(
  question: Question,
  submission: QuestionSubmission
): boolean {
  switch (question.type) {
    case 'arrange_blocks': {
      const placed = submission.arrangedBlocks ?? [];
      if (placed.length !== question.correctOrder.length) return false;
      return placed.every((token, idx) => token === question.correctOrder[idx]);
    }
    case 'fill_blank': {
      return submission.selectedOption === question.correctAnswer;
    }
    case 'bug_hunter': {
      return submission.selectedLineIndex === question.bugLineIndex;
    }
    case 'match_pairs': {
      const matched = new Set(submission.matchedPairIds ?? []);
      return question.pairs.every((pair) => matched.has(pair.id));
    }
    case 'type_code': {
      const normalizedUser = normalizeTypedCode(
        submission.typedCode ?? '',
        Boolean(question.caseInsensitive)
      );
      if (!normalizedUser) return false;
      return question.acceptedAnswers.some(
        (ans) =>
          normalizeTypedCode(ans, Boolean(question.caseInsensitive)) === normalizedUser
      );
    }
    case 'predict_output': {
      return submission.selectedOption === question.correctAnswer;
    }
    case 'multi_select': {
      const selected = new Set(submission.selectedOptionIds ?? []);
      const expected = new Set(question.correctOptionIds);
      if (selected.size !== expected.size) return false;
      return Array.from(expected).every((id) => selected.has(id));
    }
    case 'true_false': {
      return submission.booleanChoice === question.correctBoolean;
    }
  }
}

export interface Stage2AssistResult {
  eliminatedOptions?: string[];
  eliminatedLineIndices?: number[];
  lockedBlockIndex?: number;
  lockedBlockToken?: string;
  highlightedPairId?: string;
  typedCodeStarter?: string;
  highlightedOptionId?: string;
}

export function computeStage2VisualAssist(
  question: Question,
  currentMatchedPairIds: string[] = []
): Stage2AssistResult {
  switch (question.type) {
    case 'fill_blank': {
      const wrong = (question as FillBlankQuestion).options.filter(
        (opt) => opt !== question.correctAnswer
      );
      const countToRemove = Math.min(2, Math.max(1, wrong.length - 1));
      return { eliminatedOptions: wrong.slice(0, countToRemove) };
    }
    case 'predict_output': {
      const wrong = (question as PredictOutputQuestion).options.filter(
        (opt) => opt !== question.correctAnswer
      );
      const countToRemove = Math.min(2, Math.max(1, wrong.length - 1));
      return { eliminatedOptions: wrong.slice(0, countToRemove) };
    }
    case 'bug_hunter': {
      const q = question as BugHunterQuestion;
      const wrongIndices = q.codeLines
        .map((_, idx) => idx)
        .filter((idx) => idx !== q.bugLineIndex);
      const countToRemove = Math.min(2, Math.max(1, wrongIndices.length - 1));
      return { eliminatedLineIndices: wrongIndices.slice(0, countToRemove) };
    }
    case 'arrange_blocks': {
      const q = question as ArrangeBlocksQuestion;
      return {
        lockedBlockIndex: 0,
        lockedBlockToken: q.correctOrder[0],
      };
    }
    case 'match_pairs': {
      const q = question as MatchPairsQuestion;
      const matched = new Set(currentMatchedPairIds);
      const firstUnmatched = q.pairs.find((pair) => !matched.has(pair.id));
      return {
        highlightedPairId: firstUnmatched?.id,
      };
    }
    case 'type_code': {
      const q = question as TypeCodeQuestion;
      const sample = q.acceptedAnswers[0] ?? '';
      const revealLen = Math.max(2, Math.ceil(sample.length * 0.5));
      return {
        typedCodeStarter: sample.slice(0, revealLen),
      };
    }
    case 'multi_select': {
      const q = question as MultiSelectQuestion;
      return {
        highlightedOptionId: q.correctOptionIds[0],
      };
    }
    case 'true_false': {
      const q = question as TrueFalseQuestion;
      return {
        highlightedOptionId: q.correctBoolean ? 'true' : 'false',
      };
    }
  }
}

export interface HintSpendOutcome {
  allowed: boolean;
  reason?: 'max_stage' | 'out_of_clues';
  nextStage: 0 | 1 | 2;
  nextCluesRemaining: number;
}

/**
 * Evaluates whether the player can advance a question hint (Stage 1 -> Stage 2)
 * using their persistent Clue inventory. When clues == 0, triggers the 5-hour
 * cooldown / Point Exchange popup instead of silently failing.
 */
export function requestHintProgression(
  currentStage: 0 | 1 | 2,
  cluesRemaining: number
): HintSpendOutcome {
  if (currentStage >= 2) {
    return {
      allowed: false,
      reason: 'max_stage',
      nextStage: 2,
      nextCluesRemaining: cluesRemaining,
    };
  }

  if (cluesRemaining <= 0) {
    return {
      allowed: false,
      reason: 'out_of_clues',
      nextStage: currentStage,
      nextCluesRemaining: 0,
    };
  }

  const nextStage = (currentStage + 1) as 1 | 2;
  return {
    allowed: true,
    nextStage,
    nextCluesRemaining: Math.max(0, cluesRemaining - 1),
  };
}

export function computeNextCombo(currentCombo: number, isCorrect: boolean): number {
  return isCorrect ? currentCombo + 1 : 0;
}

export interface ComboMilestone {
  tier: 'streak_3' | 'streak_5' | 'perfect';
  bonusXp: number;
  bonusPoints: number;
  streakCount: number;
}

/**
 * Evaluates Duolingo-style streak/combo milestones during a lesson.
 * - 3 in a row -> +10 Bonus XP & +10 Bonus Points
 * - 5 in a row -> +20 Bonus XP & +20 Bonus Points
 * - Perfect all-questions streak on final question -> +30 Bonus XP & +30 Bonus Points
 */
export function evaluateComboMilestone(
  nextCombo: number,
  isLastQuestion: boolean,
  totalQuestions: number,
  isRefillMode: boolean
): ComboMilestone | null {
  if (isRefillMode || nextCombo < 3) return null;
  if (isLastQuestion && totalQuestions >= 4 && nextCombo === totalQuestions) {
    return { tier: 'perfect', bonusXp: 30, bonusPoints: 30, streakCount: nextCombo };
  }
  if (nextCombo === 5) {
    return { tier: 'streak_5', bonusXp: 20, bonusPoints: 20, streakCount: 5 };
  }
  if (nextCombo === 3) {
    return { tier: 'streak_3', bonusXp: 10, bonusPoints: 10, streakCount: 3 };
  }
  return null;
}

export function computeHeartsAfterAnswer(
  currentHearts: number,
  isCorrect: boolean,
  isRefillMode: boolean
): number {
  if (isRefillMode || isCorrect) return currentHearts;
  return Math.max(0, currentHearts - 1);
}

export function getLocalIsoDate(now: Date = new Date()): string {
  return getLocalDateKey(now);
}

export function computeUpdatedStreak(
  currentStreak: number,
  lastStudyDate: string | null,
  todayIso: string
): { streak: number; lastStudyDate: string } {
  if (!lastStudyDate) {
    return { streak: 1, lastStudyDate: todayIso };
  }
  if (lastStudyDate === todayIso) {
    return { streak: Math.max(1, currentStreak), lastStudyDate: todayIso };
  }

  const prev = new Date(`${lastStudyDate}T00:00:00`);
  const curr = new Date(`${todayIso}T00:00:00`);
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { streak: currentStreak + 1, lastStudyDate: todayIso };
  }
  return { streak: 1, lastStudyDate: todayIso };
}

export function getLessonBasePointReward(lesson: Lesson): number {
  if (lesson.isFinalBoss) return POINT_REWARD_FINAL_BOSS;
  if (lesson.isCheckpoint) return POINT_REWARD_CHECKPOINT;
  return POINT_REWARD_LESSON;
}

export interface LessonCompletionReward {
  xpEarned: number;
  pointsEarned: number;
  accuracyPercent: number;
}

export function calculateLessonReward(
  lesson: Lesson,
  correctCount: number,
  totalQuestions: number,
  alreadyCompleted: boolean,
  isRefillMode: boolean,
  comboBonusXp = 0,
  comboBonusPoints = 0
): LessonCompletionReward {
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;

  if (isRefillMode) {
    return {
      xpEarned: 10,
      pointsEarned: 0,
      accuracyPercent,
    };
  }

  const baseXp = alreadyCompleted ? Math.max(10, Math.round(lesson.xpReward / 2)) : lesson.xpReward;
  const perfectBonus = accuracyPercent === 100 ? 5 : 0;

  const basePoints = getLessonBasePointReward(lesson);
  const lessonPoints = alreadyCompleted
    ? Math.max(10, Math.round(basePoints / 2))
    : basePoints;

  return {
    xpEarned: baseXp + perfectBonus + Math.max(0, comboBonusXp),
    pointsEarned: lessonPoints + Math.max(0, comboBonusPoints),
    accuracyPercent,
  };
}

export function calculateStarsFromAccuracy(accuracyPercent: number): 1 | 2 | 3 {
  if (accuracyPercent >= 100) return 3;
  if (accuracyPercent >= 80) return 2;
  return 1;
}

export function mergeLessonStars(
  current: Record<string, number> | undefined,
  lessonId: string,
  earnedStars: 1 | 2 | 3
): Record<string, number> {
  const safe = current && typeof current === 'object' ? current : {};
  const existing = safe[lessonId] ?? 0;
  if (existing >= earnedStars) return safe;
  return { ...safe, [lessonId]: earnedStars };
}

export function getTotalStars(lessonStars: Record<string, number> | undefined): number {
  if (!lessonStars || typeof lessonStars !== 'object') return 0;
  return Object.values(lessonStars).reduce(
    (sum, val) => sum + (typeof val === 'number' && val > 0 ? Math.min(3, Math.floor(val)) : 0),
    0
  );
}

export function getCourseStars(
  unitLessonIds: string[][],
  lessonStars: Record<string, number> | undefined
): { earned: number; max: number } {
  const flatIds = unitLessonIds.flat();
  const safe = lessonStars && typeof lessonStars === 'object' ? lessonStars : {};
  let earned = 0;
  for (const id of flatIds) {
    const val = safe[id];
    if (typeof val === 'number' && val > 0) {
      earned += Math.min(3, Math.floor(val));
    }
  }
  return { earned, max: flatIds.length * 3 };
}

export function getMistakeDiagnosis(question: Question, locale: AppLocale): string {
  if (question.mistake_diagnosis) {
    const text = question.mistake_diagnosis[locale] || question.mistake_diagnosis.en;
    if (text) return text;
  }

  switch (question.type) {
    case 'arrange_blocks': {
      const expected = question.correctOrder.join(' ');
      return locale === 'id'
        ? `Urutan blok sintaks belum tepat. Susunan yang benar adalah: ${expected}`
        : `The syntax token order is incorrect. Expected sequence: ${expected}`;
    }
    case 'fill_blank': {
      return locale === 'id'
        ? `Token yang dipilih belum sesuai kontrak sintaks pada bagian kosong. Token yang tepat adalah "${question.correctAnswer}".`
        : `The chosen token does not fit the syntax slot. The exact required token is "${question.correctAnswer}".`;
    }
    case 'bug_hunter': {
      const buggyLine = question.codeLines[question.bugLineIndex] ?? '';
      return locale === 'id'
        ? `Kesalahan sebenarnya ada pada baris ${question.bugLineIndex + 1}: "${buggyLine.trim()}". Periksa tanda baca, tipe, atau operator pada baris tersebut.`
        : `The actual bug is on line ${question.bugLineIndex + 1}: "${buggyLine.trim()}". Inspect its syntax, type, or operator closely.`;
    }
    case 'match_pairs': {
      return locale === 'id'
        ? 'Sebagian pasangan konsep dan fungsinya belum selaras. Cocokkan tiap kata kunci dengan perilaku pastinya.'
        : 'Some syntax items were paired with the wrong behavior. Match each keyword to its exact role.';
    }
    case 'type_code': {
      const expected = question.acceptedAnswers[0] ?? '';
      return locale === 'id'
        ? `Sintaks yang diketik belum sesuai. Contoh jawaban yang tepat adalah: ${expected}`
        : `The typed code does not match the expected syntax. Valid answer: ${expected}`;
    }
    case 'predict_output': {
      return locale === 'id'
        ? `Output yang dipilih belum cocok dengan eksekusi kode. Hasil konsol yang tepat adalah: ${question.correctAnswer}`
        : `The chosen output does not match code execution. Exact console output: ${question.correctAnswer}`;
    }
    case 'multi_select': {
      return locale === 'id'
        ? 'Pastikan kamu mencentang semua pernyataan yang benar dan tidak memilih opsi jebakan.'
        : 'Make sure every valid statement is checked and no distractor option is selected.';
    }
    case 'true_false': {
      const label = question.correctBoolean
        ? locale === 'id'
          ? 'Benar'
          : 'True'
        : locale === 'id'
        ? 'Salah'
        : 'False';
      return locale === 'id'
        ? `Pernyataan tersebut bernilai ${label}. Periksa kembali aturan sintaks atau perilakunya.`
        : `That statement is ${label}. Review the exact language rule or runtime behavior.`;
    }
  }
}

export interface CourseMetaProgress {
  completedLessons: number;
  totalLessons: number;
  percent: number;
  earnedStars: number;
  maxStars: number;
  unlockedUnits: number;
  totalUnits: number;
}

export function getCourseMetaProgress(
  meta: CourseMeta,
  completedLessonIds: string[],
  lessonStars: Record<string, number> | undefined
): CourseMetaProgress {
  const completedSet = new Set(completedLessonIds);
  const flatIds = meta.unitLessonIds.flat();
  const totalLessons = flatIds.length;
  const completedLessons = flatIds.filter((id) => completedSet.has(id)).length;
  const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const stars = getCourseStars(meta.unitLessonIds, lessonStars);

  let unlockedUnits = 0;
  for (let idx = 0; idx < meta.unitLessonIds.length; idx += 1) {
    if (idx === 0) {
      unlockedUnits += 1;
    } else {
      const allPrevDone = meta.unitLessonIds
        .slice(0, idx)
        .every((uLessons) => uLessons.every((id) => completedSet.has(id)));
      if (allPrevDone) unlockedUnits += 1;
    }
  }

  return {
    completedLessons,
    totalLessons,
    percent,
    earnedStars: stars.earned,
    maxStars: stars.max,
    unlockedUnits,
    totalUnits: meta.unitLessonIds.length,
  };
}

export interface CourseProgressSummary {
  completedLessons: number;
  totalLessons: number;
  percent: number;
  nextUnit: Unit | null;
  nextLesson: Lesson | null;
}

export function getCourseProgressSummary(
  course: Course,
  completedLessonIds: string[]
): CourseProgressSummary {
  const completedSet = new Set(completedLessonIds);
  let totalLessons = 0;
  let completedLessons = 0;
  let nextUnit: Unit | null = null;
  let nextLesson: Lesson | null = null;

  for (const unit of course.units) {
    for (const lesson of unit.lessons) {
      totalLessons += 1;
      if (completedSet.has(lesson.id)) {
        completedLessons += 1;
      } else if (!nextLesson) {
        nextUnit = unit;
        nextLesson = lesson;
      }
    }
  }

  if (!nextLesson && course.units.length > 0 && course.units[0].lessons.length > 0) {
    nextUnit = course.units[0];
    nextLesson = course.units[0].lessons[0];
  }

  const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
  return {
    completedLessons,
    totalLessons,
    percent,
    nextUnit,
    nextLesson,
  };
}

export type LessonNodeStatus = 'completed' | 'active' | 'locked';

export function getLessonTotalParts(
  lesson: Pick<Lesson, 'isCheckpoint' | 'isFinalBoss' | 'totalParts'>
): number {
  if (
    typeof lesson.totalParts === 'number' &&
    Number.isFinite(lesson.totalParts) &&
    lesson.totalParts >= 1
  ) {
    return Math.min(5, Math.floor(lesson.totalParts));
  }
  return lesson.isCheckpoint || lesson.isFinalBoss
    ? DEFAULT_MILESTONE_LESSON_PARTS
    : DEFAULT_REGULAR_LESSON_PARTS;
}

export function getLessonCompletedParts(
  lesson: Pick<Lesson, 'id' | 'isCheckpoint' | 'isFinalBoss' | 'totalParts'>,
  completedLessonIds: readonly string[],
  lessonPartsCompleted?: Record<string, number>
): number {
  const total = getLessonTotalParts(lesson);
  if (completedLessonIds.includes(lesson.id)) {
    return total;
  }
  const raw = lessonPartsCompleted?.[lesson.id];
  if (typeof raw !== 'number' || !Number.isFinite(raw) || raw <= 0) {
    return 0;
  }
  return Math.min(total, Math.floor(raw));
}

export function getNextLessonPartNumber(
  lesson: Pick<Lesson, 'id' | 'isCheckpoint' | 'isFinalBoss' | 'totalParts'>,
  completedLessonIds: readonly string[],
  lessonPartsCompleted?: Record<string, number>
): number {
  const total = getLessonTotalParts(lesson);
  if (completedLessonIds.includes(lesson.id)) {
    return 1;
  }
  const done = getLessonCompletedParts(lesson, completedLessonIds, lessonPartsCompleted);
  return Math.min(total, done + 1);
}

export function getLessonPartProgressRatio(
  lesson: Pick<Lesson, 'id' | 'isCheckpoint' | 'isFinalBoss' | 'totalParts'>,
  completedLessonIds: readonly string[],
  lessonPartsCompleted?: Record<string, number>
): number {
  const total = getLessonTotalParts(lesson);
  const done = getLessonCompletedParts(lesson, completedLessonIds, lessonPartsCompleted);
  return total > 0 ? Math.max(0, Math.min(1, done / total)) : 0;
}

/**
 * Returns the distinct, non-repetitive question list for a given 1-based partNumber.
 * Prefers prebuilt `lesson.partQuestions[partIndex]`, and gracefully falls back to
 * deterministic rotating slices of `lesson.questions` for legacy overrides.
 */
export function getLessonPartQuestions(lesson: Lesson, partNumber: number): Question[] {
  const total = getLessonTotalParts(lesson);
  const clampedPart = Math.max(1, Math.min(total, Math.floor(partNumber)));
  const partIdx = clampedPart - 1;

  if (
    Array.isArray(lesson.partQuestions) &&
    lesson.partQuestions[partIdx] &&
    lesson.partQuestions[partIdx].length > 0
  ) {
    return lesson.partQuestions[partIdx];
  }

  const all = lesson.questions;
  if (all.length <= 4) {
    return all;
  }

  const perPart = Math.max(3, Math.ceil(all.length / total));
  const start = (partIdx * perPart) % all.length;
  const sliced: Question[] = [];
  for (let i = 0; i < Math.min(perPart, all.length); i += 1) {
    sliced.push(all[(start + i) % all.length]);
  }
  return sliced;
}

export interface LessonPartCompletionResult {
  nextCompletedLessonIds: string[];
  nextLessonPartsCompleted: Record<string, number>;
  nextLessonStars: Record<string, number>;
  completedWholeLesson: boolean;
  newCompletedParts: number;
  totalParts: number;
}

/**
 * Advances multi-part progress for a lesson. Only marks the node complete in
 * `completedLessonIds` and unlocks the next node once all parts (3/3 or 2/2) finish.
 */
export function applyLessonPartCompletion(
  progress: Pick<UserProgress, 'completedLessonIds' | 'lessonPartsCompleted' | 'lessonStars'>,
  lesson: Pick<Lesson, 'id' | 'isCheckpoint' | 'isFinalBoss' | 'totalParts'>,
  partNumber: number,
  starsEarned: 1 | 2 | 3,
  isRefillMode: boolean
): LessonPartCompletionResult {
  const totalParts = getLessonTotalParts(lesson);
  const safePartsMap =
    progress.lessonPartsCompleted && typeof progress.lessonPartsCompleted === 'object'
      ? progress.lessonPartsCompleted
      : {};

  if (isRefillMode) {
    const existingDone = getLessonCompletedParts(
      lesson,
      progress.completedLessonIds,
      safePartsMap
    );
    return {
      nextCompletedLessonIds: progress.completedLessonIds,
      nextLessonPartsCompleted: safePartsMap,
      nextLessonStars: progress.lessonStars,
      completedWholeLesson: progress.completedLessonIds.includes(lesson.id),
      newCompletedParts: existingDone,
      totalParts,
    };
  }

  const prevDone = getLessonCompletedParts(lesson, progress.completedLessonIds, safePartsMap);
  const clampedPart = Math.max(1, Math.min(totalParts, Math.floor(partNumber)));
  const newCompletedParts = Math.min(totalParts, Math.max(prevDone, clampedPart));
  const completedWholeLesson = newCompletedParts >= totalParts;

  const nextLessonPartsCompleted: Record<string, number> = {
    ...safePartsMap,
    [lesson.id]: newCompletedParts,
  };

  const nextCompletedLessonIds = completedWholeLesson
    ? Array.from(new Set([...progress.completedLessonIds, lesson.id]))
    : progress.completedLessonIds;

  const nextLessonStars = completedWholeLesson
    ? mergeLessonStars(progress.lessonStars, lesson.id, starsEarned)
    : progress.lessonStars;

  return {
    nextCompletedLessonIds,
    nextLessonPartsCompleted,
    nextLessonStars,
    completedWholeLesson,
    newCompletedParts,
    totalParts,
  };
}

export function getLessonNodeStatus(
  course: Course,
  lessonId: string,
  completedLessonIds: string[]
): LessonNodeStatus {
  const completedSet = new Set(completedLessonIds);
  if (completedSet.has(lessonId)) return 'completed';

  const orderedLessonIds = course.units.flatMap((u) => u.lessons.map((l) => l.id));
  const firstIncompleteId = orderedLessonIds.find((id) => !completedSet.has(id));
  return firstIncompleteId === lessonId ? 'active' : 'locked';
}

export interface UnitProgressInfo {
  completed: number;
  total: number;
  percent: number;
}

export function getUnitProgress(
  unit: Unit,
  completedLessonIds: string[]
): UnitProgressInfo {
  const completedSet = new Set(completedLessonIds);
  const total = unit.lessons.length;
  const completed = unit.lessons.filter((l) => completedSet.has(l.id)).length;
  const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
  return { completed, total, percent };
}

export function isUnitUnlocked(
  course: Course,
  unitIndex: number,
  completedLessonIds: string[]
): boolean {
  if (unitIndex <= 0) return true;
  const completedSet = new Set(completedLessonIds);
  for (let i = 0; i < unitIndex; i += 1) {
    const prevUnit = course.units[i];
    if (!prevUnit) continue;
    const allPrevDone = prevUnit.lessons.every((lesson) => completedSet.has(lesson.id));
    if (!allPrevDone) return false;
  }
  return true;
}

export function recordRecentCourse(
  recentCourseIds: string[] | undefined,
  courseId: string
): string[] {
  const current = Array.isArray(recentCourseIds) ? recentCourseIds : [];
  return [courseId, ...current.filter((id) => id !== courseId)].slice(0, 5);
}

export function validateProgressBackup(raw: unknown): {
  valid: boolean;
  progress?: UserProgress;
  error?: string;
} {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { valid: false, error: 'Root payload must be a JSON object.' };
  }

  const obj = raw as Record<string, unknown>;
  const rawPoints =
    typeof obj.points === 'number' && obj.points >= 0
      ? obj.points
      : typeof obj.gems === 'number' && obj.gems >= 0
      ? obj.gems
      : null;

  if (
    typeof obj.xp !== 'number' ||
    obj.xp < 0 ||
    typeof obj.streak !== 'number' ||
    obj.streak < 0 ||
    typeof obj.hearts !== 'number' ||
    obj.hearts < 0 ||
    rawPoints === null ||
    !Array.isArray(obj.completedLessonIds) ||
    !obj.completedLessonIds.every((id) => typeof id === 'string')
  ) {
    return { valid: false, error: 'Missing or invalid progress numeric fields.' };
  }

  const defaults = createInitialProgress();
  const rawSettings =
    obj.settings && typeof obj.settings === 'object'
      ? (obj.settings as Record<string, unknown>)
      : {};

  const presetId =
    typeof rawSettings.themePresetId === 'string' &&
    ALL_THEME_PRESETS.some((p) => p.id === rawSettings.themePresetId)
      ? rawSettings.themePresetId
      : defaults.settings.themePresetId;

  const languagePreference: LanguagePreference =
    rawSettings.languagePreference === 'auto' ||
    rawSettings.languagePreference === 'id' ||
    rawSettings.languagePreference === 'en'
      ? rawSettings.languagePreference
      : rawSettings.locale === 'en'
      ? 'en'
      : rawSettings.locale === 'id'
      ? 'id'
      : 'auto';
  const locale = resolveAppLocale(languagePreference);
  const uiFont = isValidUiFontId(rawSettings.uiFont) ? rawSettings.uiFont : DEFAULT_UI_FONT;
  const notificationsEnabled =
    typeof rawSettings.notificationsEnabled === 'boolean'
      ? rawSettings.notificationsEnabled
      : false;
  const reminderTime = parseTimeHHMM(
    typeof rawSettings.reminderTime === 'string' ? rawSettings.reminderTime : undefined
  ).normalized;
  const codeFontSize =
    rawSettings.codeFontSize === 'small' ||
    rawSettings.codeFontSize === 'medium' ||
    rawSettings.codeFontSize === 'large' ||
    rawSettings.codeFontSize === 'system'
      ? rawSettings.codeFontSize
      : 'medium';
  const dailyGoalMinutes =
    rawSettings.dailyGoalMinutes === 5 ||
    rawSettings.dailyGoalMinutes === 10 ||
    rawSettings.dailyGoalMinutes === 15
      ? rawSettings.dailyGoalMinutes
      : 10;
  const sfxVolume =
    typeof rawSettings.sfxVolume === 'number' && Number.isFinite(rawSettings.sfxVolume)
      ? Math.max(0, Math.min(100, Math.round(rawSettings.sfxVolume)))
      : 70;

  const hearts = Math.min(MAX_HEARTS, Math.max(0, Math.floor(obj.hearts)));
  const clues =
    typeof obj.clues === 'number' && Number.isFinite(obj.clues) && obj.clues >= 0
      ? Math.floor(obj.clues)
      : MAX_FREE_CLUES;

  const lastHeartRegenAt =
    hearts >= MAX_HEARTS
      ? null
      : typeof obj.lastHeartRegenAt === 'number' &&
        Number.isFinite(obj.lastHeartRegenAt) &&
        obj.lastHeartRegenAt > 0
      ? obj.lastHeartRegenAt
      : typeof obj.heartsDepletedAt === 'number' &&
        Number.isFinite(obj.heartsDepletedAt) &&
        obj.heartsDepletedAt > 0
      ? obj.heartsDepletedAt
      : null;

  const heartsDepletedAt =
    typeof obj.heartsDepletedAt === 'number' &&
    Number.isFinite(obj.heartsDepletedAt) &&
    obj.heartsDepletedAt > 0 &&
    hearts <= 0
      ? obj.heartsDepletedAt
      : null;

  const cluesDepletedAt =
    typeof obj.cluesDepletedAt === 'number' &&
    Number.isFinite(obj.cluesDepletedAt) &&
    obj.cluesDepletedAt > 0 &&
    clues <= 0
      ? obj.cluesDepletedAt
      : null;

  const pointsVal = Math.floor(rawPoints);

  const rawProfile =
    obj.profile && typeof obj.profile === 'object' && !Array.isArray(obj.profile)
      ? (obj.profile as Record<string, unknown>)
      : {};
  const displayName =
    typeof rawProfile.displayName === 'string' && rawProfile.displayName.trim().length > 0
      ? rawProfile.displayName.trim().slice(0, 32)
      : defaults.profile.displayName;
  const username =
    typeof rawProfile.username === 'string' && rawProfile.username.trim().length > 0
      ? rawProfile.username.trim().replace(/^@+/, '').slice(0, 20)
      : generateUsernameFromName(displayName);
  const goal =
    rawProfile.goal === 'school' ||
    rawProfile.goal === 'career' ||
    rawProfile.goal === 'projects' ||
    rawProfile.goal === 'hobby'
      ? rawProfile.goal
      : defaults.profile.goal;
  const skillLevel =
    rawProfile.skillLevel === 'beginner' ||
    rawProfile.skillLevel === 'basic' ||
    rawProfile.skillLevel === 'intermediate' ||
    rawProfile.skillLevel === 'advanced'
      ? rawProfile.skillLevel
      : defaults.profile.skillLevel;
  const joinedAt =
    typeof rawProfile.joinedAt === 'string' && rawProfile.joinedAt.length >= 8
      ? rawProfile.joinedAt
      : defaults.profile.joinedAt;
  const avatar = clampAvatarConfig(
    rawProfile.avatar && typeof rawProfile.avatar === 'object'
      ? (rawProfile.avatar as Partial<UserProgress['profile']['avatar']>)
      : undefined
  );

  const rawLeague =
    obj.league && typeof obj.league === 'object' && !Array.isArray(obj.league)
      ? (obj.league as Record<string, unknown>)
      : {};
  const leagueTier =
    typeof rawLeague.tier === 'string' &&
    (LEAGUE_ORDER as readonly string[]).includes(rawLeague.tier)
      ? (rawLeague.tier as (typeof LEAGUE_ORDER)[number])
      : 'bronze';
  const leagueJoined = typeof rawLeague.joined === 'boolean' ? rawLeague.joined : false;
  const leagueWeekKey =
    typeof rawLeague.weekKey === 'string' && rawLeague.weekKey.trim().length > 0
      ? rawLeague.weekKey
      : getLocalWeekKey();
  const leagueLastWeekId =
    typeof rawLeague.lastLeagueWeekId === 'string' && rawLeague.lastLeagueWeekId.trim().length > 0
      ? rawLeague.lastLeagueWeekId
      : leagueWeekKey;
  const leagueWeeklyXp =
    typeof rawLeague.weeklyXp === 'number' && Number.isFinite(rawLeague.weeklyXp) && rawLeague.weeklyXp >= 0
      ? Math.floor(rawLeague.weeklyXp)
      : 0;
  const rawBanner =
    rawLeague.pendingRolloverBanner &&
    typeof rawLeague.pendingRolloverBanner === 'object' &&
    !Array.isArray(rawLeague.pendingRolloverBanner)
      ? (rawLeague.pendingRolloverBanner as Record<string, unknown>)
      : null;
  const leaguePendingBanner =
    rawBanner &&
    typeof rawBanner.fromWeekId === 'string' &&
    typeof rawBanner.toWeekId === 'string' &&
    typeof rawBanner.previousTier === 'string' &&
    (LEAGUE_ORDER as readonly string[]).includes(rawBanner.previousTier) &&
    typeof rawBanner.nextTier === 'string' &&
    (LEAGUE_ORDER as readonly string[]).includes(rawBanner.nextTier) &&
    (rawBanner.outcome === 'promoted' ||
      rawBanner.outcome === 'stayed' ||
      rawBanner.outcome === 'demoted') &&
    typeof rawBanner.finalRank === 'number' &&
    typeof rawBanner.previousWeeklyXp === 'number'
      ? {
          fromWeekId: rawBanner.fromWeekId,
          toWeekId: rawBanner.toWeekId,
          previousTier: rawBanner.previousTier as (typeof LEAGUE_ORDER)[number],
          nextTier: rawBanner.nextTier as (typeof LEAGUE_ORDER)[number],
          outcome: rawBanner.outcome as 'promoted' | 'stayed' | 'demoted',
          finalRank: Math.max(1, Math.floor(rawBanner.finalRank)),
          previousWeeklyXp: Math.max(0, Math.floor(rawBanner.previousWeeklyXp)),
        }
      : null;

  return {
    valid: true,
    progress: {
      schemaVersion: 5,
      xp: Math.floor(obj.xp),
      streak: Math.floor(obj.streak),
      lastStudyDate: typeof obj.lastStudyDate === 'string' ? obj.lastStudyDate : null,
      hearts,
      maxHearts: MAX_HEARTS,
      clues,
      maxFreeClues: MAX_FREE_CLUES,
      lastHeartRegenAt,
      heartsDepletedAt,
      cluesDepletedAt,
      points: pointsVal,
      gems: pointsVal,
      activeCourseId:
        typeof obj.activeCourseId === 'string' ? obj.activeCourseId : defaults.activeCourseId,
      completedLessonIds: Array.from(new Set(obj.completedLessonIds as string[])),
      lessonPartsCompleted:
        obj.lessonPartsCompleted &&
        typeof obj.lessonPartsCompleted === 'object' &&
        !Array.isArray(obj.lessonPartsCompleted)
          ? Object.fromEntries(
              Object.entries(obj.lessonPartsCompleted as Record<string, unknown>)
                .filter(
                  ([k, v]) =>
                    typeof k === 'string' &&
                    typeof v === 'number' &&
                    Number.isFinite(v) &&
                    v >= 0
                )
                .map(([k, v]) => [k, Math.min(5, Math.max(0, Math.floor(v as number)))])
            )
          : {},
      lessonStars:
        obj.lessonStars && typeof obj.lessonStars === 'object' && !Array.isArray(obj.lessonStars)
          ? Object.fromEntries(
              Object.entries(obj.lessonStars as Record<string, unknown>)
                .filter(
                  ([k, v]) =>
                    typeof k === 'string' &&
                    typeof v === 'number' &&
                    Number.isFinite(v) &&
                    v >= 1
                )
                .map(([k, v]) => [k, Math.min(3, Math.max(1, Math.floor(v as number)))])
            )
          : {},
      claimedChestUnitIds: Array.isArray(obj.claimedChestUnitIds)
        ? Array.from(
            new Set(
              (obj.claimedChestUnitIds as unknown[]).filter(
                (id): id is string => typeof id === 'string'
              )
            )
          )
        : [],
      claimedAchievementIds: Array.isArray(obj.claimedAchievementIds)
        ? Array.from(
            new Set(
              (obj.claimedAchievementIds as unknown[]).filter(
                (id): id is string => typeof id === 'string'
              )
            )
          )
        : [],
      missionStats: (() => {
        const rawStats =
          obj.missionStats && typeof obj.missionStats === 'object' && !Array.isArray(obj.missionStats)
            ? (obj.missionStats as Record<string, unknown>)
            : {};
        const safeCount = (v: unknown) =>
          typeof v === 'number' && Number.isFinite(v) && v >= 0 ? Math.floor(v) : 0;
        return {
          perfectLessons: safeCount(rawStats.perfectLessons),
          noClueLessons: safeCount(rawStats.noClueLessons),
          cheatSheetsRead: safeCount(rawStats.cheatSheetsRead),
          sandboxRuns: safeCount(rawStats.sandboxRuns),
          dailyGoalStreak: safeCount(rawStats.dailyGoalStreak),
          lastDailyGoalDate:
            typeof rawStats.lastDailyGoalDate === 'string' ? rawStats.lastDailyGoalDate : null,
          todayLessonsCount: safeCount(rawStats.todayLessonsCount),
          todayDateKey:
            typeof rawStats.todayDateKey === 'string' ? rawStats.todayDateKey : null,
        };
      })(),
      recentCourseIds: Array.isArray(obj.recentCourseIds)
        ? Array.from(
            new Set((obj.recentCourseIds as unknown[]).filter((id): id is string => typeof id === 'string'))
          ).slice(0, 5)
        : [],
      ...(typeof obj.devicePlayerId === 'string' &&
      /^[a-zA-Z0-9_-]{8,64}$/.test(obj.devicePlayerId.trim())
        ? { devicePlayerId: obj.devicePlayerId.trim() }
        : {}),
      ...(Array.isArray(obj.claimedRedeemCodes)
        ? {
            claimedRedeemCodes: Array.from(
              new Set(
                (obj.claimedRedeemCodes as unknown[])
                  .filter((c): c is string => typeof c === 'string' && c.trim().length > 0)
                  .map((c) => c.trim().toUpperCase())
              )
            ).slice(0, 500),
          }
        : {}),
      contentVersion: typeof obj.contentVersion === 'number' ? Math.max(1, obj.contentVersion) : 1,
      bestCombo:
        typeof obj.bestCombo === 'number' && Number.isFinite(obj.bestCombo) && obj.bestCombo >= 0
          ? Math.floor(obj.bestCombo)
          : 0,
      profile: {
        displayName,
        username,
        goal,
        skillLevel,
        joinedAt,
        avatar,
      },
      league: {
        tier: leagueTier,
        joined: leagueJoined,
        weekKey: leagueWeekKey,
        lastLeagueWeekId: leagueLastWeekId,
        weeklyXp: leagueWeeklyXp,
        pendingRolloverBanner: leaguePendingBanner,
      },
      settings: {
        themePresetId: presetId,
        locale,
        languagePreference,
        uiFont,
        notificationsEnabled,
        reminderTime,
        soundEnabled:
          typeof rawSettings.soundEnabled === 'boolean' ? rawSettings.soundEnabled : true,
        bittyVoiceEnabled:
          typeof rawSettings.bittyVoiceEnabled === 'boolean'
            ? rawSettings.bittyVoiceEnabled
            : true,
        sfxVolume,
        hapticsEnabled:
          typeof rawSettings.hapticsEnabled === 'boolean' ? rawSettings.hapticsEnabled : true,
        animationsEnabled:
          typeof rawSettings.animationsEnabled === 'boolean'
            ? rawSettings.animationsEnabled
            : true,
        motivationalMessagesEnabled:
          typeof rawSettings.motivationalMessagesEnabled === 'boolean'
            ? rawSettings.motivationalMessagesEnabled
            : true,
        bittyPersonality: sanitizeBittyPersonality(rawSettings.bittyPersonality),
        codeFontSize,
        dailyGoalMinutes,
      },
    },
  };
}
