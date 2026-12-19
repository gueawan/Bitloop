import {
  AvatarConfig,
  AvatarGender,
  CourseMeta,
  LeagueRolloverBanner,
  LeagueState,
  LeagueTierId,
  RealLeaguePlayer,
  RemoteLeaguesDataset,
  RemoteLeagueTierConfig,
  UserProfile,
  UserProgress,
} from '../models/types';
import { getLocalDateKey } from './timeLocale';

export const LEAGUE_ORDER: readonly LeagueTierId[] = [
  'bronze',
  'silver',
  'gold',
  'sapphire',
  'diamond',
] as const;

export interface LeagueTierMeta {
  id: LeagueTierId;
  index: number;
  baseWeeklyXp: number;
  xpSpread: number;
}

export const LEAGUE_TIERS: readonly LeagueTierMeta[] = [
  { id: 'bronze', index: 0, baseWeeklyXp: 40, xpSpread: 220 },
  { id: 'silver', index: 1, baseWeeklyXp: 110, xpSpread: 340 },
  { id: 'gold', index: 2, baseWeeklyXp: 210, xpSpread: 480 },
  { id: 'sapphire', index: 3, baseWeeklyXp: 340, xpSpread: 620 },
  { id: 'diamond', index: 4, baseWeeklyXp: 520, xpSpread: 820 },
] as const;

export const PROMOTION_TOP_COUNT = 5;
export const DEMOTION_BOTTOM_COUNT = 3;

export const AVATAR_OPTION_LIMITS = {
  bgIndex: 8,
  skinIndex: 6,
  expression: 6,
  hairStyle: 8,
  hairColor: 7,
  accessory: 8,
  outfitStyle: 4,
  shirtIndex: 8,
} as const;

export const DEFAULT_AVATAR_CONFIG: AvatarConfig = {
  gender: 'male',
  bgIndex: 0,
  skinIndex: 1,
  expression: 0,
  hairStyle: 1,
  hairColor: 0,
  accessory: 0,
  outfitStyle: 0,
  shirtIndex: 0,
};

export function clampAvatarConfig(raw: Partial<AvatarConfig> | null | undefined): AvatarConfig {
  const safeInt = (val: unknown, fallback: number, maxExclusive: number): number => {
    if (typeof val !== 'number' || !Number.isFinite(val)) return fallback;
    const n = Math.floor(val);
    if (n < 0) return 0;
    if (n >= maxExclusive) return maxExclusive - 1;
    return n;
  };

  const gender: AvatarGender = raw?.gender === 'female' ? 'female' : 'male';

  return {
    gender,
    bgIndex: safeInt(raw?.bgIndex, DEFAULT_AVATAR_CONFIG.bgIndex, AVATAR_OPTION_LIMITS.bgIndex),
    skinIndex: safeInt(
      raw?.skinIndex,
      DEFAULT_AVATAR_CONFIG.skinIndex,
      AVATAR_OPTION_LIMITS.skinIndex
    ),
    expression: safeInt(
      raw?.expression,
      DEFAULT_AVATAR_CONFIG.expression,
      AVATAR_OPTION_LIMITS.expression
    ),
    hairStyle: safeInt(
      raw?.hairStyle,
      DEFAULT_AVATAR_CONFIG.hairStyle,
      AVATAR_OPTION_LIMITS.hairStyle
    ),
    hairColor: safeInt(
      raw?.hairColor,
      DEFAULT_AVATAR_CONFIG.hairColor,
      AVATAR_OPTION_LIMITS.hairColor
    ),
    accessory: safeInt(
      raw?.accessory,
      DEFAULT_AVATAR_CONFIG.accessory,
      AVATAR_OPTION_LIMITS.accessory
    ),
    outfitStyle: safeInt(
      raw?.outfitStyle,
      DEFAULT_AVATAR_CONFIG.outfitStyle,
      AVATAR_OPTION_LIMITS.outfitStyle
    ),
    shirtIndex: safeInt(
      raw?.shirtIndex,
      DEFAULT_AVATAR_CONFIG.shirtIndex,
      AVATAR_OPTION_LIMITS.shirtIndex
    ),
  };
}

