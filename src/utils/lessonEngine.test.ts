import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_BUNDLED_COURSES, pythonCourse } from '../data/courses';
import {
  clearCourseModuleCache,
  COURSE_CATALOG,
  getCachedCourseModule,
  loadCourseModule,
} from '../data/courseIndex';
import {
  applyCooldownRecovery,
  applyLessonPartCompletion,
  applyRedeemBundleToProgress,
  applyRedeemRewardToProgress,
  BONUS_CHEST_POINTS,
  calculateLessonReward,
  calculateStarsFromAccuracy,
  claimUnitBonusChest,
  CLUE_POINT_COST,
  COOLDOWN_DURATION_MS,
  computeHeartsAfterAnswer,
  computeNextCombo,
  computeStage2VisualAssist,
  computeUpdatedStreak,
  createInitialProgress,
  evaluateComboMilestone,
  evaluateQuestionAnswer,
  exchangePointsForClue,
  exchangePointsForHeart,
  formatCountdownHHMMSS,
  formatCountdownMMSS,
  getCourseMetaProgress,
  getCourseProgressSummary,
  getCourseStars,
  getLessonCompletedParts,
  getLessonNodeStatus,
  getLessonPartProgressRatio,
  getLessonPartQuestions,
  getLessonTotalParts,
  getMistakeDiagnosis,
  getNextLessonPartNumber,
  getRemainingCooldownMs,
  getRemainingHeartRegenMs,
  getTotalStars,
  getUnitProgress,
  HEART_POINT_COST,
  HEART_REGEN_INTERVAL_MS,
  isUnitChestUnlocked,
  isUnitUnlocked,
  MAX_HEARTS,
  mergeLessonStars,
  normalizeTypedCode,
  POINT_REWARD_CHECKPOINT,
  POINT_REWARD_FINAL_BOSS,
  POINT_REWARD_LESSON,
  recordRecentCourse,
  requestHintProgression,
  validateProgressBackup,
} from './lessonEngine';

const lesson1 = pythonCourse.units[0].lessons[0];

test('evaluates all 8 interactive question types accurately including v1.1.0 typing, output prediction, multi-select, and true/false', () => {
  const qArrange = lesson1.questions.find((q) => q.type === 'arrange_blocks')!;
  const qFill = lesson1.questions.find((q) => q.type === 'fill_blank')!;
  const qBug = lesson1.questions.find((q) => q.type === 'bug_hunter')!;
  const qMatch = lesson1.questions.find((q) => q.type === 'match_pairs')!;
  const qType = lesson1.questions.find((q) => q.type === 'type_code')!;
  const qPredict = lesson1.questions.find((q) => q.type === 'predict_output')!;
  const qTrueFalse = pythonCourse.units[0].lessons[1].questions.find((q) => q.type === 'true_false')!;
  const qMulti = pythonCourse.units[10].lessons[0].questions.find((q) => q.type === 'multi_select')!;

  assert.equal(
    evaluateQuestionAnswer(qArrange, { arrangedBlocks: ['print', '(', '"Halo Python"', ')'] }),
    true
  );
  assert.equal(
    evaluateQuestionAnswer(qArrange, { arrangedBlocks: ['print', '"Halo Python"', '(', ')'] }),
    false
  );

  assert.equal(evaluateQuestionAnswer(qFill, { selectedOption: '=' }), true);
  assert.equal(evaluateQuestionAnswer(qFill, { selectedOption: '==' }), false);

  if (qBug.type === 'bug_hunter') {
    assert.equal(evaluateQuestionAnswer(qBug, { selectedLineIndex: qBug.bugLineIndex }), true);
    assert.equal(
      evaluateQuestionAnswer(qBug, { selectedLineIndex: (qBug.bugLineIndex + 1) % qBug.codeLines.length }),
      false
    );
  }

  if (qMatch.type === 'match_pairs') {
    const allIds = qMatch.pairs.map((p) => p.id);
    assert.equal(evaluateQuestionAnswer(qMatch, { matchedPairIds: allIds }), true);
    assert.equal(
      evaluateQuestionAnswer(qMatch, { matchedPairIds: allIds.slice(0, 2) }),
      false
    );
  }

  // v1.1.0 type_code smart normalization (extra spaces, smart quotes)
  assert.equal(normalizeTypedCode('  print(  “Bitloop” )  '), 'print("Bitloop")');
  assert.equal(evaluateQuestionAnswer(qType, { typedCode: 'print( "Bitloop" )' }), true);
  assert.equal(evaluateQuestionAnswer(qType, { typedCode: "print('Bitloop')" }), true);
  assert.equal(evaluateQuestionAnswer(qType, { typedCode: 'echo "Bitloop"' }), false);

  // v1.1.0 predict_output
  assert.equal(evaluateQuestionAnswer(qPredict, { selectedOption: '10' }), true);
  assert.equal(evaluateQuestionAnswer(qPredict, { selectedOption: '14' }), false);

  // v1.1.0 true_false
  assert.equal(evaluateQuestionAnswer(qTrueFalse, { booleanChoice: true }), true);
  assert.equal(evaluateQuestionAnswer(qTrueFalse, { booleanChoice: false }), false);

  // v1.1.0 multi_select (order-independent exact set match)
  if (qMulti.type === 'multi_select') {
    assert.equal(
      evaluateQuestionAnswer(qMulti, { selectedOptionIds: [...qMulti.correctOptionIds].reverse() }),
      true
    );
    assert.equal(
      evaluateQuestionAnswer(qMulti, { selectedOptionIds: qMulti.correctOptionIds.slice(0, 1) }),
      false
    );
  }
});

