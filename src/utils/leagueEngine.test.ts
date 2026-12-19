import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSE_CATALOG } from '../data/courseIndex';
import { getStrings } from '../l10n/strings';
import { createInitialProgress, validateProgressBackup } from './lessonEngine';
import {
  buildWeeklyLeaderboard,
  clampAvatarConfig,
  computeAchievements,
  createDefaultLeagueState,
  createDefaultProfile,
  generateUsernameFromName,
  getLocalWeekKey,
  getWeekCountdown,
  hasOfficialLeagueStandings,
  LEAGUE_ORDER,
  randomizeAvatarConfig,
  reconcileWeeklyLeagueRollover,
} from './leagueEngine';
import { parseRemoteLeaguesJson } from '../services/leagueService';

function createOfficialGithubDataset(
  tierKey: 'bronze' | 'silver' | 'gold' | 'diamond',
  weekId = '2026-W51'
) {
  const rivals = Array.from({ length: 14 }, (_, idx) => ({
    id: `gh_${tierKey}_${idx + 1}`,
    name: `Official Player ${idx + 1}`,
    username: `player${idx + 1}`,
    xp: 700 - idx * 45,
    streak: 2 + idx,
    avatarSeed: idx % 2 === 0 ? `m_off_${idx}` : `f_off_${idx}`,
  }));

  const parsed = parseRemoteLeaguesJson({
    weekId,
    seasonTitle: { id: 'Musim Resmi', en: 'Official Season' },
    endsAt: '2026-12-27T23:59:59Z',
    tiers: {
      [tierKey]: {
        promotionTop: tierKey === 'diamond' ? 0 : 5,
        demotionBottom: tierKey === 'bronze' ? 0 : 3,
        players: rivals,
      },
    },
  });
  assert.ok(parsed);
  return parsed;
}

test('generates clean usernames and clamps avatar config bounds safely', () => {
  assert.equal(generateUsernameFromName('  Awan Dev! '), 'awandev');
  assert.equal(generateUsernameFromName('!@#'), 'coder');

  // Backward-compatible legacy 6-field migration + expanded bounds
  const clamped = clampAvatarConfig({
    bgIndex: 99,
    skinIndex: -5,
    hairStyle: 10,
    accessory: -1,
    shirtIndex: 4,
  });
  assert.deepEqual(clamped, {
    gender: 'male',
    bgIndex: 7,
    skinIndex: 0,
    expression: 0,
    hairStyle: 7,
    hairColor: 0,
    accessory: 0,
    outfitStyle: 0,
    shirtIndex: 4,
  });

  const clampedFemale = clampAvatarConfig({
    gender: 'female',
    expression: 99,
    hairStyle: 99,
    hairColor: 99,
    accessory: 99,
    outfitStyle: 99,
    shirtIndex: 99,
  });
  assert.equal(clampedFemale.gender, 'female');
  assert.equal(clampedFemale.expression, 5);
  assert.equal(clampedFemale.hairStyle, 7);
  assert.equal(clampedFemale.hairColor, 6);
  assert.equal(clampedFemale.accessory, 7);
  assert.equal(clampedFemale.outfitStyle, 3);
  assert.equal(clampedFemale.shirtIndex, 7);

  // Randomizer respects gender lock and stays strictly in valid bounds
  const randFemale = randomizeAvatarConfig('female', () => 0.999);
  assert.equal(randFemale.gender, 'female');
  assert.equal(randFemale.bgIndex, 7);
  assert.equal(randFemale.skinIndex, 5);
  assert.equal(randFemale.expression, 5);
  assert.equal(randFemale.hairStyle, 7);
  assert.equal(randFemale.hairColor, 6);
  assert.equal(randFemale.accessory, 7);
  assert.equal(randFemale.outfitStyle, 3);
  assert.equal(randFemale.shirtIndex, 7);
});