/**
 * Generates a fresh randomized AvatarConfig across all customization categories.
 * Optionally preserves the current gender if specified.
 */
export function randomizeAvatarConfig(
  gender?: AvatarGender,
  randomFn: () => number = Math.random
): AvatarConfig {
  const pick = (maxExclusive: number) =>
    Math.min(maxExclusive - 1, Math.max(0, Math.floor(randomFn() * maxExclusive)));
  const resolvedGender: AvatarGender = gender ?? (randomFn() < 0.5 ? 'male' : 'female');

  return {
    gender: resolvedGender,
    bgIndex: pick(AVATAR_OPTION_LIMITS.bgIndex),
    skinIndex: pick(AVATAR_OPTION_LIMITS.skinIndex),
    expression: pick(AVATAR_OPTION_LIMITS.expression),
    hairStyle: pick(AVATAR_OPTION_LIMITS.hairStyle),
    hairColor: pick(AVATAR_OPTION_LIMITS.hairColor),
    accessory: pick(AVATAR_OPTION_LIMITS.accessory),
    outfitStyle: pick(AVATAR_OPTION_LIMITS.outfitStyle),
    shirtIndex: pick(AVATAR_OPTION_LIMITS.shirtIndex),
  };
}

export function generateUsernameFromName(displayName: string): string {
  const cleaned = displayName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9_]+/g, '')
    .slice(0, 18);
  return cleaned.length >= 2 ? cleaned : 'coder';
}

export function sanitizeUsernameInput(raw: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/^@+/, '')
    .replace(/[^a-z0-9_]+/g, '')
    .slice(0, 20);
  return cleaned;
}

export function createDefaultProfile(now: Date = new Date()): UserProfile {
  return {
    displayName: 'Coder',
    username: 'coder',
    goal: 'projects',
    skillLevel: 'beginner',
    joinedAt: getLocalDateKey(now),
    avatar: { ...DEFAULT_AVATAR_CONFIG },
  };
}

/**
 * Returns a local ISO week key such as "2026-W51" (Monday-start week).
 */
export function getLocalWeekKey(now: Date = new Date()): string {
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  // Thursday in current week decides the ISO week year
  const dayNum = (date.getDay() + 6) % 7; // Mon=0 ... Sun=6
  date.setDate(date.getDate() - dayNum + 3);
  const firstThursday = new Date(date.getFullYear(), 0, 4);
  const firstDayNum = (firstThursday.getDay() + 6) % 7;
  firstThursday.setDate(firstThursday.getDate() - firstDayNum + 3);
  const weekNo =
    1 + Math.round((date.getTime() - firstThursday.getTime()) / (7 * 24 * 60 * 60 * 1000));
  return `${date.getFullYear()}-W${String(weekNo).padStart(2, '0')}`;
}

export function createDefaultLeagueState(now: Date = new Date()): LeagueState {
  const weekKey = getLocalWeekKey(now);
  return {
    tier: 'bronze',
    joined: false,
    weekKey,
    lastLeagueWeekId: weekKey,
    weeklyXp: 0,
    pendingRolloverBanner: null,
  };
}

export interface WeekCountdown {
  days: number;
  hours: number;
  minutes: number;
}

/**
 * Computes time left until a remote `endsAt` ISO timestamp (if valid & in the future)
 * or falls back to the end of the current local week (next Monday 00:00).
 */