test('progressive 2-stage hints consume persistent Clues and flag depletion cleanly', () => {
  const stage1 = requestHintProgression(0, 3);
  assert.equal(stage1.allowed, true);
  assert.equal(stage1.nextStage, 1);
  assert.equal(stage1.nextCluesRemaining, 2);

  const stage2 = requestHintProgression(1, 1);
  assert.equal(stage2.allowed, true);
  assert.equal(stage2.nextStage, 2);
  assert.equal(stage2.nextCluesRemaining, 0);

  const deniedNoClues = requestHintProgression(0, 0);
  assert.equal(deniedNoClues.allowed, false);
  assert.equal(deniedNoClues.reason, 'out_of_clues');

  const deniedMaxStage = requestHintProgression(2, 3);
  assert.equal(deniedMaxStage.allowed, false);
  assert.equal(deniedMaxStage.reason, 'max_stage');
});

test('stage 2 visual assist supports classic and v1.1.0 question types', () => {
  const qArrange = lesson1.questions.find((q) => q.type === 'arrange_blocks')!;
  const qFill = lesson1.questions.find((q) => q.type === 'fill_blank')!;
  const qBug = lesson1.questions.find((q) => q.type === 'bug_hunter')!;
  const qMatch = lesson1.questions.find((q) => q.type === 'match_pairs')!;
  const qType = lesson1.questions.find((q) => q.type === 'type_code')!;
  const qPredict = lesson1.questions.find((q) => q.type === 'predict_output')!;
  const qMulti = pythonCourse.units[10].lessons[0].questions.find((q) => q.type === 'multi_select')!;

  const arrangeAssist = computeStage2VisualAssist(qArrange);
  assert.equal(arrangeAssist.lockedBlockIndex, 0);
  assert.equal(arrangeAssist.lockedBlockToken, 'print');

  const fillAssist = computeStage2VisualAssist(qFill);
  assert.ok(fillAssist.eliminatedOptions && fillAssist.eliminatedOptions.length >= 1);
  assert.equal(fillAssist.eliminatedOptions?.includes('='), false);

  const bugAssist = computeStage2VisualAssist(qBug);
  assert.ok(bugAssist.eliminatedLineIndices && bugAssist.eliminatedLineIndices.length >= 1);
  if (qBug.type === 'bug_hunter') {
    assert.equal(bugAssist.eliminatedLineIndices?.includes(qBug.bugLineIndex), false);
  }

  if (qMatch.type === 'match_pairs') {
    const matchAssist = computeStage2VisualAssist(qMatch, [qMatch.pairs[0].id]);
    assert.equal(matchAssist.highlightedPairId, qMatch.pairs[1].id);
  }

  const typeAssist = computeStage2VisualAssist(qType);
  assert.ok(typeAssist.typedCodeStarter && typeAssist.typedCodeStarter.startsWith('print'));

  const predictAssist = computeStage2VisualAssist(qPredict);
  assert.ok(predictAssist.eliminatedOptions && predictAssist.eliminatedOptions.length >= 1);
  assert.equal(predictAssist.eliminatedOptions?.includes('10'), false);

  const multiAssist = computeStage2VisualAssist(qMulti);
  assert.ok(multiAssist.highlightedOptionId);
});

