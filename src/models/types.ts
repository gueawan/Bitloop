export type AppLocale = 'id' | 'en';

export type LanguagePreference = 'auto' | 'id' | 'en';

export type UiFontId = 'plus-jakarta' | 'inter' | 'nunito' | 'device';

export type CodeFontSize = 'small' | 'medium' | 'large' | 'system';

export type DailyGoalMinutes = 5 | 10 | 15;

export type LanguageKey =
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'cpp'
  | 'web'
  | 'java'
  | 'sql'
  | 'go';

export interface LocalizedText {
  id: string;
  en: string;
}

export type QuestionType =
  | 'arrange_blocks'
  | 'fill_blank'
  | 'bug_hunter'
  | 'match_pairs'
  | 'type_code'
  | 'predict_output'
  | 'multi_select'
  | 'true_false';

export interface MatchPairItem {
  id: string;
  left: string;
  right: LocalizedText;
}

export interface QuestionBase {
  id: string;
  type: QuestionType;
  prompt: LocalizedText;
  conceptHint: LocalizedText;
  explanation: LocalizedText;
  mistake_diagnosis?: LocalizedText;
  livePreviewHtml?: string;
}

export interface ArrangeBlocksQuestion extends QuestionBase {
  type: 'arrange_blocks';
  blocks: string[];
  correctOrder: string[];
}

export interface FillBlankQuestion extends QuestionBase {
  type: 'fill_blank';
  codeBefore: string;
  codeAfter: string;
  options: string[];
  correctAnswer: string;
}

export interface BugHunterQuestion extends QuestionBase {
  type: 'bug_hunter';
  codeLines: string[];
  bugLineIndex: number;
}

export interface MatchPairsQuestion extends QuestionBase {
  type: 'match_pairs';
  pairs: MatchPairItem[];
}

export interface TypeCodeQuestion extends QuestionBase {
  type: 'type_code';
  codePrefix?: string;
  codeSuffix?: string;
  placeholder?: string;
  acceptedAnswers: string[];
  helperChips?: string[];
  caseInsensitive?: boolean;
}

export interface PredictOutputQuestion extends QuestionBase {
  type: 'predict_output';
  codeSnippet: string;
  options: string[];
  correctAnswer: string;
}

export interface MultiSelectOption {
  id: string;
  label: LocalizedText;
}

export interface MultiSelectQuestion extends QuestionBase {
  type: 'multi_select';
  codeSnippet?: string;
  options: MultiSelectOption[];
  correctOptionIds: string[];
}

export interface TrueFalseQuestion extends QuestionBase {
  type: 'true_false';
  codeSnippet?: string;
  statement: LocalizedText;
  correctBoolean: boolean;
}

export type Question =
  | ArrangeBlocksQuestion
  | FillBlankQuestion
  | BugHunterQuestion
  | MatchPairsQuestion
  | TypeCodeQuestion
  | PredictOutputQuestion
  | MultiSelectQuestion
  | TrueFalseQuestion;

export interface CheatSheetRule {
  title: LocalizedText;
  description: LocalizedText;
  syntax: string;
}

export interface CheatSheet {
  title: LocalizedText;
  rules: CheatSheetRule[];
  exampleTitle: LocalizedText;
  exampleCode: string;
  livePreviewHtml?: string;
}

export interface Lesson {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  xpReward: number;
  gemReward: number;
  isCheckpoint?: boolean;
  isFinalBoss?: boolean;
  totalParts?: number;
  partQuestions?: Question[][];
  questions: Question[];
}

export interface Unit {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  cheatSheet: CheatSheet;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  languageKey: LanguageKey;
  title: LocalizedText;
  subtitle: LocalizedText;
  units: Unit[];
}

export interface CourseMeta {
  id: string;
  languageKey: LanguageKey;
  title: LocalizedText;
  subtitle: LocalizedText;
  unitCount: number;
  lessonCount: number;
  firstLessonTitle: LocalizedText;
  firstLessonSubtitle: LocalizedText;
  firstUnitTitle: LocalizedText;
  unitLessonIds: string[][];
}

export type OnboardingGoal = 'school' | 'career' | 'projects' | 'hobby';

export type SkillLevel = 'beginner' | 'basic' | 'intermediate' | 'advanced';

export type LeagueTierId = 'bronze' | 'silver' | 'gold' | 'sapphire' | 'diamond';

export type AvatarGender = 'male' | 'female';

export type BittyPersonality = 'normal' | 'sinis' | 'menggoda';

export interface FolderOriginRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface AvatarConfig {
  gender: AvatarGender;
  bgIndex: number;
  skinIndex: number;
  expression: number;
  hairStyle: number;
  hairColor: number;
  accessory: number;
  outfitStyle: number;
  shirtIndex: number;
}