export function getWeekCountdown(
  now: Date = new Date(),
  endsAtIso?: string | null
): WeekCountdown {
  let targetMs: number | null = null;
  if (typeof endsAtIso === 'string' && endsAtIso.trim().length > 0) {
    const parsed = Date.parse(endsAtIso);
    if (Number.isFinite(parsed) && parsed > now.getTime()) {
      targetMs = parsed;
    }
  }

  if (targetMs === null) {
    const dayFromMonday = (now.getDay() + 6) % 7; // Mon=0 .. Sun=6
    const daysToNextMonday = 7 - dayFromMonday;
    const nextMonday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + daysToNextMonday,
      0,
      0,
      0,
      0
    );
    targetMs = nextMonday.getTime();
  }

  const diffMs = Math.max(0, targetMs - now.getTime());
  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return { days, hours, minutes };
}

export function getLeagueTierMeta(tier: LeagueTierId): LeagueTierMeta {
  return LEAGUE_TIERS.find((t) => t.id === tier) ?? LEAGUE_TIERS[0];
}

export function deterministicHash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Deterministically derives a rich geometric AvatarConfig from a remote `avatarSeed` string.
 */
export function avatarConfigFromSeed(seed: string): AvatarConfig {
  const h = deterministicHash(seed || 'bitloop');
  const h2 = deterministicHash(`${seed || 'bitloop'}:style`);
  const lower = seed.toLowerCase();
  const gender: AvatarGender =
    lower.startsWith('f_') || lower.includes('female')
      ? 'female'
      : lower.startsWith('m_') || lower.includes('male')
      ? 'male'
      : h % 2 === 0
      ? 'male'
      : 'female';

  return {
    gender,
    bgIndex: h % AVATAR_OPTION_LIMITS.bgIndex,
    skinIndex: (h >>> 3) % AVATAR_OPTION_LIMITS.skinIndex,
    expression: h2 % AVATAR_OPTION_LIMITS.expression,
    hairStyle: (h >>> 6) % AVATAR_OPTION_LIMITS.hairStyle,
    hairColor: (h2 >>> 3) % AVATAR_OPTION_LIMITS.hairColor,
    accessory: (h >>> 9) % AVATAR_OPTION_LIMITS.accessory,
    outfitStyle: (h2 >>> 6) % AVATAR_OPTION_LIMITS.outfitStyle,
    shirtIndex: (h >>> 12) % AVATAR_OPTION_LIMITS.shirtIndex,
  };
}

export type LeaderboardZone = 'promotion' | 'safe' | 'demotion';

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  username: string;
  avatar: AvatarConfig;
  avatarUrl?: string;
  weeklyXp: number;
  streak: number;
  isCurrentUser: boolean;
  zone: LeaderboardZone;
}

export function getZoneForRank(
  rank: number,
  tier: LeagueTierId,
  total: number,
  promotionTop = PROMOTION_TOP_COUNT,
  demotionBottom = DEMOTION_BOTTOM_COUNT
): LeaderboardZone {
  const canPromote = tier !== 'diamond' && promotionTop > 0;
  const canDemote = tier !== 'bronze' && demotionBottom > 0;
  if (canPromote && rank <= promotionTop) return 'promotion';
  if (canDemote && rank > total - demotionBottom) return 'demotion';
  return 'safe';
}

export function getTierThresholds(
  tier: LeagueTierId,
  remoteDataset?: RemoteLeaguesDataset | null
): { promotionTop: number; demotionBottom: number } {
  const remoteTier: RemoteLeagueTierConfig | undefined = remoteDataset?.tiers?.[tier];
  const promotionTop =
    tier === 'diamond'
      ? 0
      : typeof remoteTier?.promotionTop === 'number' && remoteTier.promotionTop >= 0
      ? remoteTier.promotionTop
      : PROMOTION_TOP_COUNT;
  const demotionBottom =
    tier === 'bronze'
      ? 0
      : typeof remoteTier?.demotionBottom === 'number' && remoteTier.demotionBottom >= 0
      ? remoteTier.demotionBottom
      : DEMOTION_BOTTOM_COUNT;
  return { promotionTop, demotionBottom };
}

/**
 * Returns true strictly when official GitHub `leagues.json` standings exist for the given tier.
 * Zero fake or simulated fallback players are ever generated.
 */