test('combo milestones, hearts, streak, and v0.5.0 Points rewards calculate cleanly', () => {
  assert.equal(computeNextCombo(2, true), 3);
  assert.equal(computeNextCombo(3, false), 0);

  // Combo milestone evaluation (returns bonusXp and bonusPoints)
  assert.equal(evaluateComboMilestone(2, false, 5, false), null);
  assert.deepEqual(evaluateComboMilestone(3, false, 5, false), {
    tier: 'streak_3',
    bonusXp: 10,
    bonusPoints: 10,
    streakCount: 3,
  });
  assert.deepEqual(evaluateComboMilestone(5, false, 6, false), {
    tier: 'streak_5',
    bonusXp: 20,
    bonusPoints: 20,
    streakCount: 5,
  });
  assert.deepEqual(evaluateComboMilestone(5, true, 5, false), {
    tier: 'perfect',
    bonusXp: 30,
    bonusPoints: 30,
    streakCount: 5,
  });
  assert.equal(evaluateComboMilestone(3, false, 5, true), null);

  assert.equal(computeHeartsAfterAnswer(5, false, false), 4);
  assert.equal(computeHeartsAfterAnswer(0, false, false), 0);
  assert.equal(computeHeartsAfterAnswer(0, false, true), 0);
  assert.equal(computeHeartsAfterAnswer(3, false, true), 3);

  const day1 = computeUpdatedStreak(0, null, '2026-12-17');
  assert.deepEqual(day1, { streak: 1, lastStudyDate: '2026-12-17' });

  const consecutive = computeUpdatedStreak(1, '2026-12-17', '2026-12-18');
  assert.deepEqual(consecutive, { streak: 2, lastStudyDate: '2026-12-18' });

  const broken = computeUpdatedStreak(4, '2026-12-15', '2026-12-18');
  assert.deepEqual(broken, { streak: 1, lastStudyDate: '2026-12-18' });

  // Normal lesson (+25 base + 40 combo = 65 Points)
  const reward = calculateLessonReward(lesson1, 5, 5, false, false, 40, 40);
  assert.equal(reward.xpEarned, 70);
  assert.equal(reward.pointsEarned, POINT_REWARD_LESSON + 40);
  assert.equal(reward.accuracyPercent, 100);

  // Unit Checkpoint (+60 base Points) is Lesson 5 (index 4)
  const checkpointLesson = pythonCourse.units[0].lessons[4];
  const cpReward = calculateLessonReward(checkpointLesson, 5, 5, false, false, 0, 0);
  assert.equal(cpReward.pointsEarned, POINT_REWARD_CHECKPOINT);

  // Final Boss (+120 base Points) is Unit 16 Lesson 5 (index 4)
  const finalBossLesson = pythonCourse.units[15].lessons[4];
  const bossReward = calculateLessonReward(finalBossLesson, 5, 5, false, false, 0, 0);
  assert.equal(bossReward.pointsEarned, POINT_REWARD_FINAL_BOSS);
});

