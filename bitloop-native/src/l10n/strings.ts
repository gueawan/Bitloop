import { AppLocale, CodeFontSize, LocalizedText } from '../models/types';

export const APP_NAME = 'Bitloop';
export const APP_VERSION = 'v1.6.0';
export const APP_SEMVER = '1.6.0';

export interface TourStepCopy {
  title: string;
  description: string;
}

export interface AppStrings {
  settings: string;
  helpGuideAria: string;
  aboutAppAria: string;
  back: string;
  backToWelcome: string;
  close: string;
  cancel: string;
  confirm: string;
  continueLearning: string;
  startNextLesson: string;
  practiceCourse: string;
  allCoursesCompleted: string;
  streak: string;
  days: string;
  totalXp: string;
  totalStars: string;
  starsLabel: string;
  starsEarned: string;
  hearts: string;
  clues: string;
  points: string;
  pointShopTitle: string;
  pointShopShort: string;
  pointShopDesc: string;
  pointShopSubtitle: string;
  exchangeHeartBtn: string;
  exchangeClueBtn: string;
  exchangeHeartFull: string;
  exchangeHeartSuccess: string;
  exchangeClueSuccess: string;
  exchangeInsufficientPoints: string;
  cooldownHeartsTitle: string;
  cooldownCluesTitle: string;
  cooldownBody: string;
  cooldownTimerLabel: string;
  cooldownAutoReady: string;
  heartRegenLabel: string;
  heartRegenNote: string;
  askAwanHint: string;
  redeemSectionTitle: string;
  redeemPlaceholder: string;
  redeemButton: string;
  redeemChecking: string;
  redeemInvalid: string;
  redeemAlreadyUsed: string;
  redeemExpired: string;
  redeemWrongDevice: string;
  redeemDeviceIdLabel: string;
  redeemCopyDeviceId: string;
  redeemCopiedDeviceId: string;
  redeemSuccessSummary: (parts: string, label?: string) => string;
  redeemHeartsFullLabel: string;
  redeemSuccessHearts: (amount: number) => string;
  redeemSuccessClues: (amount: number) => string;
  redeemSuccessPoints: (amount: number) => string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutMessage: string;
  aboutConnectLabel: string;
  aboutGithubSub: string;
  aboutTiktokSub: string;
  aboutInstagramSub: string;
  aboutOfflineNote: string;
  courses: string;
  allCourses: string;
  allCoursesDesc: string;
  allCoursesDescDynamic: (languageCount: number, unitCount: number) => string;
  cheatSheetsLibrary: string;
  cheatSheetsLibraryDesc: string;
  cheatSheetsEmpty: string;
  unlockedUnitsLabel: (unlocked: number, total: number) => string;
  unitLockedHint: string;
  offlineStudioBadge: string;
  welcomeTagline: string;
  importProgressShort: string;
  importProgressShortDesc: string;
  importProgressCompactDesc: string;
  continueLearningDesc: string;
  activeCourseLabel: string;
  recentCoursesTitle: string;
  recentCoursesEmpty: string;
  startFirstCourse: string;
  dockTabRecent: string;
  dockTabStats: string;
  dockStartFirstLesson: string;
  releaseNotesShort: string;
  completedCount: (done: number, total: number) => string;
  unitProgressCount: (done: number, total: number) => string;
  dailyGoalLabel: (minutes: number) => string;
  offlineReady: string;
  unitLabel: (index: number) => string;
  unitCheckpointLabel: string;
  finalBossLabel: string;
  cheatSheet: string;
  openCheatSheet: string;
  livePreviewLabel: string;
  lessonStatusCompleted: string;
  lessonStatusActive: string;
  lessonStatusLocked: string;
  startNodeCallout: string;
  lessonOfTotal: (index: number, total: number) => string;
  startLessonWithXp: (xp: number) => string;
  replayLessonWithXp: (xp: number) => string;
  bonusChestTitle: string;
  bonusChestLocked: string;
  bonusChestUnlockedDesc: string;
  bonusChestClaimBtn: string;
  bonusChestClaimed: string;
  bonusChestRewardToast: string;
  bittyPathTips: string[];
  outOfHeartsTitle: string;
  outOfHeartsBody: string;
  practiceToRefill: string;
  refillSessionBanner: string;
  checkAnswer: string;
  continueBtn: string;
  correctTitle: string;
  incorrectTitle: string;
  whyHeading: string;
  whyItFailed: string;
  bittyThinkingLabel: string;
  bittyHappyLabel: string;
  bittyDiagnoseLabel: string;
  bittyWelcomeGreeting: string;
  bittyWelcomeTips: string[];
  bittyTapAria: string;
  loadingCourseModule: string;
  comboBadge: (count: number) => string;
  comboMilestone3Title: string;
  comboMilestone5Title: string;
  comboMilestonePerfectTitle: string;
  comboBonusXpSummary: (xp: number) => string;
  comboBonusPointsSummary: (pts: number) => string;
  hintButton: string;
  hintStage1Title: string;
  hintStage2Applied: string;
  hintCluesRemaining: (count: number) => string;
  hintOutOfClues: string;
  hintAlreadyMax: string;
  exitLessonTitle: string;
  exitLessonBody: string;
  exitLessonConfirm: string;
  stayInLesson: string;
  arrangePlaceholder: string;
  tapLineToReportBug: string;
  matchPairsInstruction: string;
  matchPairsProgress: (matched: number, total: number) => string;
  mismatchTryAgain: string;
  lessonCompleteTitle: string;
  practiceCompleteTitle: string;
  lessonCompleteSubtitle: string;
  practiceCompleteSubtitle: string;
  xpEarned: string;
  pointsEarned: string;
  accuracy: string;
  bestCombo: string;
  heartsRestored: string;
  backToPath: string;
  settingsTitle: string;
  themeSection: string;
  darkPresetsLabel: string;
  lightPresetsLabel: string;
  languageSection: string;
  learningSection: string;
  soundEffects: string;
  soundEffectsDesc: string;
  sfxVolumeLabel: string;
  sfxVolumeMuted: string;
  hapticFeedback: string;
  hapticFeedbackDesc: string;
  codeFontSize: string;
  fontSizeSmall: string;
  fontSizeMedium: string;
  fontSizeLarge: string;
  dailyGoal: string;
  minutesShort: string;
  storageSection: string;
  exportProgress: string;
  importProgress: string;
  resetProgress: string;
  exportSuccess: string;
  importSuccess: string;
  importErrorInvalid: string;
  resetDialogTitle: string;
  resetDialogBody: string;
  resetConfirmBtn: string;
  resetSuccess: string;
  updatesSection: string;
  appVersionLabel: string;
  contentVersionLabel: string;
  checkUpdates: string;
  updateDialogTitle: string;
  updateChecking: string;
  updateUpToDate: string;
  updateUpToDateDesc: string;
  updateOfflineTitle: string;
  updateOfflineDesc: string;
  updateTimeoutTitle: string;
  updateTimeoutDesc: string;
  updateHttpErrorTitle: (status: number) => string;
  updateHttpErrorDesc: (status: number) => string;
  updateInvalidJsonTitle: string;
  updateInvalidJsonDesc: string;
  updateDiagnosticLabel: string;
  updateAvailableTitle: string;
  updateContentApplied: (version: number) => string;
  updateApkAvailable: (version: string) => string;
  downloadAndInstall: string;
  downloadingApk: (percent: number) => string;
  apkReadyNotice: string;
  retryCheck: string;
  splashLoading: string;
  startupCheckingUpdates: string;
  startupDownloadingUpdate: (percent: number) => string;
  startupUpdateDownloaded: string;
  startupNoUpdates: string;
  tourSkip: string;
  tourBack: string;
  tourNext: string;
  tourFinish: string;
  tourSteps: TourStepCopy[];
  emptyCoursesTitle: string;
  emptyCoursesDesc: string;
  reloadCourses: string;
  loadingCourses: string;
  errorLoadingTitle: string;
  errorLoadingDesc: string;
  viewReleaseNotes: string;
  releaseNotesTitle: string;
  releaseNotesInfoNote: string;
  releaseNotesChangelogLink: string;
  releaseNotesLatestBadge: string;
  releaseNotesDontShowAgain: string;
  releaseNotesStartLearning: string;
  releaseNotesSyncing: string;
  releaseNotesOfflineBadge: string;
  releaseNotesOpenAria: (version: string) => string;
  importSheetTitle: string;
  importSheetDesc: string;
  importSheetPickFile: string;
  importSheetFileHint: string;
  questionTypeLabels: {
    arrange_blocks: string;
    fill_blank: string;
    bug_hunter: string;
    match_pairs: string;
    type_code: string;
    predict_output: string;
    multi_select: string;
    true_false: string;
  };
  // v1.0.1 Bottom Navigation
  navHome: string;
  navLearn: string;
  navCompetition: string;
  navAccount: string;
  // v1.0.1 Onboarding
  onboardingStepLabel: (step: number, total: number) => string;
  onboardingStep1Bubble: string;
  onboardingNamePlaceholder: string;
  onboardingNameLabel: string;
  onboardingContinue: string;
  onboardingStep2Bubble: (name: string) => string;
  onboardingGoalSchool: string;
  onboardingGoalCareer: string;
  onboardingGoalProjects: string;
  onboardingGoalHobby: string;
  onboardingStep3Bubble: string;
  onboardingSkillBeginnerTitle: string;
  onboardingSkillBeginnerDesc: string;
  onboardingSkillBasicTitle: string;
  onboardingSkillBasicDesc: string;
  onboardingSkillIntermediateTitle: string;
  onboardingSkillIntermediateDesc: string;
  onboardingSkillAdvancedTitle: string;
  onboardingSkillAdvancedDesc: string;
  onboardingStep4Bubble: string;
  onboardingStep5Bubble: (name: string, languageName: string) => string;
  onboardingStartNow: string;
  onboardingSummaryReady: string;
  // v1.0.1 Competition / Leagues
  leagueScreenTitle: string;
  leagueIntroTitle: (tierName: string) => string;
  leagueIntroDesc: string;
  leagueJoinCta: string;
  leagueNames: {
    bronze: string;
    silver: string;
    gold: string;
    sapphire: string;
    diamond: string;
  };
  leagueCountdownDays: (days: number, hours: number) => string;
  leagueCountdownHours: (hours: number, minutes: number) => string;
  leaguePromotionZone: string;
  leaguePromotionHint: string;
  leagueDemotionZone: string;
  leagueDemotionHint: string;
  leagueYouBadge: string;
  leagueTop5Advance: string;
  leagueTopNAdvance: (count: number) => string;
  leagueDiamondKeepRank: string;
  leaguePromotionHintN: (count: number) => string;
  leagueDemotionHintN: (count: number) => string;
  leagueRefreshAria: string;
  leagueOfficialEmptyTitle: string;
  leagueOfficialEmptyDesc: string;
  leagueRefreshFromGitHub: string;
  leagueRolloverPromotedTitle: (tierName: string) => string;
  leagueRolloverStayedTitle: (tierName: string) => string;
  leagueRolloverDemotedTitle: (tierName: string) => string;
  leagueRolloverSummary: (weekId: string, rank: number, xp: number) => string;
  leagueWeeklyXpUnit: string;
  // v1.0.1 Account & Profile Editor
  accountTitle: string;
  accountJoinedLabel: (dateStr: string) => string;
  accountEditProfileBtn: string;
  accountSummaryHeading: string;
  accountCurrentLeague: string;
  accountActiveCoursesHeading: string;
  accountActiveCoursesEmpty: string;
  accountAchievementsHeading: string;
  accountUnlockedLabel: string;
  accountLockedLabel: string;
  achievementTitles: {
    first_step: string;
    streak_5: string;
    streak_7: string;
    streak_30: string;
    flawless_5: string;
    code_sniper_15: string;
    no_clue_10: string;
    combo_15: string;
    stars_15: string;
    stars_50: string;
    stars_150: string;
    unit_master: string;
    section_conqueror: string;
    final_exam_grad: string;
    polyglot_3: string;
    polyglot_all_8: string;
    daily_goal_7: string;
    syntax_explorer_20: string;
    sandbox_architect_15: string;
  };
  achievementDescs: {
    first_step: string;
    streak_5: string;
    streak_7: string;
    streak_30: string;
    flawless_5: string;
    code_sniper_15: string;
    no_clue_10: string;
    combo_15: string;
    stars_15: string;
    stars_50: string;
    stars_150: string;
    unit_master: string;
    section_conqueror: string;
    final_exam_grad: string;
    polyglot_3: string;
    polyglot_all_8: string;
    daily_goal_7: string;
    syntax_explorer_20: string;
    sandbox_architect_15: string;
  };
  profileEditTitle: string;
  profileAvatarSection: string;
  profileRandomizeBtn: string;
  profileBgLabel: string;
  profileBaseToneLabel: string;
  profileExpressionLabel: string;
  profileHairLabel: string;
  profileHairColorLabel: string;
  profileAccessoryLabel: string;
  profileOutfitLabel: string;
  profileShirtLabel: string;
  profileDisplayNameLabel: string;
  profileUsernameLabel: string;
  profileSaveBtn: string;
  profileSavedNotice: string;
  profileQuickExportBtn: string;
  avatarExpressionLabels: readonly string[];
  avatarOutfitLabels: readonly string[];
  leagueProfileSheetTitle: string;
  leagueProfileWeeklyXp: string;
  leagueProfileStreak: string;
  leagueProfileStreakDays: (days: number) => string;
  leagueProfileLeague: string;
  leagueRowTapHint: (name: string) => string;
  // v1.0.1 Settings & Learning Experience
  learningExperienceTitle: string;
  animationsToggle: string;
  animationsToggleDesc: string;
  motivationalToggle: string;
  motivationalToggleDesc: string;
  // v1.0.1 Motivational Lesson Popups
  motivationalHalfway: (name: string) => string;
  motivationalRecovery: (name: string) => string;
  motivationalStreak3: (name: string) => string;
  motivationalStreak5: (name: string) => string;
  motivationalFallbackName: string;
  // v1.0.1 Wipe App Data
  wipeDataBtn: string;
  wipeDataDialogTitle: string;
  wipeDataDialogBody: string;
  wipeDataConfirmBtn: string;
  wipedScreenTitle: string;
  wipedScreenBody: string;
  wipedReopenBtn: string;
  // v1.1.0 Gender, 2-Type Avatar & Bitty Personality
  onboardingGenderBubble: (name: string) => string;
  onboardingPersonalityBubble: (name: string) => string;
  genderLabel: string;
  genderMale: string;
  genderFemale: string;
  avatarMaleHairLabels: readonly string[];
  avatarFemaleHairLabels: readonly string[];
  avatarMaleAccessoryLabels: readonly string[];
  avatarFemaleAccessoryLabels: readonly string[];
  bittyPersonalityTitle: string;
  bittyPersonalityDesc: string;
  bittyPersonalityNames: {
    normal: string;
    sinis: string;
    menggoda: string;
  };
  bittyPersonalityDescs: {
    normal: string;
    sinis: string;
    menggoda: string;
  };
  // v1.1.0 New Interactive Question Types
  typeCodePlaceholder: string;
  typeCodeHelperLabel: string;
  predictOutputTerminalTitle: string;
  multiSelectInstruction: string;
  trueLabel: string;
  falseLabel: string;
  // v1.1.0 Legal Reader (Privacy Policy & Terms of Service)
  legalPrivacyShort: string;
  legalTermsShort: string;
  legalPrivacyTitle: string;
  legalTermsTitle: string;
  legalLoading: string;
  legalSourceGithub: string;
  legalSourceBundled: string;
  legalOpenGithub: string;
  legalLastUpdated: string;
  // v1.3.0 Multi-Part Levels, Circular Ring & Interactive Bitty
  partOfTotal: (part: number, total: number) => string;
  partProgressBadge: (completed: number, total: number) => string;
  startPartWithXp: (part: number, xp: number) => string;
  partCompleteTitle: (part: number, total: number) => string;
  partCompleteSubtitle: (remaining: number) => string;
  continueNextPartBtn: (nextPart: number, total: number) => string;
  partRingProgressAria: (completed: number, total: number) => string;
  bittyLessonTapAria: string;
  partStageLabels: {
    1: string;
    2: string;
    3: string;
  };
  // v1.4.0 4-Section Learning Path Architecture
  sectionLabel: (index: number) => string;
  sectionUnitRange: (startUnit: number, endUnit: number) => string;
  sectionSwitchBtn: string;
  sectionPickerTitle: string;
  sectionPickerSubtitle: string;
  sectionActiveBadge: string;
  sectionCompletedBadge: string;
  sectionContinueNextBtn: (nextSection: number, title: string) => string;
  sectionTitles: [string, string, string, string];
  sectionDescriptions: [string, string, string, string];
  // Bitty Hybrid Voice & Mute Controls
  bittyVoiceToggle: string;
  bittyVoiceToggleDesc: string;
  bittyVoiceOnLabel: string;
  bittyVoiceOffLabel: string;
  bittyVoiceShortOn: string;
  bittyVoiceShortOff: string;
  bittyVoiceIndonesianOnlyNotice: string;
  // Auto Language Mode, Font Picker & Personality Notifications
  languageAutoLabel: string;
  languageIndonesiaLabel: string;
  languageEnglishLabel: string;
  languageAutoResolvedNote: (resolvedLabel: string) => string;
  fontStyleSection: string;
  fontStyleDesc: string;
  notificationsSection: string;
  notificationsToggle: string;
  notificationsToggleDesc: string;
  reminderTimeLabel: string;
  testNotificationBtn: string;
  notificationsPermissionDenied: string;
  notificationsActiveNote: string;
  notificationsInAppFallbackNote: string;
}