test('weekly leaderboard shows zero dummy rivals when GitHub dataset is absent and ranks official GitHub players accurately', () => {
  const profile = {
    ...createDefaultProfile(new Date('2026-12-20T12:00:00Z')),
    displayName: 'Awan',
    username: 'awan',
  };
  const silverLeague = {
    tier: 'silver' as const,
    joined: true,
    weekKey: '2026-W51',
    weeklyXp: 999,
  };

  // Without official GitHub data, zero simulated/dummy rivals are fabricated
  assert.equal(hasOfficialLeagueStandings(null, 'silver'), false);
  assert.deepEqual(buildWeeklyLeaderboard(silverLeague, profile, null, 11), []);

  // With official GitHub dataset, user merges cleanly with official standings
  const silverOfficial = createOfficialGithubDataset('silver');
  assert.equal(hasOfficialLeagueStandings(silverOfficial, 'silver'), true);
  assert.equal(hasOfficialLeagueStandings(silverOfficial, 'gold'), false);

  const board = buildWeeklyLeaderboard(silverLeague, profile, silverOfficial, 11);
  assert.equal(board.length, 15);
  assert.equal(board[0].isCurrentUser, true);
  assert.equal(board[0].name, 'Awan');
  assert.equal(board[0].rank, 1);
  assert.equal(board[0].streak, 11);
  assert.equal(board[0].zone, 'promotion');
  assert.ok(board[1].streak >= 1);

  // Verify zero old dummy names appear anywhere
  const forbiddenDummyNames = ['Hana Kusuma', 'Kira Santoso', 'Bagas Permana', 'Reza Kurniawan', 'Maya Lestari'];
  for (const row of board) {
    assert.equal(forbiddenDummyNames.includes(row.name), false);
  }

  // Ranks 1..5 promote, ranks 6..12 safe, ranks 13..15 demote in Silver
  assert.equal(board[4].zone, 'promotion');
  assert.equal(board[5].zone, 'safe');
  assert.equal(board[11].zone, 'safe');
  assert.equal(board[12].zone, 'demotion');
  assert.equal(board[14].zone, 'demotion');

  // Bronze never demotes; Diamond never promotes
  const bronzeOfficial = createOfficialGithubDataset('bronze');
  const bronzeBoard = buildWeeklyLeaderboard(
    { tier: 'bronze', joined: true, weekKey: '2026-W51', weeklyXp: 0 },
    profile,
    bronzeOfficial
  );
  assert.equal(bronzeBoard.some((r) => r.zone === 'demotion'), false);

  const diamondOfficial = createOfficialGithubDataset('diamond');
  const diamondBoard = buildWeeklyLeaderboard(
    { tier: 'diamond', joined: true, weekKey: '2026-W51', weeklyXp: 2500 },
    profile,
    diamondOfficial
  );
  assert.equal(diamondBoard.some((r) => r.zone === 'promotion'), false);
});

test('weekly league rollover promotes Top 5, demotes Bottom 3 with official dataset, and resets weeklyXp cleanly', () => {
  const profile = createDefaultProfile();
  const prevWeek = '2026-W50';
  const nextDate = new Date('2026-12-22T10:00:00Z');
  const nextWeekKey = getLocalWeekKey(nextDate);
  assert.notEqual(prevWeek, nextWeekKey);

  // High XP in bronze with official GitHub standings -> promotes to silver
  const bronzeOfficial = createOfficialGithubDataset('bronze', nextWeekKey);
  const promoted = reconcileWeeklyLeagueRollover(
    { tier: 'bronze', joined: true, weekKey: prevWeek, weeklyXp: 800 },
    profile,
    nextDate,
    bronzeOfficial
  );
  assert.equal(promoted.changed, true);
  assert.equal(promoted.league.tier, 'silver');
  assert.equal(promoted.league.weeklyXp, 0);
  assert.equal(promoted.league.weekKey, nextWeekKey);

  // Zero XP in gold with official GitHub standings -> demotes to silver
  const goldOfficial = createOfficialGithubDataset('gold', nextWeekKey);
  const demoted = reconcileWeeklyLeagueRollover(
    { tier: 'gold', joined: true, weekKey: prevWeek, weeklyXp: 0 },
    profile,
    nextDate,
    goldOfficial
  );
  assert.equal(demoted.changed, true);
  assert.equal(demoted.league.tier, 'silver');
  assert.equal(demoted.league.weeklyXp, 0);

  // Without official GitHub standings, rollover resets weeklyXp cleanly without fabricating fake promotion/demotion
  const noDataRollover = reconcileWeeklyLeagueRollover(
    { tier: 'gold', joined: true, weekKey: prevWeek, weeklyXp: 0 },
    profile,
    nextDate,
    null
  );
  assert.equal(noDataRollover.changed, true);
  assert.equal(noDataRollover.league.tier, 'gold');
  assert.equal(noDataRollover.league.weeklyXp, 0);

  // Countdown always non-negative
  const cd = getWeekCountdown(nextDate);
  assert.ok(cd.days >= 0 && cd.days <= 7);
  assert.ok(cd.hours >= 0 && cd.hours < 24);
  assert.equal(LEAGUE_ORDER.length, 5);
});