test('Point Shop exchanges, 30-min heart regen (max 5), and unlimited clues work accurately', () => {
  const base = createInitialProgress();
  base.points = 75;
  base.hearts = 0;
  base.heartsDepletedAt = 1_000_000;
  base.lastHeartRegenAt = 1_000_000;
  base.clues = 0;
  base.cluesDepletedAt = 1_000_000;

  // Exchange Heart (50 Points) clears heartsDepletedAt, preserves regen anchor while still < 5
  const heartRes = exchangePointsForHeart(base);
  assert.equal(heartRes.ok, true);
  assert.equal(heartRes.nextProgress.points, 75 - HEART_POINT_COST);
  assert.equal(heartRes.nextProgress.hearts, 1);
  assert.equal(heartRes.nextProgress.heartsDepletedAt, null);
  assert.equal(heartRes.nextProgress.lastHeartRegenAt, 1_000_000);

  // Buying a heart when already at 5/5 is rejected (strict max 5 cap)
  const fullHearts = createInitialProgress();
  fullHearts.points = 200;
  fullHearts.hearts = MAX_HEARTS;
  const cappedPurchase = exchangePointsForHeart(fullHearts);
  assert.equal(cappedPurchase.ok, false);
  assert.equal(cappedPurchase.reason, 'already_full');

  // Exchange Clue (25 Points) clears cluesDepletedAt
  const clueRes = exchangePointsForClue(heartRes.nextProgress);
  assert.equal(clueRes.ok, true);
  assert.equal(clueRes.nextProgress.points, 75 - HEART_POINT_COST - CLUE_POINT_COST);
  assert.equal(clueRes.nextProgress.clues, 1);
  assert.equal(clueRes.nextProgress.cluesDepletedAt, null);

  // Insufficient Points fails cleanly
  const failClue = exchangePointsForClue(clueRes.nextProgress);
  assert.equal(failClue.ok, false);
  assert.equal(failClue.reason, 'insufficient_points');

  // 30-minute heart regeneration math (0/5 -> 5/5 takes 2h 30m)
  const t0 = 1_700_000_000_000;
  const depleted = createInitialProgress();
  depleted.hearts = 0;
  depleted.heartsDepletedAt = t0;
  depleted.lastHeartRegenAt = t0;
  depleted.clues = 0;
  depleted.cluesDepletedAt = t0;

  assert.equal(HEART_REGEN_INTERVAL_MS, 30 * 60 * 1000);
  assert.equal(formatCountdownMMSS(getRemainingHeartRegenMs(0, MAX_HEARTS, t0, t0 + 15_000)), '29:45');

  // Before 30 min: no heart recovered yet
  const before30m = applyCooldownRecovery(depleted, t0 + HEART_REGEN_INTERVAL_MS - 1000);
  assert.equal(before30m.changed, false);
  assert.equal(before30m.progress.hearts, 0);

  // After 65 min: +2 hearts recovered, anchor advances by 60 min so 25:00 remains for next heart
  const after65m = applyCooldownRecovery(depleted, t0 + 65 * 60 * 1000);
  assert.equal(after65m.changed, true);
  assert.equal(after65m.progress.hearts, 2);
  assert.equal(after65m.progress.heartsDepletedAt, null);
  assert.equal(after65m.progress.lastHeartRegenAt, t0 + 60 * 60 * 1000);
  assert.equal(
    formatCountdownMMSS(
      getRemainingHeartRegenMs(
        after65m.progress.hearts,
        MAX_HEARTS,
        after65m.progress.lastHeartRegenAt,
        t0 + 65 * 60 * 1000
      )
    ),
    '25:00'
  );

  // After 2h 30m (150 min): full 5/5 hearts and lastHeartRegenAt cleared
  const after150m = applyCooldownRecovery(depleted, t0 + 5 * HEART_REGEN_INTERVAL_MS);
  assert.equal(after150m.changed, true);
  assert.equal(after150m.progress.hearts, MAX_HEARTS);
  assert.equal(after150m.progress.heartsDepletedAt, null);
  assert.equal(after150m.progress.lastHeartRegenAt, null);

  // Even after 10 hours, hearts never exceed MAX_HEARTS (5) and depleted clues recharge cleanly
  const remAfter48s = getRemainingCooldownMs(t0, t0 + 48_000);
  assert.equal(formatCountdownHHMMSS(remAfter48s), '04:59:12');
  const after5h = applyCooldownRecovery(depleted, t0 + COOLDOWN_DURATION_MS);
  assert.equal(after5h.changed, true);
  assert.equal(after5h.progress.hearts, MAX_HEARTS);
  assert.equal(after5h.progress.clues, 3);
  assert.equal(after5h.progress.cluesDepletedAt, null);

  // Redeem rewards: hearts strictly capped at 5, clues are UNLIMITED (10, 50, 120+)
  const withHeartReward = applyRedeemRewardToProgress(depleted, { kind: 'hearts', amount: 99 });
  assert.equal(withHeartReward.hearts, MAX_HEARTS);
  assert.equal(withHeartReward.heartsDepletedAt, null);
  assert.equal(withHeartReward.lastHeartRegenAt, null);

  const highClueStart = createInitialProgress();
  highClueStart.hearts = 3;
  highClueStart.clues = 45;
  const withBundle = applyRedeemBundleToProgress(highClueStart, {
    hearts: 4,
    clues: 75,
    points: 150,
  });
  assert.equal(withBundle.hearts, MAX_HEARTS);
  assert.equal(withBundle.lastHeartRegenAt, null);
  assert.equal(withBundle.clues, 120);
  assert.equal(withBundle.points, 150);

  // Backup validation preserves unlimited clues and clamps hearts to MAX_HEARTS
  const validated = validateProgressBackup({
    ...withBundle,
    hearts: 12,
    clues: 250,
  });
  assert.equal(validated.valid, true);
  assert.ok(validated.progress);
  assert.equal(validated.progress!.hearts, MAX_HEARTS);
  assert.equal(validated.progress!.clues, 250);
});

test('3-star rating calculation, highest-star merging, and 60-lesson totals work accurately', () => {
  assert.equal(calculateStarsFromAccuracy(100), 3);
  assert.equal(calculateStarsFromAccuracy(80), 2);
  assert.equal(calculateStarsFromAccuracy(79), 1);
  assert.equal(calculateStarsFromAccuracy(40), 1);

  let stars = mergeLessonStars({}, 'py_u1_l1', 2);
  assert.equal(stars['py_u1_l1'], 2);
  // Does not downgrade previously earned stars
  stars = mergeLessonStars(stars, 'py_u1_l1', 1);
  assert.equal(stars['py_u1_l1'], 2);
  // Upgrades to higher star count
  stars = mergeLessonStars(stars, 'py_u1_l1', 3);
  assert.equal(stars['py_u1_l1'], 3);

  stars = mergeLessonStars(stars, 'py_u1_l2', 2);
  assert.equal(getTotalStars(stars), 5);

  const pyMeta = COURSE_CATALOG.find((c) => c.id === 'python_basics')!;
  const pyStars = getCourseStars(pyMeta.unitLessonIds, stars);
  assert.deepEqual(pyStars, { earned: 5, max: 240 });

  const metaProg = getCourseMetaProgress(
    pyMeta,
    ['py_u1_l1', 'py_u1_l2', 'py_u1_l2b', 'py_u1_drill', 'py_u1_l3'],
    stars
  );
  assert.equal(metaProg.completedLessons, 5);
  assert.equal(metaProg.totalLessons, 80);
  assert.equal(metaProg.percent, 6);
  assert.equal(metaProg.unlockedUnits, 2);
  assert.equal(metaProg.earnedStars, 5);
  assert.equal(metaProg.maxStars, 240);
});