const idStrings: AppStrings = {
  settings: 'Pengaturan',
  helpGuideAria: 'Panduan Aplikasi',
  aboutAppAria: 'Tentang Aplikasi',
  back: 'Kembali',
  backToWelcome: 'Beranda Studio',
  close: 'Tutup',
  cancel: 'Batal',
  confirm: 'Konfirmasi',
  continueLearning: 'Lanjut Belajar',
  startNextLesson: 'Mulai Pelajaran',
  practiceCourse: 'Latihan Ulang',
  allCoursesCompleted: 'Semua pelajaran selesai. Ulangi kapan saja untuk mempertajam ingatan.',
  streak: 'Beruntun',
  days: 'hari',
  totalXp: 'Total XP',
  totalStars: 'Total Bintang',
  starsLabel: 'Bintang',
  starsEarned: 'Bintang Diperoleh',
  hearts: 'Hati',
  clues: 'Clue',
  points: 'Poin',
  pointShopTitle: 'Tukar Poin',
  pointShopShort: 'Tukar Poin',
  pointShopDesc: 'Tukar Poin dengan Hati (50 Poin) atau Clue (25 Poin)',
  pointShopSubtitle: 'Kumpulkan Poin dari pelajaran (+25), Ujian Unit (+60), Ujian Final (+120), dan bonus beruntun.',
  exchangeHeartBtn: 'Tukar 50 Poin (+1 Hati)',
  exchangeClueBtn: 'Tukar 25 Poin (+1 Clue)',
  exchangeHeartFull: 'Hati sudah penuh (5/5)',
  exchangeHeartSuccess: '+1 Hati ditambahkan! Selamat belajar kembali.',
  exchangeClueSuccess: '+1 Clue ditambahkan! Siap bantu saat buntu.',
  exchangeInsufficientPoints: 'Poin belum cukup untuk penukaran ini.',
  cooldownHeartsTitle: 'Hati Habis',
  cooldownCluesTitle: 'Clue Habis',
  cooldownBody: 'Hati pulih otomatis 1 hati setiap 30 menit (maks 5/5). Kamu juga bisa menukar Poin atau klaim kode hadiah di bawah.',
  cooldownTimerLabel: 'Pemulihan otomatis dalam',
  cooldownAutoReady: 'Siap dipulihkan sekarang!',
  heartRegenLabel: '+1 Hati otomatis dalam',
  heartRegenNote: 'Regenerasi 30 menit per hati (maks 5/5)',
  askAwanHint: 'Punya kode event atau token khusus? Masukkan di bawah untuk langsung klaim Hati, Clue, atau Poin.',
  redeemSectionTitle: 'Tukar Kode',
  redeemPlaceholder: 'Masukkan kode hadiah...',
  redeemButton: 'Tukar Kode',
  redeemChecking: 'Memverifikasi...',
  redeemInvalid: 'Kode tidak valid. Periksa kembali huruf dan formatnya.',
  redeemAlreadyUsed: 'Kode ini sudah pernah diklaim di perangkat ini.',
  redeemExpired: 'Kode ini sudah kedaluwarsa dan tidak bisa diklaim lagi.',
  redeemWrongDevice: 'Token ini terkunci untuk perangkat lain.',
  redeemDeviceIdLabel: 'ID Perangkat',
  redeemCopyDeviceId: 'Salin',
  redeemCopiedDeviceId: 'Tersalin',
  redeemSuccessSummary: (parts, label) =>
    label ? `${label}: ${parts} berhasil ditambahkan!` : `Berhasil! ${parts} ditambahkan ke akun kamu.`,
  redeemHeartsFullLabel: 'Hati penuh (5/5)',
  redeemSuccessHearts: (amount) => `Berhasil! +${amount} Hati telah ditambahkan ke akun lokal kamu.`,
  redeemSuccessClues: (amount) => `Berhasil! +${amount} Clue telah ditambahkan ke akun lokal kamu.`,
  redeemSuccessPoints: (amount) => `Berhasil! +${amount} Poin telah ditambahkan ke saldo kamu.`,
  aboutTitle: 'Tentang Bitloop',
  aboutSubtitle: 'Dibuat oleh Awan',
  aboutMessage: 'Halo! Aku Awan, pembuat Bitloop. Aplikasi ini kubuat supaya belajar koding terasa ringan, seru, dan bisa dipakai kapan saja tanpa iklan atau akun.',
  aboutConnectLabel: 'Terhubung dengan Awan',
  aboutGithubSub: 'github.com/gueawan',
  aboutTiktokSub: '@gueawan',
  aboutInstagramSub: 'Instagram Awan',
  aboutOfflineNote: 'Tanpa iklan, tanpa akun, progres belajar tersimpan aman di perangkatmu.',
  courses: 'Daftar Kursus',
  allCourses: 'Daftar Kursus',
  allCoursesDesc: '8 bahasa pemrograman dengan 16 unit progresif hingga Ujian Final',
  allCoursesDescDynamic: (languageCount, unitCount) =>
    `${languageCount} bahasa pemrograman dengan ${unitCount} unit progresif hingga Ujian Final`,
  cheatSheetsLibrary: 'Ringkasan Sintaks',
  cheatSheetsLibraryDesc: 'Referensi cepat aturan kode dari unit yang sudah terbuka',
  cheatSheetsEmpty: 'Belum ada ringkasan sintaks terbuka.',
  unlockedUnitsLabel: (unlocked, total) => `${unlocked}/${total} unit terbuka`,
  unitLockedHint: 'Selesaikan unit sebelumnya untuk membuka ringkasan ini.',
  offlineStudioBadge: 'STUDIO KODING',
  welcomeTagline: 'Latihan koding singkat berbasis jalur belajar dari pemula hingga Ujian Final untuk Python, JS, TS, C++, Web, Java, SQL, dan Go.',
  importProgressShort: 'Impor Progres',
  importProgressShortDesc: 'Pulihkan file cadangan .json lokal',
  importProgressCompactDesc: 'Cadangan .json',
  continueLearningDesc: 'Langsung ke pelajaran aktif terakhir',
  activeCourseLabel: 'Kursus Aktif',
  recentCoursesTitle: 'Kursus Terakhir Dimainkan',
  recentCoursesEmpty: 'Belum ada pelajaran yang selesai. Mulai sesi pertama kamu untuk mencatat XP dan beruntun harian.',
  startFirstCourse: 'Mulai Kursus Pertama',
  dockTabRecent: 'Terakhir',
  dockTabStats: 'Statistik',
  dockStartFirstLesson: 'Mulai pelajaran pertama',
  releaseNotesShort: 'Catatan Rilis',
  completedCount: (done, total) => `${done}/${total} Selesai`,
  unitProgressCount: (done, total) => `${done}/${total} pelajaran`,
  dailyGoalLabel: (minutes) => `Target harian: ${minutes} menit`,
  offlineReady: '',
  unitLabel: (index) => `Unit ${index}`,
  unitCheckpointLabel: 'Ujian Unit',
  finalBossLabel: 'Ujian Final',
  cheatSheet: 'Ringkasan Sintaks',
  openCheatSheet: 'Buka Ringkasan',
  livePreviewLabel: 'Pratinjau Langsung (Sandbox)',
  lessonStatusCompleted: 'Selesai',
  lessonStatusActive: 'Berikutnya',
  lessonStatusLocked: 'Terkunci',
  startNodeCallout: 'MULAI',
  lessonOfTotal: (index, total) => `Pelajaran ${index} dari ${total}`,
  startLessonWithXp: (xp) => `Mulai +${xp} XP`,
  replayLessonWithXp: (xp) => `Ulangi +${xp} XP`,
  bonusChestTitle: 'Peti Bonus',
  bonusChestLocked: 'Selesaikan pelajaran sebelumnya untuk membuka peti ini.',
  bonusChestUnlockedDesc: 'Hadiah progres unit siap diklaim!',
  bonusChestClaimBtn: 'Klaim +30 Poin',
  bonusChestClaimed: 'Sudah diklaim (+30 Poin)',
  bonusChestRewardToast: '+30 Poin Bonus!',
  bittyPathTips: [
    'Ketuk lingkaran pelajaran aktif untuk melihat detail dan mulai belajar!',
    'Jangan lupa buka Peti Bonus di tengah unit untuk meraih +30 Poin gratis!',
    'Gunakan tombol Ringkasan Sintaks di banner unit kapan saja kamu butuh contekan.',
  ],
  outOfHeartsTitle: 'Hati Habis',
  outOfHeartsBody: 'Hati/Clue kamu sudah habis. Beristirahatlah dulu selama 5 jam untuk memulihkan otomatis, atau tukar dengan Poin kamu.',
  practiceToRefill: 'Latihan Ulang untuk Isi Hati',
  refillSessionBanner: 'Mode Latihan Isi Hati: hati tidak berkurang',
  checkAnswer: 'Cek Jawaban',
  continueBtn: 'Lanjut',
  correctTitle: 'Benar',
  incorrectTitle: 'Belum Tepat',
  whyHeading: 'Kenapa?',
  whyItFailed: 'Penyebab Salah',
  bittyThinkingLabel: 'Bitty sedang menganalisis petunjuk',
  bittyHappyLabel: 'Bitty merayakan jawaban benar',
  bittyDiagnoseLabel: 'Bitty mendiagnosis kesalahan kode',
  bittyWelcomeGreeting: 'Halo! Aku Bitty. Aku di sini untuk membantu kamu belajar koding.',
  bittyWelcomeTips: [
    'Ketuk Daftar Kursus untuk memilih dari 8 bahasa pemrograman lengkap termasuk Go.',
    'Jawab 3 atau 5 soal beruntun tanpa salah untuk meraih Bonus XP dan Poin!',
    'Tukar Poin di menu Tukar Poin untuk menambah Hati atau Clue kapan saja.',
    'Taklukkan Unit 16 Ujian Final untuk hadiah +120 XP dan +120 Poin!',
  ],
  bittyTapAria: 'Ketuk Bitty untuk melihat tips belajar',
  loadingCourseModule: 'Memuat modul kursus...',
  comboBadge: (count) => `${count}x Beruntun`,
  comboMilestone3Title: '3 Beruntun! +10 XP & +10 Poin',
  comboMilestone5Title: '5 Tanpa Salah! +20 XP & +20 Poin',
  comboMilestonePerfectTitle: 'Sempurna! +30 XP & +30 Poin',
  comboBonusXpSummary: (xp) => `Termasuk +${xp} Bonus Beruntun`,
  comboBonusPointsSummary: (pts) => `Termasuk +${pts} Bonus Beruntun`,
  hintButton: 'Clue',
  hintStage1Title: 'Clue Konsep',
  hintStage2Applied: 'Bantuan visual diterapkan.',
  hintCluesRemaining: (count) => `${count} Clue tersisa`,
  hintOutOfClues: 'Clue kamu habis. Tukar 25 Poin atau tunggu pemulihan 5 jam.',
  hintAlreadyMax: 'Semua tingkat Clue sudah aktif untuk soal ini.',
  exitLessonTitle: 'Keluar dari Pelajaran?',
  exitLessonBody: 'Progres pada sesi pelajaran ini belum tersimpan jika kamu keluar sekarang.',
  exitLessonConfirm: 'Keluar',
  stayInLesson: 'Tetap Belajar',
  arrangePlaceholder: 'Ketuk blok kode di bawah untuk menyusun jawaban di sini.',
  tapLineToReportBug: 'Ketuk baris kode yang mengandung kesalahan sintaks atau logika.',
  matchPairsInstruction: 'Pilih satu item di kolom kiri lalu pasangkan dengan arti yang tepat di kolom kanan.',
  matchPairsProgress: (matched, total) => `${matched}/${total} pasangan cocok`,
  mismatchTryAgain: 'Pasangan belum cocok. Coba periksa kembali fungsinya.',
  lessonCompleteTitle: 'Pelajaran Selesai',
  practiceCompleteTitle: 'Hati Terisi Penuh',
  lessonCompleteSubtitle: 'Progres belajar kamu telah disimpan secara lokal di perangkat ini.',
  practiceCompleteSubtitle: 'Latihan selesai. Semua 5 Hati telah dipulihkan untuk melanjutkan materi.',
  xpEarned: 'XP Diperoleh',
  pointsEarned: 'Poin Diperoleh',
  accuracy: 'Akurasi',
  bestCombo: 'Beruntun Terbaik',
  heartsRestored: 'Hati Dipulihkan',
  backToPath: 'Kembali ke Jalur',
  settingsTitle: 'Pengaturan',
  themeSection: 'TEMA',
  darkPresetsLabel: 'Tema Gelap',
  lightPresetsLabel: 'Tema Terang',
  languageSection: 'BAHASA',
  learningSection: 'BELAJAR & PENGALAMAN',
  soundEffects: 'Efek Suara Interaksi',
  soundEffectsDesc: 'Bunyi lembut saat memilih blok, beruntun, dan menjawab soal',
  sfxVolumeLabel: 'Volume SFX',
  sfxVolumeMuted: 'Bisu',
  hapticFeedback: 'Getaran Haptik',
  hapticFeedbackDesc: 'Umpan balik getar ringan pada perangkat yang mendukung',
  codeFontSize: 'Ukuran Font Kode',
  fontSizeSmall: 'Kecil',
  fontSizeMedium: 'Sedang',
  fontSizeLarge: 'Besar',
  dailyGoal: 'Target Harian',
  minutesShort: 'menit',
  storageSection: 'PENYIMPANAN (CADANGAN LOKAL)',
  exportProgress: 'Ekspor Progres (.json)',
  importProgress: 'Impor Progres (.json)',
  resetProgress: 'Reset Progres',
  exportSuccess: 'File cadangan progres berhasil diunduh.',
  importSuccess: 'Progres berhasil dipulihkan dari file cadangan.',
  importErrorInvalid: 'File cadangan tidak valid. Pastikan file berasal dari ekspor progres .json aplikasi ini.',
  resetDialogTitle: 'Reset Semua Progres?',
  resetDialogBody: 'Semua XP, catatan beruntun, Poin, dan pelajaran selesai akan dikembalikan ke nol. Tindakan ini tidak dapat dibatalkan.',
  resetConfirmBtn: 'Ya, Reset',
  resetSuccess: 'Progres belajar telah dikembalikan ke awal.',
  updatesSection: 'PEMBARUAN & VERSI',
  appVersionLabel: 'Versi Aplikasi',
  contentVersionLabel: 'Versi Materi',
  checkUpdates: 'Cek Pembaruan',
  updateDialogTitle: 'Pembaruan Aplikasi & Materi',
  updateChecking: 'Memeriksa pembaruan dari GitHub (about.json)...',
  updateUpToDate: 'Sudah Paling Baru',
  updateUpToDateDesc: 'Versi aplikasi dan seluruh paket materi kamu sudah yang terbaru.',
  updateOfflineTitle: 'Koneksi Jaringan Bermasalah',
  updateOfflineDesc: 'Tidak dapat menjangkau server GitHub saat ini. Pastikan perangkat terhubung ke internet lalu coba lagi.',
  updateTimeoutTitle: 'Permintaan Habis Waktu',
  updateTimeoutDesc: 'Server pembaruan tidak merespons dalam batas waktu. Periksa koneksi internet perangkat lalu coba lagi.',
  updateHttpErrorTitle: (status) => `Gagal Memuat Data Pembaruan (HTTP ${status})`,
  updateHttpErrorDesc: (status) =>
    status === 404
      ? 'File konfigurasi pembaruan (about.json) tidak ditemukan di repositori GitHub (HTTP 404).'
      : `Server GitHub mengembalikan status HTTP ${status} saat memeriksa pembaruan.`,
  updateInvalidJsonTitle: 'Format Data Pembaruan Tidak Valid',
  updateInvalidJsonDesc: 'Respons server bukan format JSON pembaruan yang valid. Periksa isi file about.json di repositori.',
  updateDiagnosticLabel: 'Detail',
  updateAvailableTitle: 'Pembaruan Tersedia',
  updateContentApplied: (version) => `Materi diperbarui ke versi v${version}.`,
  updateApkAvailable: (version) => `Versi APK baru v${version} tersedia di GitHub Releases.`,
  downloadAndInstall: 'Unduh & Pasang',
  downloadingApk: (percent) => `Mengunduh paket APK (${percent}%)...`,
  apkReadyNotice: 'Tautan APK dirilis telah disiapkan. Pada aplikasi Android Flutter, paket ini akan langsung membuka installer sistem.',
  retryCheck: 'Coba Lagi',
  splashLoading: 'Menyiapkan studio koding...',
  startupCheckingUpdates: 'Memeriksa pembaruan aplikasi...',
  startupDownloadingUpdate: (percent) => `Mengunduh pembaruan materi (${percent}%)...`,
  startupUpdateDownloaded: 'Pembaruan berhasil diunduh',
  startupNoUpdates: 'Tidak terdapat pembaruan',
  tourSkip: 'Lewati',
  tourBack: 'Kembali',
  tourNext: 'Lanjut',
  tourFinish: 'Selesai',
  tourSteps: [
    {
      title: 'Selamat Datang di Bitloop & Bitty',
      description: 'Bitloop adalah studio koding dengan 8 bahasa pemrograman. Ketuk Bitty kapan saja untuk tips cepat sesuai kepribadian pilihannya.',
    },
    {
      title: 'Folder Daftar Kursus',
      description: 'Buka folder 3D ini untuk menjelajahi 8 bahasa lengkap berisi 16 unit progresif dalam 4 Bagian hingga Ujian Final.',
    },
    {
      title: 'Folder Ringkasan Sintaks',
      description: 'Buka perpustakaan catatan sintaks cepat dari setiap unit yang sudah terbuka kapan saja kamu membutuhkannya.',
    },
    {
      title: 'Lanjut Belajar & Impor Progres',
      description: 'Langsung masuk ke pelajaran aktif terakhir atau pulihkan cadangan progres .json lokal kamu di sini.',
    },
    {
      title: 'Navigasi 4 Tab Utama',
      description: 'Pindah cepat antara Beranda, jalur Belajar, Kompetisi Liga mingguan, dan menu Akun dari bilah bawah.',
    },
    {
      title: 'Akun, Avatar & Pengaturan',
      description: 'Pengaturan tema, Volume SFX, kepribadian Bitty, serta editor Profil & Avatar kini tertata rapi di dalam tab Akun.',
    },
  ],
  emptyCoursesTitle: 'Belum Ada Kursus',
  emptyCoursesDesc: 'Paket materi lokal tidak ditemukan. Muat ulang materi bawaan untuk memulai.',
  reloadCourses: 'Muat Ulang Materi',
  loadingCourses: 'Memuat daftar kursus...',
  errorLoadingTitle: 'Gagal Memuat Materi',
  errorLoadingDesc: 'Terjadi kesalahan saat membaca paket materi lokal. Coba muat ulang materi bawaan.',
  viewReleaseNotes: 'Catatan Rilis',
  releaseNotesTitle: 'Release Notes',
  releaseNotesInfoNote: 'Bitloop menyimpan progres langsung di perangkatmu tanpa akun, tanpa iklan, dan tanpa API key.',
  releaseNotesChangelogLink: 'CHANGELOG.md',
  releaseNotesLatestBadge: 'LATEST',
  releaseNotesDontShowAgain: 'Jangan tampilkan lagi',
  releaseNotesStartLearning: 'Mulai Belajar',
  releaseNotesSyncing: 'Menyinkronkan rilis GitHub...',
  releaseNotesOfflineBadge: 'Catatan Lokal',
  releaseNotesOpenAria: (version) => `Buka catatan rilis Bitloop ${version}`,
  importSheetTitle: 'Impor Progres',
  importSheetDesc: 'Pilih file cadangan .json dari Bitloop untuk memulihkan XP, beruntun, Poin, bintang, dan pelajaran selesai.',
  importSheetPickFile: 'Pilih File Cadangan (.json)',
  importSheetFileHint: 'Format yang didukung: bitloop_progress_backup_*.json',
  questionTypeLabels: {
    arrange_blocks: 'Susun Blok Kode',
    fill_blank: 'Lengkapi Kode',
    bug_hunter: 'Temukan Bug',
    match_pairs: 'Cocokkan Pasangan',
    type_code: 'Ketik Kode',
    predict_output: 'Tebak Output',
    multi_select: 'Pilih Semua yang Benar',
    true_false: 'Benar atau Salah',
  },
  navHome: 'Beranda',
  navLearn: 'Belajar',
  navCompetition: 'Kompetisi',
  navAccount: 'Akun',
  onboardingStepLabel: (step, total) => `Langkah ${step} dari ${total}`,
  onboardingStep1Bubble:
    'Hai! Aku Bitty, salam kenal. Nanti aku yang bakal membersamaimu saat belajar. Btw, siapa namamu?',
  onboardingNamePlaceholder: 'Ketik namamu, misal Awan...',
  onboardingNameLabel: 'Nama Panggilan',
  onboardingContinue: 'Lanjut',
  onboardingStep2Bubble: (name) => `Halo ${name}! Kamu belajar koding buat apa nih?`,
  onboardingGoalSchool: 'Tugas Kuliah / Sekolah',
  onboardingGoalCareer: 'Persiapan Karier / Kerja',
  onboardingGoalProjects: 'Bikin Proyek & Aplikasi',
  onboardingGoalHobby: 'Melatih Logika & Hobi',
  onboardingStep3Bubble: 'Seberapa paham kamu tentang koding?',
  onboardingSkillBeginnerTitle: 'Pemula Banget',
  onboardingSkillBeginnerDesc: 'Belum paham sama sekali',
  onboardingSkillBasicTitle: 'Tahu Dasar',
  onboardingSkillBasicDesc: 'Pernah lihat atau coba sedikit',
  onboardingSkillIntermediateTitle: 'Lumayan Paham',
  onboardingSkillIntermediateDesc: 'Sudah bisa bikin program sederhana',
  onboardingSkillAdvancedTitle: 'Udah Paham Banget',
  onboardingSkillAdvancedDesc: 'Mau melatih dan mempertajam skill',
  onboardingStep4Bubble: 'Mau fokus belajar bahasa yang mana dulu nih?',
  onboardingStep5Bubble: (name, languageName) =>
    `Oke ${name}, kamu mau fokus bahasa ${languageName}! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kalau kamu mau, nanti tinggal pilih sendiri ya.`,
  onboardingStartNow: 'Mulai Sekarang',
  onboardingSummaryReady: 'Profil lokal dan jalur fokusmu sudah siap!',
  leagueScreenTitle: 'Kompetisi Liga',
  leagueIntroTitle: (tierName) => `Ikuti Kompetisi ${tierName}`,
  leagueIntroDesc:
    'Kumpulkan XP mingguan dari setiap pelajaran yang kamu selesaikan untuk naik dari Liga Perunggu hingga Liga Berlian.',
  leagueJoinCta: 'Lanjutkan',
  leagueNames: {
    bronze: 'Liga Perunggu',
    silver: 'Liga Perak',
    gold: 'Liga Emas',
    sapphire: 'Liga Safir',
    diamond: 'Liga Berlian',
  },
  leagueCountdownDays: (days, hours) => `Sisa ${days} hari ${hours} jam`,
  leagueCountdownHours: (hours, minutes) => `Sisa ${hours} jam ${minutes} menit`,
  leaguePromotionZone: 'Zona Promosi',
  leaguePromotionHint: '5 besar naik liga minggu depan',
  leagueDemotionZone: 'Zona Degradasi',
  leagueDemotionHint: '3 terbawah turun liga minggu depan',
  leagueYouBadge: 'Kamu',
  leagueTop5Advance: '5 teratas melaju ke liga berikutnya',
  leagueTopNAdvance: (count) => `${count} teratas melaju ke liga berikutnya`,
  leagueDiamondKeepRank: 'Pertahankan posisimu di puncak Liga Berlian',
  leaguePromotionHintN: (count) => `${count} besar naik liga minggu depan`,
  leagueDemotionHintN: (count) => `${count} terbawah turun liga minggu depan`,
  leagueRefreshAria: 'Perbarui papan peringkat liga',
  leagueOfficialEmptyTitle: 'Belum Ada Pemain Minggu Ini',
  leagueOfficialEmptyDesc:
    'Belum ada pemain di liga minggu ini. Selesaikan 1 pelajaran untuk masuk papan peringkat!',
  leagueRefreshFromGitHub: 'Muat Ulang Papan Peringkat',
  leagueRolloverPromotedTitle: (tierName) => `Naik ke ${tierName}!`,
  leagueRolloverStayedTitle: (tierName) => `Bertahan di ${tierName}`,
  leagueRolloverDemotedTitle: (tierName) => `Turun ke ${tierName}`,
  leagueRolloverSummary: (weekId, rank, xp) =>
    `Hasil pekan ${weekId}: peringkat #${rank} dengan ${xp} XP. XP mingguanmu dimulai lagi dari 0 untuk musim baru.`,
  leagueWeeklyXpUnit: 'XP',
  accountTitle: 'Akun',
  accountJoinedLabel: (dateStr) => `Bergabung ${dateStr}`,
  accountEditProfileBtn: 'Edit Profil & Avatar',
  accountSummaryHeading: 'Ringkasan',
  accountCurrentLeague: 'Liga Saat Ini',
  accountActiveCoursesHeading: 'Kursus Aktif',
  accountActiveCoursesEmpty: 'Mulai pelajaran pertamamu untuk menampilkan bahasa aktif di sini.',
  accountAchievementsHeading: 'Lencana & Pencapaian',
  accountUnlockedLabel: 'Terbuka',
  accountLockedLabel: 'Terkunci',
  achievementTitles: {
    first_step: 'Langkah Pertama',
    streak_5: 'Raja Combo',
    streak_7: 'Konsisten 7 Hari',
    streak_30: 'Legenda 30 Hari',
    flawless_5: 'Tanpa Celah',
    code_sniper_15: 'Sniper Kode',
    no_clue_10: 'Mandiri Tanpa Clue',
    combo_15: 'Kombo Membara',
    stars_15: 'Kolektor Bintang',
    stars_50: 'Kolektor 50 Bintang',
    stars_150: 'Sultan 150 Bintang',
    unit_master: 'Master Unit',
    section_conqueror: 'Penakluk Bagian',
    final_exam_grad: 'Lulusan Ujian Final',
    polyglot_3: 'Penjelajah Bahasa',
    polyglot_all_8: 'Poliglot Sejati',
    daily_goal_7: 'Pejuang Target Harian',
    syntax_explorer_20: 'Eksplorer Sintaks',
    sandbox_architect_15: 'Arsitek Sandbox',
  },
  achievementDescs: {
    first_step: 'Selesaikan 1 pelajaran pertama kamu',
    streak_5: 'Capai 5 hari beruntun atau 5x kombo jawaban',
    streak_7: 'Pertahankan streak belajar 7 hari berturut-turut',
    streak_30: 'Pertahankan streak belajar 30 hari berturut-turut',
    flawless_5: 'Selesaikan 5 pelajaran sempurna tanpa kehilangan hati',
    code_sniper_15: 'Selesaikan 15 pelajaran sempurna tanpa salah satu soal pun',
    no_clue_10: 'Selesaikan 10 pelajaran tanpa memakai satu pun Clue',
    combo_15: 'Capai 15x kombo jawaban benar beruntun',
    stars_15: 'Kumpulkan total 15 bintang dari pelajaran',
    stars_50: 'Kumpulkan total 50 bintang dari seluruh kursus',
    stars_150: 'Kumpulkan total 150 bintang dari seluruh kursus',
    unit_master: 'Tuntaskan 1 unit penuh beserta seluruh pelajarannya',
    section_conqueror: 'Tuntaskan 1 Bagian penuh (4 unit) di bahasa mana pun',
    final_exam_grad: 'Selesaikan Unit 16 Ujian Final di minimal 1 bahasa',
    polyglot_3: 'Selesaikan pelajaran di 3 bahasa pemrograman berbeda',
    polyglot_all_8: 'Selesaikan minimal 1 unit penuh di seluruh 8 bahasa',
    daily_goal_7: 'Penuhi target harian selama 7 hari berturut-turut',
    syntax_explorer_20: 'Buka dan baca 20 Ringkasan Sintaks',
    sandbox_architect_15: 'Jalankan kode di latihan ketik atau Sandbox sebanyak 15 kali',
  },
  profileEditTitle: 'Edit Profil & Avatar',
  profileAvatarSection: 'Kustomisasi Avatar',
  profileRandomizeBtn: 'Acak Avatar',
  profileBgLabel: 'Warna Latar',
  profileBaseToneLabel: 'Warna Kulit',
  profileExpressionLabel: 'Ekspresi Wajah',
  profileHairLabel: 'Gaya Rambut',
  profileHairColorLabel: 'Warna Rambut',
  profileAccessoryLabel: 'Aksesori',
  profileOutfitLabel: 'Gaya Pakaian',
  profileShirtLabel: 'Warna Baju',
  profileDisplayNameLabel: 'Nama Tampilan',
  profileUsernameLabel: 'Username',
  profileSaveBtn: 'Simpan Perubahan',
  profileSavedNotice: 'Profil dan avatar berhasil diperbarui.',
  profileQuickExportBtn: 'Ekspor Data (.json)',
  avatarExpressionLabels: ['Senyum', 'Ceria', 'Kalem', 'Keren', 'Berkedip', 'Fokus'],
  avatarOutfitLabels: ['Kaos', 'Hoodie', 'Kemeja Kerah', 'Jaket'],
  leagueProfileSheetTitle: 'Profil Peserta Liga',
  leagueProfileWeeklyXp: 'XP Mingguan',
  leagueProfileStreak: 'Beruntun',
  leagueProfileStreakDays: (days) => `${days} hari beruntun`,
  leagueProfileLeague: 'Liga Saat Ini',
  leagueRowTapHint: (name) => `Lihat profil ${name}`,
  learningExperienceTitle: 'Pengalaman Belajar',
  animationsToggle: 'Animasi',
  animationsToggleDesc: 'Transisi layar halus dan gerakan interaktif Bitty',
  motivationalToggle: 'Pesan motivasi',
  motivationalToggleDesc: 'Sapaan penyemangat personal dari Bitty saat latihan',
  motivationalHalfway: (name) => `Mantap ${name}, udah setengah jalan! Gas terus!`,
  motivationalRecovery: (name) =>
    `Santai ${name}, error itu bagian dari ngoding. Kamu pasti bisa!`,
  motivationalStreak3: (name) => `Fokus banget nih ${name}, 3 jawaban benar beruntun!`,
  motivationalStreak5: (name) => `Keren banget ${name}, 5 jawaban tanpa salah! Dikit lagi kelar!`,
  motivationalFallbackName: 'teman',
  wipeDataBtn: 'Hapus Data Aplikasi',
  wipeDataDialogTitle: 'Hapus Data Aplikasi?',
  wipeDataDialogBody:
    'Apakah kamu yakin ingin menghapus seluruh data aplikasi ini? Semua progres belajar, profil, poin, dan pengaturan akan dihapus dan aplikasi akan kembali seperti baru.',
  wipeDataConfirmBtn: 'Ya, Hapus & Keluar',
  wipedScreenTitle: 'Data Terhapus / Aplikasi Ditutup',
  wipedScreenBody:
    'Seluruh data lokal Bitloop termasuk progres, profil, poin, dan pengaturan telah dihapus bersih dari perangkat ini.',
  wipedReopenBtn: 'Buka Ulang Bitloop',
  onboardingGenderBubble: (name) =>
    `Keren ${name}! Pilih gaya avatar kamu dulu ya, biar profil dan papan ligamu makin unik.`,
  onboardingPersonalityBubble: (name) =>
    `Satu lagi ${name}, kamu pengen aku nemenin kamu dengan gaya bicara kayak gimana nih?`,
  genderLabel: 'Gaya Avatar',
  genderMale: 'Laki-laki',
  genderFemale: 'Perempuan',
  avatarMaleHairLabels: ['Pendek', 'Fade', 'Spiky', 'Belah Tengah', 'Keriting', 'Topi', 'Beanie', 'Hoodie'],
  avatarFemaleHairLabels: ['Bob', 'Panjang', 'Gelombang', 'Ponytail', 'Kepang', 'Hijab', 'Bandana', 'Topi'],
  avatarMaleAccessoryLabels: ['Polos', 'Kacamata Bulat', 'Kacamata Kotak', 'Kacamata Hitam', 'Headset', 'Visor Cyber', 'Masker', 'Anting/Pin'],
  avatarFemaleAccessoryLabels: ['Polos', 'Kacamata Bulat', 'Kacamata Kotak', 'Kacamata Hitam', 'Headset', 'Visor Cyber', 'Masker', 'Anting/Pin'],
  bittyPersonalityTitle: 'Kepribadian Bitty',
  bittyPersonalityDesc: 'Atur gaya bicara dan ekspresi wajah Bitty selama kamu belajar',
  bittyPersonalityNames: {
    normal: 'Normal',
    sinis: 'Sinis',
    menggoda: 'Menggoda',
  },
  bittyPersonalityDescs: {
    normal: 'Ramah, suportif, dan santai saat membimbing',
    sinis: 'Pedas, ngegas, nyinyir kocak ala teman tongkrongan',
    menggoda: 'Manis, perhatian, dan genit lembut ala pasangan',
  },
  typeCodePlaceholder: 'Ketik sintaks kodenya di sini...',
  typeCodeHelperLabel: 'Simbol cepat',
  predictOutputTerminalTitle: 'Konsol Output',
  multiSelectInstruction: 'Pilih semua pernyataan yang tepat',
  trueLabel: 'Benar',
  falseLabel: 'Salah',
  legalPrivacyShort: 'Privasi',
  legalTermsShort: 'Ketentuan',
  legalPrivacyTitle: 'Kebijakan Privasi',
  legalTermsTitle: 'Ketentuan Layanan',
  legalLoading: 'Memuat dokumen dari GitHub...',
  legalSourceGithub: 'Disinkronkan dari GitHub',
  legalSourceBundled: 'Salinan Bawaan',
  legalOpenGithub: 'Lihat di GitHub',
  legalLastUpdated: 'Pembaruan terakhir: Desember 2026',
  partOfTotal: (part, total) => `Bagian ${part} dari ${total}`,
  partProgressBadge: (completed, total) => `${completed}/${total} Bagian`,
  startPartWithXp: (part, xp) => `Mulai Bagian ${part} (+${xp} XP)`,
  partCompleteTitle: (part, total) => `Bagian ${part} dari ${total} Selesai`,
  partCompleteSubtitle: (remaining) =>
    `Mantap! Tinggal ${remaining} bagian lagi untuk menuntaskan level ini dan membuka langkah berikutnya.`,
  continueNextPartBtn: (nextPart, total) => `Lanjut Bagian ${nextPart} dari ${total}`,
  partRingProgressAria: (completed, total) => `Progres lingkaran ${completed} dari ${total} bagian`,
  bittyLessonTapAria: 'Ketuk Bitty untuk reaksi cepat',
  partStageLabels: {
    1: 'Dasar & Konsep',
    2: 'Latihan & Kode',
    3: 'Tantangan Cepat',
  },
  sectionLabel: (index) => `Bagian ${index}`,
  sectionUnitRange: (startUnit, endUnit) => `Unit ${startUnit}-${endUnit}`,
  sectionSwitchBtn: 'Ganti Bagian',
  sectionPickerTitle: 'Pilih Bagian Belajar',
  sectionPickerSubtitle: 'Setiap bahasa tersusun dalam 4 bagian fokus agar jalur belajar tetap ringan dan cepat.',
  sectionActiveBadge: 'Aktif',
  sectionCompletedBadge: 'Tuntas',
  sectionContinueNextBtn: (nextSection, title) => `Lanjut ke Bagian ${nextSection}: ${title}`,
  sectionTitles: [
    'Dasar',
    'Logika & Struktur',
    'Menengah & Praktik',
    'Lanjutan & Ujian Final',
  ],
  sectionDescriptions: [
    'Fondasi sintaks, variabel, percabangan, dan perulangan inti.',
    'Fungsi modular, koleksi data, dan struktur program teratur.',
    'Pola menengah, penanganan error, dan arsitektur aplikasi nyata.',
    'Topik lanjutan, optimasi performa, hingga Ujian Final penuh.',
  ],
  bittyVoiceToggle: 'Suara Bitty',
  bittyVoiceToggleDesc: 'Putar suara Bitty saat pengenalan awal dan sapaan beranda (matikan untuk mode teks saja)',
  bittyVoiceOnLabel: 'Suara Bitty Aktif',
  bittyVoiceOffLabel: 'Suara Bitty Mati (Teks Saja)',
  bittyVoiceShortOn: 'Suara',
  bittyVoiceShortOff: 'Teks Saja',
  bittyVoiceIndonesianOnlyNotice: 'Suara Bitty saat ini hanya tersedia dalam bahasa Indonesia.',
  languageAutoLabel: 'Ikuti Perangkat',
  languageIndonesiaLabel: 'Bahasa Indonesia',
  languageEnglishLabel: 'English',
  languageAutoResolvedNote: (resolvedLabel) => `Mengikuti perangkat (${resolvedLabel})`,
  fontStyleSection: 'GAYA FONT',
  fontStyleDesc: 'Pilih huruf antarmuka favoritmu. Blok kode tetap menggunakan huruf monospace yang rapi.',
  notificationsSection: 'PENGINGAT & NOTIFIKASI',
  notificationsToggle: 'Pengingat & Notifikasi',
  notificationsToggleDesc: 'Pengingat latihan harian, streak, dan hati penuh sesuai kepribadian Bitty',
  reminderTimeLabel: 'Jam Pengingat Harian',
  testNotificationBtn: 'Tes Notifikasi Bitty',
  notificationsPermissionDenied: 'Izin notifikasi browser ditolak. Pengingat tetap ditampilkan lewat banner di dalam aplikasi.',
  notificationsActiveNote: 'Aktif. Pesan otomatis menyesuaikan kepribadian Bitty dan jam perangkatmu.',
  notificationsInAppFallbackNote: 'Notifikasi sistem tidak tersedia di perangkat ini; pratinjau tampil lewat banner aplikasi.',
};