export function hasOfficialLeagueStandings(
  remoteDataset: RemoteLeaguesDataset | null | undefined,
  tier: LeagueTierId
): boolean {
  if (!remoteDataset || remoteDataset.source !== 'github') return false;
  const remoteTier = remoteDataset.tiers?.[tier];
  return Boolean(remoteTier && Array.isArray(remoteTier.rivals) && remoteTier.rivals.length > 0);
}

/**
 * Builds the weekly leaderboard strictly from official GitHub-synced participants
 * (`leagues.json`) merged with the current user's own real local profile & Weekly XP.
 * Returns an empty array when no official GitHub standings are available.
 */
export function buildWeeklyLeaderboard(
  league: LeagueState,
  profile: UserProfile,
  remoteDataset?: RemoteLeaguesDataset | null,
  userStreak = 0
): LeaderboardEntry[] {
  if (!hasOfficialLeagueStandings(remoteDataset, league.tier)) {
    return [];
  }

  const remoteTier = remoteDataset!.tiers[league.tier];
  const { promotionTop, demotionBottom } = getTierThresholds(league.tier, remoteDataset);

  const rivals = remoteTier.rivals.map((rival) => {
    const seededAvatar = avatarConfigFromSeed(rival.avatarSeed);
    const mergedAvatar = rival.avatarConfig
      ? clampAvatarConfig({ ...seededAvatar, ...rival.avatarConfig })
      : seededAvatar;
    return {
      id: rival.id,
      name: rival.name,
      username: rival.username?.trim() || generateUsernameFromName(rival.name),
      avatar: mergedAvatar,
      avatarUrl: rival.avatarUrl,
      weeklyXp: Math.max(0, Math.floor(rival.xp)),
      streak:
        typeof rival.streak === 'number' && Number.isFinite(rival.streak) && rival.streak >= 0
          ? Math.floor(rival.streak)
          : 0,
      isCurrentUser: false,
    };
  });

  const userEntry = {
    id: 'current_user',
    name: profile.displayName.trim() || 'Coder',
    username: profile.username.trim() || 'coder',
    avatar: clampAvatarConfig(profile.avatar),
    avatarUrl: undefined,
    weeklyXp: Math.max(0, Math.floor(league.weeklyXp)),
    streak: Math.max(0, Math.floor(userStreak)),
    isCurrentUser: true,
  };

  const combined = [...rivals, userEntry].sort((a, b) => {
    if (b.weeklyXp !== a.weeklyXp) return b.weeklyXp - a.weeklyXp;
    if (a.isCurrentUser !== b.isCurrentUser) return a.isCurrentUser ? -1 : 1;
    return a.id.localeCompare(b.id);
  });

  return combined.map((entry, idx) => {
    const rank = idx + 1;
    return {
      ...entry,
      rank,
      zone: getZoneForRank(rank, league.tier, combined.length, promotionTop, demotionBottom),
    };
  });
}

export function parseCompactAvatarId(avatarId: string, fallbackSeed = 'bitloop'): AvatarConfig {
  const trimmed = avatarId.trim();
  const match = /^([mf]):(\d+):(\d+):(\d+):(\d+):(\d+):(\d+):(\d+):(\d+)$/.exec(trimmed);
  if (!match) {
    return avatarConfigFromSeed(trimmed || fallbackSeed);
  }
  return clampAvatarConfig({
    gender: match[1] === 'f' ? 'female' : 'male',
    bgIndex: Number(match[2]),
    skinIndex: Number(match[3]),
    expression: Number(match[4]),
    hairStyle: Number(match[5]),
    hairColor: Number(match[6]),
    accessory: Number(match[7]),
    outfitStyle: Number(match[8]),
    shirtIndex: Number(match[9]),
  });
}

/**
 * Builds the weekly Top 15 leaderboard strictly from real Firebase multiplayer players.
 * Zero fake/bot players are ever fabricated.
 */