test('mistake diagnosis returns bilingual targeted feedback for every question type', () => {
  const unit4Question = pythonCourse.units[3].lessons[0].questions[0];
  assert.ok(unit4Question.mistake_diagnosis?.id);
  assert.equal(getMistakeDiagnosis(unit4Question, 'id'), unit4Question.mistake_diagnosis?.id);
  assert.equal(getMistakeDiagnosis(unit4Question, 'en'), unit4Question.mistake_diagnosis?.en);

  for (const q of lesson1.questions) {
    assert.ok(getMistakeDiagnosis(q, 'id').length > 10);
    assert.ok(getMistakeDiagnosis(q, 'en').length > 10);
  }
});

test('course node progression and unit unlock rules across 80 lessons (16 units x 5 lessons)', () => {
  assert.equal(getLessonNodeStatus(pythonCourse, 'py_u1_l1', []), 'active');
  assert.equal(getLessonNodeStatus(pythonCourse, 'py_u1_l2', []), 'locked');
  assert.equal(isUnitUnlocked(pythonCourse, 0, []), true);
  assert.equal(isUnitUnlocked(pythonCourse, 1, []), false);

  const unit1Ids = pythonCourse.units[0].lessons.map((l) => l.id);
  assert.equal(unit1Ids.length, 5);
  assert.equal(isUnitUnlocked(pythonCourse, 1, unit1Ids), true);
  assert.equal(isUnitUnlocked(pythonCourse, 2, unit1Ids), false);

  const unit1Prog = getUnitProgress(pythonCourse.units[0], ['py_u1_l1']);
  assert.equal(unit1Prog.completed, 1);
  assert.equal(unit1Prog.total, 5);
  assert.equal(unit1Prog.percent, 20);

  const summary = getCourseProgressSummary(pythonCourse, unit1Ids);
  assert.equal(summary.completedLessons, 5);
  assert.equal(summary.totalLessons, 80);
  assert.equal(summary.percent, 6);
  assert.equal(summary.nextLesson?.id, pythonCourse.units[1].lessons[0].id);
});

test('v1.3.0 multi-part progression advances 1/3 -> 2/3 -> 3/3 before unlocking next node and preserves backups', () => {
  const base = createInitialProgress();
  const regLesson = pythonCourse.units[0].lessons[0];
  const cpLesson = pythonCourse.units[0].lessons[4];

  assert.equal(getLessonTotalParts(regLesson), 3);
  assert.equal(getLessonTotalParts(cpLesson), 2);
  assert.equal(getLessonCompletedParts(regLesson, [], {}), 0);
  assert.equal(getNextLessonPartNumber(regLesson, [], {}), 1);
  assert.equal(getLessonPartProgressRatio(regLesson, [], {}), 0);

  // Part 1/3 finishes: ring reaches 1/3, lesson NOT yet marked completed, next node stays locked
  const p1 = applyLessonPartCompletion(base, regLesson, 1, 3, false);
  assert.equal(p1.completedWholeLesson, false);
  assert.equal(p1.newCompletedParts, 1);
  assert.equal(p1.nextLessonPartsCompleted[regLesson.id], 1);
  assert.equal(p1.nextCompletedLessonIds.includes(regLesson.id), false);
  assert.equal(getLessonNodeStatus(pythonCourse, 'py_u1_l2', p1.nextCompletedLessonIds), 'locked');

  // Part 2/3 finishes: ring reaches 2/3
  const p2 = applyLessonPartCompletion(
    {
      completedLessonIds: p1.nextCompletedLessonIds,
      lessonPartsCompleted: p1.nextLessonPartsCompleted,
      lessonStars: p1.nextLessonStars,
    },
    regLesson,
    2,
    2,
    false
  );
  assert.equal(p2.completedWholeLesson, false);
  assert.equal(p2.newCompletedParts, 2);
  assert.equal(
    getNextLessonPartNumber(regLesson, p2.nextCompletedLessonIds, p2.nextLessonPartsCompleted),
    3
  );

  // Part 3/3 finishes: node completes, stars saved, Lesson 2 unlocks
  const p3 = applyLessonPartCompletion(
    {
      completedLessonIds: p2.nextCompletedLessonIds,
      lessonPartsCompleted: p2.nextLessonPartsCompleted,
      lessonStars: p2.nextLessonStars,
    },
    regLesson,
    3,
    3,
    false
  );
  assert.equal(p3.completedWholeLesson, true);
  assert.equal(p3.newCompletedParts, 3);
  assert.equal(p3.nextCompletedLessonIds.includes(regLesson.id), true);
  assert.equal(p3.nextLessonStars[regLesson.id], 3);
  assert.equal(getLessonNodeStatus(pythonCourse, 'py_u1_l2', p3.nextCompletedLessonIds), 'active');

  // Backwards compatibility: legacy completedLessonIds counts as full 3/3 even with empty lessonPartsCompleted
  assert.equal(getLessonCompletedParts(regLesson, [regLesson.id], {}), 3);
  assert.equal(getLessonPartProgressRatio(regLesson, [regLesson.id], {}), 1);

  // Checkpoint uses 2 parts
  const cp1 = applyLessonPartCompletion(base, cpLesson, 1, 3, false);
  assert.equal(cp1.completedWholeLesson, false);
  const cp2 = applyLessonPartCompletion(
    {
      completedLessonIds: cp1.nextCompletedLessonIds,
      lessonPartsCompleted: cp1.nextLessonPartsCompleted,
      lessonStars: cp1.nextLessonStars,
    },
    cpLesson,
    2,
    3,
    false
  );
  assert.equal(cp2.completedWholeLesson, true);

  // Backup validation preserves lessonPartsCompleted cleanly
  const withParts = { ...base, lessonPartsCompleted: { py_u1_l1: 2 } };
  const backup = validateProgressBackup(withParts);
  assert.equal(backup.valid, true);
  assert.deepEqual(backup.progress?.lessonPartsCompleted, { py_u1_l1: 2 });
});