const enStrings: AppStrings = {
  settings: 'Settings',
  helpGuideAria: 'App Guide',
  aboutAppAria: 'About App',
  back: 'Back',
  backToWelcome: 'Studio Home',
  close: 'Close',
  cancel: 'Cancel',
  confirm: 'Confirm',
  continueLearning: 'Continue Learning',
  startNextLesson: 'Start Lesson',
  practiceCourse: 'Practice Again',
  allCoursesCompleted: 'All lessons completed. Practice anytime to keep your skills sharp.',
  streak: 'Streak',
  days: 'days',
  totalXp: 'Total XP',
  totalStars: 'Total Stars',
  starsLabel: 'Stars',
  starsEarned: 'Stars Earned',
  hearts: 'Hearts',
  clues: 'Clues',
  points: 'Points',
  pointShopTitle: 'Point Shop',
  pointShopShort: 'Point Shop',
  pointShopDesc: 'Exchange Points for Hearts (50 Points) or Clues (25 Points)',
  pointShopSubtitle: 'Earn Points from lessons (+25), Unit Checkpoints (+60), Final Boss (+120), and streak bonuses.',
  exchangeHeartBtn: 'Exchange 50 Points (+1 Heart)',
  exchangeClueBtn: 'Exchange 25 Points (+1 Clue)',
  exchangeHeartFull: 'Hearts are already full (5/5)',
  exchangeHeartSuccess: '+1 Heart added! Ready to keep coding.',
  exchangeClueSuccess: '+1 Clue added! Use it whenever you get stuck.',
  exchangeInsufficientPoints: 'Not enough Points for this exchange yet.',
  cooldownHeartsTitle: 'Out of Hearts',
  cooldownCluesTitle: 'Out of Clues',
  cooldownBody: 'Hearts regenerate automatically (+1 every 30 min, max 5/5). You can also exchange Points or redeem a bonus code below.',
  cooldownTimerLabel: 'Automatic recharge in',
  cooldownAutoReady: 'Ready to restore now!',
  heartRegenLabel: 'Next +1 Heart in',
  heartRegenNote: 'Regenerates 1 heart every 30 min (max 5/5)',
  askAwanHint: 'Have an event or special token code? Enter it below to claim Hearts, Clues, or Points.',
  redeemSectionTitle: 'Redeem Code',
  redeemPlaceholder: 'Enter redeem code...',
  redeemButton: 'Redeem',
  redeemChecking: 'Verifying...',
  redeemInvalid: 'Invalid code. Double-check the characters and try again.',
  redeemAlreadyUsed: 'This code has already been claimed on this device.',
  redeemExpired: 'This code has expired and can no longer be claimed.',
  redeemWrongDevice: 'This token is locked to another device.',
  redeemDeviceIdLabel: 'Device ID',
  redeemCopyDeviceId: 'Copy',
  redeemCopiedDeviceId: 'Copied',
  redeemSuccessSummary: (parts, label) =>
    label ? `${label}: ${parts} added!` : `Success! ${parts} added to your profile.`,
  redeemHeartsFullLabel: 'Hearts full (5/5)',
  redeemSuccessHearts: (amount) => `Success! +${amount} Hearts added to your local profile.`,
  redeemSuccessClues: (amount) => `Success! +${amount} Clues added to your local profile.`,
  redeemSuccessPoints: (amount) => `Success! +${amount} Points added to your balance.`,
  aboutTitle: 'About Bitloop',
  aboutSubtitle: 'Created by Awan',
  aboutMessage: 'Hi! I am Awan, the creator of Bitloop. I built this app so learning to code feels light, fun, and ready anytime without ads or accounts.',
  aboutConnectLabel: 'Connect with Awan',
  aboutGithubSub: 'github.com/gueawan',
  aboutTiktokSub: '@gueawan',
  aboutInstagramSub: 'Awan Instagram',
  aboutOfflineNote: 'Zero ads, zero accounts, and your learning progress stays safely on your device.',
  courses: 'Courses',
  allCourses: 'All Courses',
  allCoursesDesc: '8 programming languages with 16 progressive units to Final Boss',
  allCoursesDescDynamic: (languageCount, unitCount) =>
    `${languageCount} programming languages with ${unitCount} progressive units to Final Boss`,
  cheatSheetsLibrary: 'Cheat Sheets',
  cheatSheetsLibraryDesc: 'Quick syntax reference library from unlocked course units',
  cheatSheetsEmpty: 'No unlocked cheat sheets yet.',
  unlockedUnitsLabel: (unlocked, total) => `${unlocked}/${total} units unlocked`,
  unitLockedHint: 'Complete the previous unit to unlock this cheat sheet.',
  offlineStudioBadge: 'CODING STUDIO',
  welcomeTagline: 'Bite-sized coding drills along structured paths from beginner to Final Boss for Python, JS, TS, C++, Web, Java, SQL, and Go.',
  importProgressShort: 'Import Progress',
  importProgressShortDesc: 'Restore a local .json backup file',
  importProgressCompactDesc: '.json backup',
  continueLearningDesc: 'Jump straight to your active lesson',
  activeCourseLabel: 'Active Course',
  recentCoursesTitle: 'Recently Played Courses',
  recentCoursesEmpty: 'No lessons completed yet. Start your first session to begin tracking XP and daily streaks.',
  startFirstCourse: 'Start First Course',
  dockTabRecent: 'Recent',
  dockTabStats: 'Stats',
  dockStartFirstLesson: 'Start first lesson',
  releaseNotesShort: 'Release Notes',
  completedCount: (done, total) => `${done}/${total} Completed`,
  unitProgressCount: (done, total) => `${done}/${total} lessons`,
  dailyGoalLabel: (minutes) => `Daily goal: ${minutes} min`,
  offlineReady: '',
  unitLabel: (index) => `Unit ${index}`,
  unitCheckpointLabel: 'Unit Checkpoint',
  finalBossLabel: 'Final Boss',
  cheatSheet: 'Cheat Sheet',
  openCheatSheet: 'Open Cheat Sheet',
  livePreviewLabel: 'Live Preview (Sandboxed)',
  lessonStatusCompleted: 'Completed',
  lessonStatusActive: 'Next Up',
  lessonStatusLocked: 'Locked',
  startNodeCallout: 'START',
  lessonOfTotal: (index, total) => `Lesson ${index} of ${total}`,
  startLessonWithXp: (xp) => `Start +${xp} XP`,
  replayLessonWithXp: (xp) => `Practice +${xp} XP`,
  bonusChestTitle: 'Bonus Chest',
  bonusChestLocked: 'Complete the previous lesson to unlock this chest.',
  bonusChestUnlockedDesc: 'Unit progress reward ready to claim!',
  bonusChestClaimBtn: 'Claim +30 Points',
  bonusChestClaimed: 'Already claimed (+30 Points)',
  bonusChestRewardToast: '+30 Bonus Points!',
  bittyPathTips: [
    'Tap the active lesson circle to preview details and jump right in!',
    'Do not miss the Bonus Chest mid-unit for +30 free Points!',
    'Tap the Cheat Sheet icon on any unit banner whenever you want a quick syntax recap.',
  ],
  outOfHeartsTitle: 'Out of Hearts',
  outOfHeartsBody: 'You are out of Hearts/Clues. Take a 5-hour break to recharge automatically, or exchange your Points.',
  practiceToRefill: 'Practice to Refill',
  refillSessionBanner: 'Practice to Refill mode: hearts will not decrease',
  checkAnswer: 'Check Answer',
  continueBtn: 'Continue',
  correctTitle: 'Correct',
  incorrectTitle: 'Not Quite Right',
  whyHeading: 'Why?',
  whyItFailed: 'Why it failed',
  bittyThinkingLabel: 'Bitty is thinking through a clue',
  bittyHappyLabel: 'Bitty celebrates your right answer',
  bittyDiagnoseLabel: 'Bitty diagnoses the code mistake',
  bittyWelcomeGreeting: 'Hi! I am Bitty. I am here to help you learn coding.',
  bittyWelcomeTips: [
    'Open All Courses to explore 8 complete programming languages including Go.',
    'Answer 3 or 5 questions in a row without mistakes to earn Bonus XP and Points!',
    'Visit the Point Shop anytime to exchange Points for extra Hearts or Clues.',
    'Conquer Unit 16 Final Boss for +120 XP and +120 Points!',
  ],
  bittyTapAria: 'Tap Bitty for an encouraging coding tip',
  loadingCourseModule: 'Loading course module...',
  comboBadge: (count) => `${count}x Streak`,
  comboMilestone3Title: '3 in a Row! +10 XP & +10 Points',
  comboMilestone5Title: '5 Straight! +20 XP & +20 Points',
  comboMilestonePerfectTitle: 'Flawless! +30 XP & +30 Points',
  comboBonusXpSummary: (xp) => `Includes +${xp} Streak Bonus`,
  comboBonusPointsSummary: (pts) => `Includes +${pts} Streak Bonus`,
  hintButton: 'Clue',
  hintStage1Title: 'Concept Clue',
  hintStage2Applied: 'Visual assist applied.',
  hintCluesRemaining: (count) => `${count} Clues left`,
  hintOutOfClues: 'You are out of Clues. Exchange 25 Points or wait for the 5-hour recharge.',
  hintAlreadyMax: 'All clue stages are already active for this question.',
  exitLessonTitle: 'Leave This Lesson?',
  exitLessonBody: 'Your progress in this lesson session will not be saved if you leave now.',
  exitLessonConfirm: 'Leave',
  stayInLesson: 'Keep Learning',
  arrangePlaceholder: 'Tap code chips below to assemble your line of code here.',
  tapLineToReportBug: 'Tap the line of code that contains a syntax or logic bug.',
  matchPairsInstruction: 'Select an item on the left column, then tap its matching meaning on the right.',
  matchPairsProgress: (matched, total) => `${matched}/${total} pairs matched`,
  mismatchTryAgain: 'Those items do not match. Check their purpose and try again.',
  lessonCompleteTitle: 'Lesson Complete',
  practiceCompleteTitle: 'Hearts Restored',
  lessonCompleteSubtitle: 'Your progress has been saved locally on this device.',
  practiceCompleteSubtitle: 'Practice finished. All 5 hearts are restored so you can continue learning.',
  xpEarned: 'XP Earned',
  pointsEarned: 'Points Earned',
  accuracy: 'Accuracy',
  bestCombo: 'Best Streak',
  heartsRestored: 'Hearts Restored',
  backToPath: 'Back to Path',
  settingsTitle: 'Settings',
  themeSection: 'THEME',
  darkPresetsLabel: 'Dark Presets',
  lightPresetsLabel: 'Light Presets',
  languageSection: 'LANGUAGE',
  learningSection: 'LEARNING & EXPERIENCE',
  soundEffects: 'Interaction Sounds',
  soundEffectsDesc: 'Soft tactile tones when tapping blocks, streaks, and checking answers',
  sfxVolumeLabel: 'SFX Volume',
  sfxVolumeMuted: 'Muted',
  hapticFeedback: 'Haptic Vibration',
  hapticFeedbackDesc: 'Subtle vibration feedback on supported devices',
  codeFontSize: 'Code Font Size',
  fontSizeSmall: 'Small',
  fontSizeMedium: 'Medium',
  fontSizeLarge: 'Large',
  dailyGoal: 'Daily Goal',
  minutesShort: 'min',
  storageSection: 'STORAGE (LOCAL BACKUP)',
  exportProgress: 'Export Progress (.json)',
  importProgress: 'Import Progress (.json)',
  resetProgress: 'Reset Progress',
  exportSuccess: 'Progress backup file downloaded successfully.',
  importSuccess: 'Progress restored from backup file.',
  importErrorInvalid: 'Invalid backup file. Make sure you select a valid .json progress export from this app.',
  resetDialogTitle: 'Reset All Progress?',
  resetDialogBody: 'All XP, streak days, Points, and completed lessons will be reset to zero. This action cannot be undone.',
  resetConfirmBtn: 'Yes, Reset',
  resetSuccess: 'Learning progress has been reset.',
  updatesSection: 'UPDATES & VERSION',
  appVersionLabel: 'App Version',
  contentVersionLabel: 'Content Version',
  checkUpdates: 'Check for Updates',
  updateDialogTitle: 'App & Content Updates',
  updateChecking: 'Checking for updates from GitHub (about.json)...',
  updateUpToDate: 'Up to Date',
  updateUpToDateDesc: 'Your app version and all local course packages are already up to date.',
  updateOfflineTitle: 'Network Connection Error',
  updateOfflineDesc: 'Could not reach GitHub right now. Make sure your device has internet access and try again.',
  updateTimeoutTitle: 'Request Timed Out',
  updateTimeoutDesc: 'The update server did not respond in time. Check your connection and try again.',
  updateHttpErrorTitle: (status) => `Failed to Load Update Data (HTTP ${status})`,
  updateHttpErrorDesc: (status) =>
    status === 404
      ? 'The update configuration file (about.json) was not found in the GitHub repository (HTTP 404).'
      : `GitHub returned HTTP ${status} while checking for updates.`,
  updateInvalidJsonTitle: 'Invalid Update Data Format',
  updateInvalidJsonDesc: 'The server response is not a valid update JSON payload. Check the structure of about.json in the repository.',
  updateDiagnosticLabel: 'Detail',
  updateAvailableTitle: 'Update Available',
  updateContentApplied: (version) => `Course content updated to v${version}.`,
  updateApkAvailable: (version) => `New APK release v${version} is available on GitHub Releases.`,
  downloadAndInstall: 'Download & Install',
  downloadingApk: (percent) => `Downloading APK package (${percent}%)...`,
  apkReadyNotice: 'Release APK package prepared. In the Flutter Android build, this opens the Android package installer directly.',
  retryCheck: 'Try Again',
  splashLoading: 'Preparing coding studio...',
  startupCheckingUpdates: 'Checking for app updates...',
  startupDownloadingUpdate: (percent) => `Downloading content update (${percent}%)...`,
  startupUpdateDownloaded: 'Update downloaded',
  startupNoUpdates: 'No updates available',
  tourSkip: 'Skip',
  tourBack: 'Back',
  tourNext: 'Next',
  tourFinish: 'Finish',
  tourSteps: [
    {
      title: 'Welcome to Bitloop & Bitty',
      description: 'Bitloop is a coding studio with 8 languages. Tap Bitty anytime for tips in your chosen personality mode.',
    },
    {
      title: 'Courses 3D Folder',
      description: 'Open this 3D folder to browse all 8 languages structured across 16 progressive units in 4 Sections to the Final Boss.',
    },
    {
      title: 'Syntax Summary Folder',
      description: 'Open quick syntax references from every unlocked unit whenever you need a refresher.',
    },
    {
      title: 'Continue Learning & Import',
      description: 'Jump right back into your active lesson or restore a saved .json progress backup from your device.',
    },
    {
      title: '4-Tab Bottom Navigation',
      description: 'Switch smoothly between Home, your Learn path, weekly League competitions, and your Account.',
    },
    {
      title: 'Account, Avatar & Settings',
      description: 'Theme presets, SFX volume, Bitty personality, and your Profile & Avatar studio live cleanly inside the Account tab.',
    },
  ],
  emptyCoursesTitle: 'No Courses Found',
  emptyCoursesDesc: 'Local bundled courses could not be found. Reload default bundled content to continue.',
  reloadCourses: 'Reload Courses',
  loadingCourses: 'Loading courses...',
  errorLoadingTitle: 'Failed to Load Courses',
  errorLoadingDesc: 'An error occurred while reading the local course data. Reload the bundled courses to recover.',
  viewReleaseNotes: 'Release Notes',
  releaseNotesTitle: 'Release Notes',
  releaseNotesInfoNote: 'Bitloop saves progress directly on your device with zero accounts, zero ads, and zero API keys.',
  releaseNotesChangelogLink: 'CHANGELOG.md',
  releaseNotesLatestBadge: 'LATEST',
  releaseNotesDontShowAgain: "Don't show again",
  releaseNotesStartLearning: 'Start Learning',
  releaseNotesSyncing: 'Syncing GitHub releases...',
  releaseNotesOfflineBadge: 'Local Notes',
  releaseNotesOpenAria: (version) => `Open Bitloop ${version} release notes`,
  importSheetTitle: 'Import Progress',
  importSheetDesc: 'Choose a Bitloop .json backup file to restore your XP, streak, Points, stars, and completed lessons.',
  importSheetPickFile: 'Choose Backup File (.json)',
  importSheetFileHint: 'Supported format: bitloop_progress_backup_*.json',
  questionTypeLabels: {
    arrange_blocks: 'Arrange Code Blocks',
    fill_blank: 'Fill in the Blank',
    bug_hunter: 'Bug Hunter',
    match_pairs: 'Match Pairs',
    type_code: 'Type Code',
    predict_output: 'Predict Output',
    multi_select: 'Select All Valid',
    true_false: 'True or False',
  },
  navHome: 'Home',
  navLearn: 'Learn',
  navCompetition: 'Leagues',
  navAccount: 'Account',
  onboardingStepLabel: (step, total) => `Step ${step} of ${total}`,
  onboardingStep1Bubble:
    'Hi! I am Bitty, nice to meet you. I will be your coding buddy here. What is your name?',
  onboardingNamePlaceholder: 'Type your name, e.g. Awan...',
  onboardingNameLabel: 'Your Name',
  onboardingContinue: 'Continue',
  onboardingStep2Bubble: (name) => `Hi ${name}! Why are you learning to code?`,
  onboardingGoalSchool: 'School & University',
  onboardingGoalCareer: 'Career & Job Prep',
  onboardingGoalProjects: 'Build Apps & Projects',
  onboardingGoalHobby: 'Logic & Hobby',
  onboardingStep3Bubble: 'How familiar are you with coding?',
  onboardingSkillBeginnerTitle: 'Complete Beginner',
  onboardingSkillBeginnerDesc: 'Never coded before',
  onboardingSkillBasicTitle: 'Know the Basics',
  onboardingSkillBasicDesc: 'Tried a little bit before',
  onboardingSkillIntermediateTitle: 'Comfortable',
  onboardingSkillIntermediateDesc: 'Can build simple programs',
  onboardingSkillAdvancedTitle: 'Experienced',
  onboardingSkillAdvancedDesc: 'Sharpening and drilling skills',
  onboardingStep4Bubble: 'Which language do you want to focus on first?',
  onboardingStep5Bubble: (name, languageName) =>
    `Got it ${name}, you will focus on ${languageName}! Let us jump in, and remember you can also learn any other language anytime you want.`,
  onboardingStartNow: 'Start Now',
  onboardingSummaryReady: 'Your local profile and focus track are ready!',
  leagueScreenTitle: 'League Competition',
  leagueIntroTitle: (tierName) => `Join the ${tierName} Competition`,
  leagueIntroDesc:
    'Earn weekly XP from every completed lesson to climb from Bronze League all the way to Diamond League.',
  leagueJoinCta: 'Continue',
  leagueNames: {
    bronze: 'Bronze League',
    silver: 'Silver League',
    gold: 'Gold League',
    sapphire: 'Sapphire League',
    diamond: 'Diamond League',
  },
  leagueCountdownDays: (days, hours) => `${days}d ${hours}h left`,
  leagueCountdownHours: (hours, minutes) => `${hours}h ${minutes}m left`,
  leaguePromotionZone: 'Promotion Zone',
  leaguePromotionHint: 'Top 5 advance next week',
  leagueDemotionZone: 'Demotion Zone',
  leagueDemotionHint: 'Bottom 3 drop next week',
  leagueYouBadge: 'You',
  leagueTop5Advance: 'Top 5 advance to the next league',
  leagueTopNAdvance: (count) => `Top ${count} advance to the next league`,
  leagueDiamondKeepRank: 'Hold your spot at the top of Diamond League',
  leaguePromotionHintN: (count) => `Top ${count} advance next week`,
  leagueDemotionHintN: (count) => `Bottom ${count} drop next week`,
  leagueRefreshAria: 'Refresh league leaderboard',
  leagueOfficialEmptyTitle: 'No Players This Week Yet',
  leagueOfficialEmptyDesc:
    'No players in this week\'s league yet. Complete 1 lesson to join the leaderboard!',
  leagueRefreshFromGitHub: 'Refresh Leaderboard',
  leagueRolloverPromotedTitle: (tierName) => `Promoted to ${tierName}!`,
  leagueRolloverStayedTitle: (tierName) => `Stayed in ${tierName}`,
  leagueRolloverDemotedTitle: (tierName) => `Moved to ${tierName}`,
  leagueRolloverSummary: (weekId, rank, xp) =>
    `Week ${weekId} recap: finished #${rank} with ${xp} XP. Weekly XP has reset to 0 for the new season.`,
  leagueWeeklyXpUnit: 'XP',
  accountTitle: 'Account',
  accountJoinedLabel: (dateStr) => `Joined ${dateStr}`,
  accountEditProfileBtn: 'Edit Profile & Avatar',
  accountSummaryHeading: 'Summary',
  accountCurrentLeague: 'Current League',
  accountActiveCoursesHeading: 'Active Courses',
  accountActiveCoursesEmpty: 'Start your first lesson to see your active languages here.',
  accountAchievementsHeading: 'Badges & Achievements',
  accountUnlockedLabel: 'Unlocked',
  accountLockedLabel: 'Locked',
  achievementTitles: {
    first_step: 'First Steps',
    streak_5: 'Streak Keeper',
    streak_7: '7-Day Consistency',
    streak_30: '30-Day Legend',
    flawless_5: 'Flawless Five',
    code_sniper_15: 'Code Sniper',
    no_clue_10: 'Solo Coder',
    combo_15: 'Blazing Combo',
    stars_15: 'Star Collector',
    stars_50: '50-Star Collector',
    stars_150: '150-Star Master',
    unit_master: 'Unit Master',
    section_conqueror: 'Section Conqueror',
    final_exam_grad: 'Final Exam Graduate',
    polyglot_3: 'Language Explorer',
    polyglot_all_8: 'True Polyglot',
    daily_goal_7: 'Daily Goal Champion',
    syntax_explorer_20: 'Syntax Explorer',
    sandbox_architect_15: 'Sandbox Architect',
  },
  achievementDescs: {
    first_step: 'Complete your very first coding lesson',
    streak_5: 'Reach a 5-day streak or 5x answer combo',
    streak_7: 'Maintain a 7-day consecutive coding streak',
    streak_30: 'Maintain a 30-day consecutive coding streak',
    flawless_5: 'Complete 5 perfect lessons without losing a heart',
    code_sniper_15: 'Complete 15 perfect lessons with zero mistakes',
    no_clue_10: 'Complete 10 lessons without using a single Clue',
    combo_15: 'Hit a 15x consecutive correct answer combo',
    stars_15: 'Collect 15 total stars across lessons',
    stars_50: 'Collect 50 total stars across all courses',
    stars_150: 'Collect 150 total stars across all courses',
    unit_master: 'Finish 1 complete unit with all its lessons',
    section_conqueror: 'Complete 1 full Section (4 units) in any language',
    final_exam_grad: 'Pass the Unit 16 Final Exam in at least 1 language',
    polyglot_3: 'Complete lessons in 3 different programming languages',
    polyglot_all_8: 'Complete at least 1 full unit across all 8 languages',
    daily_goal_7: 'Meet your daily practice goal 7 days in a row',
    syntax_explorer_20: 'Open and study 20 Syntax Cheat Sheets',
    sandbox_architect_15: 'Run or submit typed code in the Sandbox 15 times',
  },
  profileEditTitle: 'Edit Profile & Avatar',
  profileAvatarSection: 'Avatar Studio',
  profileRandomizeBtn: 'Randomize',
  profileBgLabel: 'Backdrop',
  profileBaseToneLabel: 'Skin Tone',
  profileExpressionLabel: 'Expression',
  profileHairLabel: 'Hair Style',
  profileHairColorLabel: 'Hair Color',
  profileAccessoryLabel: 'Accessory',
  profileOutfitLabel: 'Outfit Style',
  profileShirtLabel: 'Shirt Color',
  profileDisplayNameLabel: 'Display Name',
  profileUsernameLabel: 'Username',
  profileSaveBtn: 'Save Changes',
  profileSavedNotice: 'Profile and avatar updated.',
  profileQuickExportBtn: 'Export Data (.json)',
  avatarExpressionLabels: ['Smile', 'Cheerful', 'Calm', 'Smirk', 'Wink', 'Focused'],
  avatarOutfitLabels: ['T-Shirt', 'Hoodie', 'Collared Shirt', 'Jacket'],
  leagueProfileSheetTitle: 'League Competitor',
  leagueProfileWeeklyXp: 'Weekly XP',
  leagueProfileStreak: 'Streak',
  leagueProfileStreakDays: (days) => (days === 1 ? '1 day streak' : `${days} day streak`),
  leagueProfileLeague: 'Current League',
  leagueRowTapHint: (name) => `View ${name} profile`,
  learningExperienceTitle: 'Learning Experience',
  animationsToggle: 'Animations',
  animationsToggleDesc: 'Smooth screen transitions and Bitty motion effects',
  motivationalToggle: 'Motivational Messages',
  motivationalToggleDesc: 'Personal encouraging popups from Bitty during lessons',
  motivationalHalfway: (name) => `Great pace ${name}, halfway there! Keep going!`,
  motivationalRecovery: (name) =>
    `Take it easy ${name}, bugs are part of coding. You got this!`,
  motivationalStreak3: (name) => `Sharp focus ${name}, 3 right answers in a row!`,
  motivationalStreak5: (name) => `Awesome run ${name}, 5 straight without a miss!`,
  motivationalFallbackName: 'friend',
  wipeDataBtn: 'Delete App Data',
  wipeDataDialogTitle: 'Delete App Data?',
  wipeDataDialogBody:
    'Are you sure you want to delete all app data? All learning progress, profile, points, and settings will be permanently wiped and the app will reset to factory state.',
  wipeDataConfirmBtn: 'Yes, Delete & Exit',
  wipedScreenTitle: 'Data Deleted / App Closed',
  wipedScreenBody:
    'All local Bitloop data including progress, profile, points, and settings has been completely cleared from this device.',
  wipedReopenBtn: 'Reopen Bitloop',
  onboardingGenderBubble: (name) =>
    `Awesome ${name}! Pick your avatar style and customize how you look on your profile and league board.`,
  onboardingPersonalityBubble: (name) =>
    `One more thing ${name}, what kind of coaching personality should I use with you?`,
  genderLabel: 'Avatar Style',
  genderMale: 'Male',
  genderFemale: 'Female',
  avatarMaleHairLabels: ['Short', 'Fade', 'Spiky', 'Middle Part', 'Curly', 'Cap', 'Beanie', 'Hoodie'],
  avatarFemaleHairLabels: ['Bob', 'Long', 'Wave', 'Ponytail', 'Braids', 'Hijab', 'Bandana', 'Cap'],
  avatarMaleAccessoryLabels: ['None', 'Round Glasses', 'Square Glasses', 'Sunglasses', 'Headset', 'Cyber Visor', 'Mask', 'Earrings/Pin'],
  avatarFemaleAccessoryLabels: ['None', 'Round Glasses', 'Square Glasses', 'Sunglasses', 'Headset', 'Cyber Visor', 'Mask', 'Earrings/Pin'],
  bittyPersonalityTitle: 'Bitty Personality',
  bittyPersonalityDesc: 'Choose Bitty tone and animated facial expressions during practice',
  bittyPersonalityNames: {
    normal: 'Normal',
    sinis: 'Sarcastic',
    menggoda: 'Flirty',
  },
  bittyPersonalityDescs: {
    normal: 'Friendly, encouraging, and relaxed coding companion',
    sinis: 'Blunt, witty, roast-style friend banter when you slip',
    menggoda: 'Sweet, attentive, and playfully charming encouragement',
  },
  typeCodePlaceholder: 'Type the exact code syntax here...',
  typeCodeHelperLabel: 'Quick symbols',
  predictOutputTerminalTitle: 'Console Output',
  multiSelectInstruction: 'Select all valid statements',
  trueLabel: 'True',
  falseLabel: 'False',
  legalPrivacyShort: 'Privacy',
  legalTermsShort: 'Terms',
  legalPrivacyTitle: 'Privacy Policy',
  legalTermsTitle: 'Terms of Service',
  legalLoading: 'Loading document from GitHub...',
  legalSourceGithub: 'Synced from GitHub',
  legalSourceBundled: 'Bundled Copy',
  legalOpenGithub: 'View on GitHub',
  legalLastUpdated: 'Last updated: December 2026',
  partOfTotal: (part, total) => `Part ${part} of ${total}`,
  partProgressBadge: (completed, total) => `${completed}/${total} Parts`,
  startPartWithXp: (part, xp) => `Start Part ${part} (+${xp} XP)`,
  partCompleteTitle: (part, total) => `Part ${part} of ${total} Complete`,
  partCompleteSubtitle: (remaining) =>
    remaining === 1
      ? 'Nice work! Just 1 more part left to complete this level and unlock the next step.'
      : `Nice work! ${remaining} more parts left to complete this level and unlock the next step.`,
  continueNextPartBtn: (nextPart, total) => `Continue to Part ${nextPart} of ${total}`,
  partRingProgressAria: (completed, total) => `Circular progress ${completed} of ${total} parts`,
  bittyLessonTapAria: 'Tap Bitty for a quick reaction',
  partStageLabels: {
    1: 'Core & Basics',
    2: 'Code Practice',
    3: 'Mastery Drill',
  },
  sectionLabel: (index) => `Section ${index}`,
  sectionUnitRange: (startUnit, endUnit) => `Units ${startUnit}-${endUnit}`,
  sectionSwitchBtn: 'Switch Section',
  sectionPickerTitle: 'Choose Learning Section',
  sectionPickerSubtitle: 'Every language is split into 4 focused sections so your learning path stays fast and uncluttered.',
  sectionActiveBadge: 'Active',
  sectionCompletedBadge: 'Done',
  sectionContinueNextBtn: (nextSection, title) => `Continue to Section ${nextSection}: ${title}`,
  sectionTitles: [
    'Foundations',
    'Logic & Structures',
    'Intermediate & Practice',
    'Advanced & Final Exam',
  ],
  sectionDescriptions: [
    'Core syntax, variables, branching, and essential loops.',
    'Modular functions, collections, and clean program structure.',
    'Intermediate patterns, error handling, and practical architecture.',
    'Advanced topics, performance tuning, and the comprehensive Final Boss.',
  ],
  bittyVoiceToggle: 'Bitty Voice',
  bittyVoiceToggleDesc: 'Play spoken Bitty voice lines during onboarding and welcome greetings (turn off for text-only mode)',
  bittyVoiceOnLabel: 'Bitty Voice On',
  bittyVoiceOffLabel: 'Bitty Voice Off (Text Only)',
  bittyVoiceShortOn: 'Voice',
  bittyVoiceShortOff: 'Text Only',
  bittyVoiceIndonesianOnlyNotice: "Bitty's voice is currently available in Indonesian only.",
  languageAutoLabel: 'Follow Device',
  languageIndonesiaLabel: 'Bahasa Indonesia',
  languageEnglishLabel: 'English',
  languageAutoResolvedNote: (resolvedLabel) => `Following device (${resolvedLabel})`,
  fontStyleSection: 'FONT STYLE',
  fontStyleDesc: 'Pick your preferred interface typeface. Code blocks always stay crisp monospace.',
  notificationsSection: 'REMINDERS & NOTIFICATIONS',
  notificationsToggle: 'Reminders & Notifications',
  notificationsToggleDesc: 'Daily practice, streak-at-risk, and full-hearts nudges written in Bitty personality',
  reminderTimeLabel: 'Daily Reminder Time',
  testNotificationBtn: 'Test Bitty Notification',
  notificationsPermissionDenied: 'Browser notification permission is blocked. Alerts will still appear as in-app banners.',
  notificationsActiveNote: 'Active. Messages adapt to your Bitty personality and local device time.',
  notificationsInAppFallbackNote: 'System notifications are unavailable here; alerts display via in-app banner.',
};

export function getStrings(locale: AppLocale): AppStrings {
  return locale === 'en' ? enStrings : idStrings;
}

export function pickText(text: LocalizedText, locale: AppLocale): string {
  return text[locale] || text.en || text.id;
}

export function getCodeFontPx(size: CodeFontSize): number {
  switch (size) {
    case 'small':
      return 13;
    case 'large':
      return 18;
    case 'medium':
    default:
      return 15;
  }
}