export interface UserProfile {
  displayName: string;
  username: string;
  goal: OnboardingGoal;
  skillLevel: SkillLevel;
  joinedAt: string;
  avatar: AvatarConfig;
}

export interface LeagueRolloverBanner {
  fromWeekId: string;
  toWeekId: string;
  previousTier: LeagueTierId;
  nextTier: LeagueTierId;
  outcome: 'promoted' | 'stayed' | 'demoted';
  finalRank: number;
  previousWeeklyXp: number;
}

export interface LeagueState {
  tier: LeagueTierId;
  joined: boolean;
  weekKey: string;
  lastLeagueWeekId?: string;
  weeklyXp: number;
  pendingRolloverBanner?: LeagueRolloverBanner | null;
}

export interface RemoteLeagueRival {
  id: string;
  name: string;
  username: string;
  xp: number;
  streak?: number;
  avatarSeed: string;
  avatarUrl?: string;
  avatarConfig?: Partial<AvatarConfig>;
}

export interface RemoteLeagueTierReward {
  promotion: number;
  top1: number;
}

export interface RealLeaguePlayer {
  playerId: string;
  name: string;
  username: string;
  avatarId: string;
  xp: number;
  updatedAt: number;
  streak?: number;
}

export interface RemoteLeagueTierConfig {
  promotionTop: number;
  demotionBottom: number;
  rewardPoints?: number;
  rivals: RemoteLeagueRival[];
}

export interface RemoteLeaguesDataset {
  version?: number;
  weekId: string;
  seasonTitle: LocalizedText;
  endsAt: string;
  rewards?: Partial<Record<LeagueTierId, RemoteLeagueTierReward>>;
  tiers: Record<LeagueTierId, RemoteLeagueTierConfig>;
  source: 'github' | 'bundled';
}

export interface AppSettings {
  themePresetId: string;
  /** Resolved concrete locale ('id' | 'en') kept in sync with languagePreference */
  locale: AppLocale;
  /** User language preference: 'auto' follows device/app locale, or explicit 'id' / 'en' */
  languagePreference: LanguagePreference;
  /** Selected UI font family applied via --app-font-sans (never overrides monospace code fonts) */
  uiFont: UiFontId;
  /** Whether Bitty personality reminders & notifications are enabled (default false) */
  notificationsEnabled: boolean;
  /** Preferred daily reminder time in 24-hour HH:MM local time (default '19:00') */
  reminderTime: string;
  soundEnabled: boolean;
  bittyVoiceEnabled: boolean;
  sfxVolume: number;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  motivationalMessagesEnabled: boolean;
  bittyPersonality: BittyPersonality;
  codeFontSize: CodeFontSize;
  dailyGoalMinutes: DailyGoalMinutes;
}

export interface MissionStats {
  perfectLessons: number;
  noClueLessons: number;
  cheatSheetsRead: number;
  sandboxRuns: number;
  dailyGoalStreak: number;
  lastDailyGoalDate: string | null;
  todayLessonsCount: number;
  todayDateKey: string | null;
}

export interface UserProgress {
  schemaVersion: number;
  xp: number;
  streak: number;
  lastStudyDate: string | null;
  hearts: number;
  maxHearts: number;
  clues: number;
  maxFreeClues: number;
  /** Timestamp (ms) when the active 30-min heart regeneration cycle began (null when hearts >= maxHearts) */
  lastHeartRegenAt?: number | null;
  heartsDepletedAt: number | null;
  cluesDepletedAt: number | null;
  points: number;
  /** Legacy mirror kept for backward compatibility with older JSON backups */
  gems: number;
  activeCourseId: string;
  completedLessonIds: string[];
  lessonPartsCompleted: Record<string, number>;
  lessonStars: Record<string, number>;
  claimedChestUnitIds?: string[];
  claimedAchievementIds?: string[];
  missionStats?: MissionStats;
  recentCourseIds?: string[];
  /** Stable anonymous device playerId persisted in backups to keep Device ID & League identity across phones */
  devicePlayerId?: string;
  /** Claimed redeem codes persisted in backups to maintain replay protection across restores */
  claimedRedeemCodes?: string[];
  contentVersion: number;
  bestCombo?: number;
  profile: UserProfile;
  league: LeagueState;
  settings: AppSettings;
}

export interface ManifestCourseEntry {
  id: string;
  url: string;
}

export interface UpdateManifest {
  content_version: number;
  latest_apk_version: string;
  apk_download_url: string;
  changelog: LocalizedText;
  courses: ManifestCourseEntry[];
}