export function buildRealWeeklyLeaderboard(
  players: readonly RealLeaguePlayer[],
  myPlayerId: string,
  tier: LeagueTierId,
  remoteDataset?: RemoteLeaguesDataset | null
): LeaderboardEntry[] {
  if (!Array.isArray(players) || players.length === 0) {
    return [];
  }

  const { promotionTop, demotionBottom } = getTierThresholds(tier, remoteDataset);

  const sorted = [...players].sort((a, b) => {
    if (b.xp !== a.xp) return b.xp - a.xp;
    if (a.updatedAt !== b.updatedAt) return a.updatedAt - b.updatedAt;
    return a.playerId.localeCompare(b.playerId);
  });

  return sorted.map((player, idx) => {
    const rank = idx + 1;
    return {
      id: player.playerId,
      rank,
      name: player.name,
      username: player.username || generateUsernameFromName(player.name),
      avatar: parseCompactAvatarId(player.avatarId, player.playerId),
      weeklyXp: Math.max(0, Math.floor(player.xp)),
      streak: typeof player.streak === 'number' && player.streak >= 0 ? Math.floor(player.streak) : 0,
      isCurrentUser: Boolean(myPlayerId && player.playerId === myPlayerId),
      zone: getZoneForRank(rank, tier, sorted.length, promotionTop, demotionBottom),
    };
  });
}

/**
 * Rolls over weekly league progress whenever the active ISO week (`YYYY-Www`) advances beyond
 * the user's saved `lastLeagueWeekId` / `weekKey`.
 * Calculates Promotion / Stay / Demotion from the previous week's real standings (or legacy dataset),
 * resets `weeklyXp` to 0, and attaches a one-time weekly result banner for joined players.
 */
export function reconcileWeeklyLeagueRollover(
  league: LeagueState,
  profile: UserProfile,
  now: Date = new Date(),
  remoteDataset?: RemoteLeaguesDataset | null,
  realPlayers?: readonly RealLeaguePlayer[],
  myPlayerId?: string
): { league: LeagueState; changed: boolean } {
  const localWeekId = getLocalWeekKey(now);
  const remoteWeekId = remoteDataset?.weekId?.trim() || '';
  const targetWeekId =
    remoteWeekId && remoteWeekId > localWeekId ? remoteWeekId : localWeekId;
  const savedWeekId = league.lastLeagueWeekId?.trim() || league.weekKey;

  if (savedWeekId === targetWeekId) {
    if (league.lastLeagueWeekId !== targetWeekId || league.weekKey !== targetWeekId) {
      return {
        changed: true,
        league: {
          ...league,
          weekKey: targetWeekId,
          lastLeagueWeekId: targetWeekId,
        },
      };
    }
    return { league, changed: false };
  }

  let nextTier = league.tier;
  let banner: LeagueRolloverBanner | null = league.pendingRolloverBanner ?? null;

  const hasRealBoard = Boolean(realPlayers && realPlayers.length > 0 && myPlayerId);
  const hasLegacyBoard = !hasRealBoard && hasOfficialLeagueStandings(remoteDataset, league.tier);

  if (league.joined && (hasRealBoard || hasLegacyBoard)) {
    const board = hasRealBoard
      ? buildRealWeeklyLeaderboard(realPlayers!, myPlayerId!, league.tier, remoteDataset)
      : buildWeeklyLeaderboard(league, profile, remoteDataset);
    const userRow = board.find((e) => e.isCurrentUser);
    const currentIdx = LEAGUE_ORDER.indexOf(league.tier);
    let outcome: 'promoted' | 'stayed' | 'demoted' = 'stayed';

    if (userRow?.zone === 'promotion' && currentIdx < LEAGUE_ORDER.length - 1) {
      nextTier = LEAGUE_ORDER[currentIdx + 1];
      outcome = 'promoted';
    } else if (userRow?.zone === 'demotion' && currentIdx > 0) {
      nextTier = LEAGUE_ORDER[currentIdx - 1];
      outcome = 'demoted';
    }

    if (userRow || league.weeklyXp > 0) {
      banner = {
        fromWeekId: savedWeekId,
        toWeekId: targetWeekId,
        previousTier: league.tier,
        nextTier,
        outcome,
        finalRank: userRow?.rank ?? board.length + 1,
        previousWeeklyXp: league.weeklyXp,
      };
    }
  }

  return {
    changed: true,
    league: {
      ...league,
      tier: nextTier,
      weekKey: targetWeekId,
      lastLeagueWeekId: targetWeekId,
      weeklyXp: 0,
      pendingRolloverBanner: banner,
    },
  };
}