test('unit Bonus Treasure Chest unlocks after lesson 2, awards +30 Points once, and persists in backups', () => {
  const unit1 = pythonCourse.units[0];
  assert.equal(isUnitChestUnlocked(unit1, []), false);
  assert.equal(isUnitChestUnlocked(unit1, [unit1.lessons[0].id]), false);
  assert.equal(isUnitChestUnlocked(unit1, [unit1.lessons[0].id, unit1.lessons[1].id]), true);

  const base = createInitialProgress();
  const firstClaim = claimUnitBonusChest(base, unit1.id);
  assert.equal(firstClaim.ok, true);
  assert.equal(firstClaim.pointsAwarded, BONUS_CHEST_POINTS);
  assert.equal(firstClaim.nextProgress.points, 30);
  assert.deepEqual(firstClaim.nextProgress.claimedChestUnitIds, [unit1.id]);

  // Double-claim is blocked cleanly
  const secondClaim = claimUnitBonusChest(firstClaim.nextProgress, unit1.id);
  assert.equal(secondClaim.ok, false);
  assert.equal(secondClaim.pointsAwarded, 0);
  assert.equal(secondClaim.nextProgress.points, 30);

  // Backup validation preserves claimedChestUnitIds
  const backupCheck = validateProgressBackup(firstClaim.nextProgress);
  assert.equal(backupCheck.valid, true);
  assert.deepEqual(backupCheck.progress?.claimedChestUnitIds, [unit1.id]);
});

test('backup validation preserves lessonStars, migrates legacy gems to points, defaults sfxVolume=70, and rejects malformed payloads', () => {
  const initial = createInitialProgress();
  initial.xp = 120;
  initial.points = 40;
  initial.gems = 40;
  initial.completedLessonIds = ['py_u1_l1'];
  initial.lessonStars = { py_u1_l1: 3 };
  initial.recentCourseIds = recordRecentCourse(['sql_basics'], 'python_basics');
  initial.settings.themePresetId = 'paper_sage';
  initial.settings.locale = 'en';
  initial.settings.sfxVolume = 55;

  const validRes = validateProgressBackup(initial);
  assert.equal(validRes.valid, true);
  assert.equal(validRes.progress?.xp, 120);
  assert.equal(validRes.progress?.points, 40);
  assert.equal(validRes.progress?.settings.sfxVolume, 55);
  assert.deepEqual(validRes.progress?.lessonStars, { py_u1_l1: 3 });
  assert.deepEqual(validRes.progress?.recentCourseIds, ['python_basics', 'sql_basics']);
  assert.equal(validRes.progress?.settings.themePresetId, 'paper_sage');
  assert.equal(validRes.progress?.settings.locale, 'en');

  // Legacy v0.4.0 backup with only `gems` (no `points`, no `sfxVolume`, no `clues`)
  const legacyPayload = {
    schemaVersion: 1,
    xp: 90,
    streak: 2,
    lastStudyDate: '2026-12-17',
    hearts: 4,
    maxHearts: 5,
    gems: 85,
    activeCourseId: 'python_basics',
    completedLessonIds: ['py_u1_l1'],
    contentVersion: 1,
    settings: {
      themePresetId: 'sakura_latte',
      locale: 'id',
      soundEnabled: true,
      hapticsEnabled: true,
      codeFontSize: 'medium',
      dailyGoalMinutes: 10,
    },
  };
  const migrated = validateProgressBackup(legacyPayload);
  assert.equal(migrated.valid, true);
  assert.equal(migrated.progress?.points, 85);
  assert.equal(migrated.progress?.clues, 3);
  assert.equal(migrated.progress?.settings.sfxVolume, 70);

  const badRes = validateProgressBackup({ foo: 'bar' });
  assert.equal(badRes.valid, false);
});