test('achievements unlock accurately from real local progress across courses, stars, combos, and full units', () => {
  const base = createInitialProgress();
  const initialBadges = computeAchievements(base, COURSE_CATALOG);
  assert.equal(initialBadges.length, 19);
  assert.equal(initialBadges.every((b) => !b.unlocked), true);

  const pyUnit1 = COURSE_CATALOG[0].unitLessonIds[0];
  const jsLesson1 = COURSE_CATALOG[1].unitLessonIds[0][0];
  const sqlLesson1 = COURSE_CATALOG[2].unitLessonIds[0][0];

  base.completedLessonIds = [...pyUnit1, jsLesson1, sqlLesson1];
  base.lessonStars = {
    [pyUnit1[0]]: 3,
    [pyUnit1[1]]: 3,
    [pyUnit1[2]]: 3,
    [pyUnit1[3]]: 3,
    [jsLesson1]: 3,
  };
  base.bestCombo = 5;

  const unlockedBadges = computeAchievements(base, COURSE_CATALOG);
  const byId = new Map(unlockedBadges.map((b) => [b.id, b]));
  for (const id of ['first_step', 'streak_5', 'stars_15', 'unit_master', 'polyglot_3'] as const) {
    const badge = byId.get(id);
    assert.ok(badge, `Missing badge ${id}`);
    assert.equal(badge!.unlocked, true, `Expected ${id} to be unlocked`);
    assert.equal(badge!.percent, 100);
  }
});

test('backup validation preserves v1.0.1 profile, league, animationsEnabled, and motivationalMessagesEnabled', () => {
  const p = createInitialProgress();
  p.profile.displayName = 'Awan';
  p.profile.username = 'awan';
  p.profile.avatar.hairStyle = 3;
  p.league = { ...createDefaultLeagueState(), tier: 'gold', joined: true, weeklyXp: 245 };
  p.settings.animationsEnabled = false;
  p.settings.motivationalMessagesEnabled = false;

  const validated = validateProgressBackup(p);
  assert.equal(validated.valid, true);
  assert.equal(validated.progress?.profile.displayName, 'Awan');
  assert.equal(validated.progress?.profile.avatar.hairStyle, 3);
  assert.equal(validated.progress?.league.tier, 'gold');
  assert.equal(validated.progress?.league.weeklyXp, 245);
  assert.equal(validated.progress?.settings.animationsEnabled, false);
  assert.equal(validated.progress?.settings.motivationalMessagesEnabled, false);
});

test('all v1.0.1 bilingual UI strings respect zero em-dash, zero emoji, and zero offline/online wording rules', () => {
  const forbidden = /[\u2014\u2013\p{Extended_Pictographic}]/u;
  const offlineOnline = /\b(offline|online)\b/i;

  for (const locale of ['id', 'en'] as const) {
    const s = getStrings(locale);
    const samples = [
      s.navHome,
      s.navLearn,
      s.navCompetition,
      s.navAccount,
      s.onboardingStep1Bubble,
      s.onboardingStep2Bubble('Awan'),
      s.onboardingStep3Bubble,
      s.onboardingStep4Bubble,
      s.onboardingStep5Bubble('Awan', 'TypeScript'),
      s.leagueIntroTitle(s.leagueNames.bronze),
      s.leagueIntroDesc,
      s.leaguePromotionZone,
      s.leagueDemotionZone,
      s.accountEditProfileBtn,
      s.learningExperienceTitle,
      s.animationsToggleDesc,
      s.motivationalToggleDesc,
      s.motivationalHalfway('Awan'),
      s.motivationalRecovery('Awan'),
      s.motivationalStreak3('Awan'),
      s.motivationalStreak5('Awan'),
      s.wipeDataDialogTitle,
      s.wipeDataDialogBody,
      s.wipedScreenTitle,
      s.wipedScreenBody,
      ...Object.values(s.leagueNames),
      ...Object.values(s.achievementTitles),
      ...Object.values(s.achievementDescs),
    ];

    for (const text of samples) {
      assert.equal(forbidden.test(text), false, `Forbidden char in (${locale}): ${text}`);
      assert.equal(offlineOnline.test(text), false, `Forbidden offline/online in (${locale}): ${text}`);
    }
  }
});