export type AchievementId =
  | 'first_step'
  | 'streak_5'
  | 'streak_7'
  | 'streak_30'
  | 'flawless_5'
  | 'code_sniper_15'
  | 'no_clue_10'
  | 'combo_15'
  | 'stars_15'
  | 'stars_50'
  | 'stars_150'
  | 'unit_master'
  | 'section_conqueror'
  | 'final_exam_grad'
  | 'polyglot_3'
  | 'polyglot_all_8'
  | 'daily_goal_7'
  | 'syntax_explorer_20'
  | 'sandbox_architect_15';

export interface AchievementProgress {
  id: AchievementId;
  current: number;
  target: number;
  unlocked: boolean;
  percent: number;
  pointBonus: number;
}

export const ACHIEVEMENT_POINT_BONUSES: Record<AchievementId, number> = {
  first_step: 10,
  streak_5: 15,
  streak_7: 25,
  streak_30: 100,
  flawless_5: 25,
  code_sniper_15: 60,
  no_clue_10: 40,
  combo_15: 50,
  stars_15: 20,
  stars_50: 50,
  stars_150: 120,
  unit_master: 20,
  section_conqueror: 60,
  final_exam_grad: 100,
  polyglot_3: 25,
  polyglot_all_8: 150,
  daily_goal_7: 50,
  syntax_explorer_20: 30,
  sandbox_architect_15: 35,
};

/**
 * Computes all 19 mission achievements strictly from persisted local user progress.
 */