test('lazy course module loader dynamically loads and caches 16-unit courses on demand including Go', async () => {
  clearCourseModuleCache();
  assert.equal(getCachedCourseModule('python_basics'), null);

  const loaded = await loadCourseModule('python_basics');
  assert.ok(loaded);
  assert.equal(loaded?.id, 'python_basics');
  assert.equal(loaded?.units.length, 16);
  assert.equal(getCachedCourseModule('python_basics'), loaded);

  const goLoaded = await loadCourseModule('go_basics');
  assert.ok(goLoaded);
  assert.equal(goLoaded?.languageKey, 'go');
  assert.equal(goLoaded?.units.length, 16);

  const missing = await loadCourseModule('unknown_course');
  assert.equal(missing, null);
});

test('all 8 bundled courses meet v1.4.0 16-unit x 5-lesson depth (640 lessons), distinct multi-part questions, Unit 16 Final Boss, and zero em-dash/emoji/offline policy', () => {
  assert.equal(ALL_BUNDLED_COURSES.length, 8);
  assert.equal(COURSE_CATALOG.length, 8);

  const expectedKeys = ['python', 'javascript', 'typescript', 'cpp', 'web', 'java', 'sql', 'go'];
  assert.deepEqual(
    ALL_BUNDLED_COURSES.map((c) => c.languageKey),
    expectedKeys
  );

  const forbiddenPattern = /[\u2014\u2013\p{Extended_Pictographic}]/u;
  const offlineOnlinePattern = /\b(offline|online)\b/i;
  let totalLessons = 0;
  let totalQuestions = 0;

  for (const course of ALL_BUNDLED_COURSES) {
    assert.equal(course.units.length, 16, `${course.id} must have 16 units`);

    const catalogMeta = COURSE_CATALOG.find((m) => m.id === course.id);
    assert.ok(catalogMeta, `COURSE_CATALOG missing ${course.id}`);
    assert.equal(catalogMeta?.unitCount, 16, `COURSE_CATALOG unitCount must be 16 for ${course.id}`);
    assert.equal(catalogMeta?.lessonCount, 80, `COURSE_CATALOG lessonCount must be 80 for ${course.id}`);
    assert.deepEqual(
      catalogMeta?.unitLessonIds,
      course.units.map((u) => u.lessons.map((l) => l.id)),
      `COURSE_CATALOG unitLessonIds mismatch for ${course.id}`
    );

    assert.equal(forbiddenPattern.test(course.title.id), false);
    assert.equal(forbiddenPattern.test(course.title.en), false);
    assert.equal(forbiddenPattern.test(course.subtitle.id), false);
    assert.equal(forbiddenPattern.test(course.subtitle.en), false);
    assert.equal(offlineOnlinePattern.test(course.subtitle.id), false);
    assert.equal(offlineOnlinePattern.test(course.subtitle.en), false);

    course.units.forEach((unit, unitIndex) => {
      assert.ok(unit.description?.id && unit.description?.en, `${unit.id} must have bilingual description`);
      assert.equal(unit.lessons.length, 5, `${unit.id} must have 5 lessons`);
      assert.ok(unit.cheatSheet.rules.length >= 3, `${unit.id} cheatSheet needs >= 3 rules`);
      assert.ok(unit.cheatSheet.exampleCode.length > 0, `${unit.id} cheatSheet needs exampleCode`);
      for (const rule of unit.cheatSheet.rules) {
        assert.ok(rule.title?.id && rule.title?.en && rule.description?.id && rule.syntax, `${unit.id} cheatSheet rule invalid`);
      }

      assert.equal(forbiddenPattern.test(unit.title.id), false, `Forbidden char in ${unit.id} title.id`);
      assert.equal(forbiddenPattern.test(unit.title.en), false, `Forbidden char in ${unit.id} title.en`);
      assert.equal(offlineOnlinePattern.test(unit.title.id), false, `Offline/online word in ${unit.id} title.id`);
      assert.equal(offlineOnlinePattern.test(unit.title.en), false, `Offline/online word in ${unit.id} title.en`);

      const checkpoint = unit.lessons[4];
      assert.equal(checkpoint.isCheckpoint, true, `${checkpoint.id} must be checkpoint`);
      assert.ok(checkpoint.xpReward >= 50, `${checkpoint.id} xpReward >= 50`);
      assert.ok(checkpoint.gemReward >= 20, `${checkpoint.id} gemReward >= 20`);

      if (unitIndex === 15) {
        assert.equal(checkpoint.isFinalBoss, true, `${checkpoint.id} must be Final Boss`);
        assert.ok(checkpoint.xpReward >= 100, `${checkpoint.id} Final Boss xpReward >= 100`);
        assert.ok(checkpoint.gemReward >= 40, `${checkpoint.id} Final Boss gemReward >= 40`);
        assert.ok(checkpoint.questions.length >= 5, `${checkpoint.id} Final Boss must have >= 5 questions`);
      } else {
        assert.notEqual(
          checkpoint.isFinalBoss,
          true,
          `${checkpoint.id} (unit ${unitIndex + 1}) must not be Final Boss`
        );
      }

      for (const lesson of unit.lessons) {
        totalLessons += 1;
        assert.ok(
          lesson.questions.length >= 5 && lesson.questions.length <= 7,
          `${lesson.id} must have 5 to 7 questions (got ${lesson.questions.length})`
        );

        // Verify v1.3.0 distinct multi-part questions per part
        const expectedParts = lesson.isCheckpoint || lesson.isFinalBoss ? 2 : 3;
        assert.equal(getLessonTotalParts(lesson), expectedParts, `${lesson.id} totalParts mismatch`);
        const seenPartQuestionIds = new Set<string>();
        for (let partNum = 1; partNum <= expectedParts; partNum += 1) {
          const pQuestions = getLessonPartQuestions(lesson, partNum);
          assert.ok(pQuestions.length >= 4, `${lesson.id} part ${partNum} needs >= 4 questions`);
          for (const pq of pQuestions) {
            assert.equal(
              seenPartQuestionIds.has(pq.id),
              false,
              `Duplicate question id ${pq.id} across parts in ${lesson.id}`
            );
            seenPartQuestionIds.add(pq.id);
          }
        }
        for (const q of lesson.questions) {
          totalQuestions += 1;
          const textsToCheck = [
            q.prompt.id,
            q.prompt.en,
            q.conceptHint.id,
            q.conceptHint.en,
            q.explanation.id,
            q.explanation.en,
          ];
          if (q.mistake_diagnosis) {
            textsToCheck.push(q.mistake_diagnosis.id, q.mistake_diagnosis.en);
          }
          if (q.type === 'true_false') {
            textsToCheck.push(q.statement.id, q.statement.en);
          }

          for (const txt of textsToCheck) {
            assert.equal(
              forbiddenPattern.test(txt),
              false,
              `Forbidden em-dash or emoji in ${q.id}: ${txt}`
            );
            assert.equal(
              offlineOnlinePattern.test(txt),
              false,
              `Forbidden offline/online wording in ${q.id}: ${txt}`
            );
          }

          if (q.type === 'arrange_blocks') {
            const sortedBlocks = [...q.blocks].sort();
            const sortedOrder = [...q.correctOrder].sort();
            assert.deepEqual(sortedBlocks, sortedOrder, `arrange_blocks mismatch in ${q.id}`);
          } else if (q.type === 'fill_blank') {
            assert.ok(
              q.options.includes(q.correctAnswer),
              `fill_blank missing correctAnswer in options for ${q.id}`
            );
          } else if (q.type === 'bug_hunter') {
            assert.ok(
              q.bugLineIndex >= 0 && q.bugLineIndex < q.codeLines.length,
              `bug_hunter invalid bugLineIndex in ${q.id}`
            );
          } else if (q.type === 'match_pairs') {
            assert.ok(q.pairs.length >= 3, `match_pairs needs >= 3 pairs in ${q.id}`);
            for (const pair of q.pairs) {
              assert.ok(pair.id && pair.left && pair.right.id && pair.right.en, `Invalid pair in ${q.id}`);
              assert.equal(forbiddenPattern.test(pair.right.id), false, `Forbidden char in ${q.id}`);
              assert.equal(forbiddenPattern.test(pair.right.en), false, `Forbidden char in ${q.id}`);
            }
          } else if (q.type === 'type_code') {
            assert.ok(q.acceptedAnswers.length >= 1, `type_code needs >= 1 accepted answer in ${q.id}`);
          } else if (q.type === 'predict_output') {
            assert.ok(q.codeSnippet.length > 0, `predict_output needs codeSnippet in ${q.id}`);
            assert.ok(q.options.includes(q.correctAnswer), `predict_output missing correctAnswer in ${q.id}`);
          } else if (q.type === 'multi_select') {
            const optIds = new Set(q.options.map((o) => o.id));
            assert.ok(q.correctOptionIds.length >= 2, `multi_select needs >= 2 correct options in ${q.id}`);
            for (const id of q.correctOptionIds) {
              assert.ok(optIds.has(id), `multi_select unknown correct id ${id} in ${q.id}`);
            }
          } else if (q.type === 'true_false') {
            assert.equal(typeof q.correctBoolean, 'boolean', `true_false needs boolean in ${q.id}`);
          }
        }
      }
    });
  }

  assert.equal(totalLessons, 640, 'All 8 languages x 16 units x 5 lessons = 640');
  assert.ok(totalQuestions >= 3200, `Expected >= 3200 total base questions across 128 units (got ${totalQuestions})`);
});