export function computeAchievements(
  progress: UserProgress,
  catalog: CourseMeta[]
): AchievementProgress[] {
  const completedSet = new Set(progress.completedLessonIds);
  const completedLessonsCount = completedSet.size;
  const totalStars =
    progress.lessonStars && typeof progress.lessonStars === 'object'
      ? Object.values(progress.lessonStars).reduce(
          (sum, val) =>
            sum + (typeof val === 'number' && val > 0 ? Math.min(3, Math.floor(val)) : 0),
          0
        )
      : 0;

  let languagesTried = 0;
  let languagesWithFullUnit = 0;
  let fullUnitsCompleted = 0;
  let maxConsecutiveUnitsInAnySection = 0;
  let finalExamsCompleted = 0;

  for (const meta of catalog) {
    const hasCompletedInCourse = meta.unitLessonIds.some((uLessons) =>
      uLessons.some((id) => completedSet.has(id))
    );
    if (hasCompletedInCourse) languagesTried += 1;

    const unitCompletedFlags = meta.unitLessonIds.map(
      (uLessons) => uLessons.length > 0 && uLessons.every((id) => completedSet.has(id))
    );

    const courseFullUnits = unitCompletedFlags.filter(Boolean).length;
    fullUnitsCompleted += courseFullUnits;
    if (courseFullUnits >= 1) {
      languagesWithFullUnit += 1;
    }

    // 4-Section architecture: check how many units (out of 4) are complete in the best section
    for (let s = 0; s < 4; s += 1) {
      const start = s * 4;
      const doneInSection = unitCompletedFlags.slice(start, start + 4).filter(Boolean).length;
      if (doneInSection > maxConsecutiveUnitsInAnySection) {
        maxConsecutiveUnitsInAnySection = doneInSection;
      }
    }

    // Unit 16 Final Exam (index 15 or last unit)
    const lastUnitIdx = meta.unitLessonIds.length - 1;
    if (lastUnitIdx >= 0 && unitCompletedFlags[lastUnitIdx]) {
      finalExamsCompleted += 1;
    }
  }

  const stats = progress.missionStats;
  const perfectLessons = Math.max(0, stats?.perfectLessons ?? 0);
  const noClueLessons = Math.max(0, stats?.noClueLessons ?? 0);
  const cheatSheetsRead = Math.max(0, stats?.cheatSheetsRead ?? 0);
  const sandboxRuns = Math.max(0, stats?.sandboxRuns ?? 0);
  const dailyGoalStreak = Math.max(0, stats?.dailyGoalStreak ?? 0);
  const bestCombo = Math.max(0, progress.bestCombo ?? 0);
  const streakOrCombo = Math.max(progress.streak, bestCombo);

  const raw: { id: AchievementId; current: number; target: number }[] = [
    { id: 'first_step', current: completedLessonsCount, target: 1 },
    { id: 'streak_5', current: streakOrCombo, target: 5 },
    { id: 'streak_7', current: progress.streak, target: 7 },
    { id: 'streak_30', current: progress.streak, target: 30 },
    { id: 'flawless_5', current: perfectLessons, target: 5 },
    { id: 'code_sniper_15', current: perfectLessons, target: 15 },
    { id: 'no_clue_10', current: noClueLessons, target: 10 },
    { id: 'combo_15', current: bestCombo, target: 15 },
    { id: 'stars_15', current: totalStars, target: 15 },
    { id: 'stars_50', current: totalStars, target: 50 },
    { id: 'stars_150', current: totalStars, target: 150 },
    { id: 'unit_master', current: fullUnitsCompleted, target: 1 },
    { id: 'section_conqueror', current: maxConsecutiveUnitsInAnySection, target: 4 },
    { id: 'final_exam_grad', current: finalExamsCompleted, target: 1 },
    { id: 'polyglot_3', current: languagesTried, target: 3 },
    { id: 'polyglot_all_8', current: languagesWithFullUnit, target: Math.max(1, catalog.length || 8) },
    { id: 'daily_goal_7', current: dailyGoalStreak, target: 7 },
    { id: 'syntax_explorer_20', current: cheatSheetsRead, target: 20 },
    { id: 'sandbox_architect_15', current: sandboxRuns, target: 15 },
  ];

  return raw.map((item) => {
    const clamped = Math.min(item.target, Math.max(0, item.current));
    return {
      ...item,
      current: clamped,
      unlocked: item.current >= item.target,
      percent: Math.round((clamped / item.target) * 100),
      pointBonus: ACHIEVEMENT_POINT_BONUSES[item.id],
    };
  });
}

/**
 * Grants one-time Poin bonuses for any newly unlocked mission achievements not yet
 * recorded in `claimedAchievementIds` (anti-farm safe).
 */
export function claimNewlyUnlockedAchievementBonuses(
  progress: UserProgress,
  catalog: CourseMeta[]
): { progress: UserProgress; newlyClaimedIds: AchievementId[]; bonusPointsEarned: number } {
  const achievements = computeAchievements(progress, catalog);
  const alreadyClaimed = new Set<string>(progress.claimedAchievementIds ?? []);
  const newlyClaimedIds: AchievementId[] = [];
  let bonusPointsEarned = 0;

  for (const badge of achievements) {
    if (badge.unlocked && !alreadyClaimed.has(badge.id)) {
      alreadyClaimed.add(badge.id);
      newlyClaimedIds.push(badge.id);
      bonusPointsEarned += badge.pointBonus;
    }
  }

  if (newlyClaimedIds.length === 0) {
    return { progress, newlyClaimedIds: [], bonusPointsEarned: 0 };
  }

  const nextPoints = progress.points + bonusPointsEarned;
  return {
    newlyClaimedIds,
    bonusPointsEarned,
    progress: {
      ...progress,
      points: nextPoints,
      gems: nextPoints,
      claimedAchievementIds: Array.from(alreadyClaimed),
    },
  };
}
