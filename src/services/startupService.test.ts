import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearDismissedUpdateOfferSession,
  compareSemver,
  dismissUpdateOfferForSession,
  isUpdateOfferDismissedThisSession,
  parseUpdateOfferFromAboutJson,
  syncAllRemoteContent,
} from './startupService';
import { resolveCodeFontCssValue } from '../theme/fonts';
import {
  claimNewlyUnlockedAchievementBonuses,
  computeAchievements,
} from '../utils/leagueEngine';
import { createInitialProgress } from '../utils/lessonEngine';
import { COURSE_CATALOG } from '../data/courseIndex';
import {
  computeFolderSlotGeometry,
  evaluateFolderFlightFrame,
} from '../utils/folderMotion';

test('compareSemver and parseUpdateOfferFromAboutJson accurately detect newer versions and changelogs', () => {
  assert.equal(compareSemver('1.5.0', '1.4.0'), 1);
  assert.equal(compareSemver('v1.10.0', '1.4.0'), 1);
  assert.equal(compareSemver('v1.4.0', '1.4.0'), 0);
  assert.equal(compareSemver('1.3.9', '1.4.0'), -1);

  const remoteAbout = {
    creatorName: 'Awan',
    latestVersion: '1.5.0',
    updateUrl: 'https://github.com/gueawan/Bitloop/releases/tag/v1.5.0',
    releaseNotes: {
      id: ['Tambah 19 lencana misi baru', 'Perbaikan ukuran font kode otomatis'],
      en: ['Added 19 new mission badges', 'Fixed reactive code font sizing'],
    },
  };

  const offerId = parseUpdateOfferFromAboutJson(remoteAbout, '1.4.0', 'id');
  assert.ok(offerId);
  assert.equal(offerId!.currentVersion, '1.4.0');
  assert.equal(offerId!.latestVersion, '1.5.0');
  assert.deepEqual(offerId!.changelog, [
    'Tambah 19 lencana misi baru',
    'Perbaikan ukuran font kode otomatis',
  ]);

  const offerSame = parseUpdateOfferFromAboutJson(remoteAbout, '1.5.0', 'en');
  assert.equal(offerSame, null);

  clearDismissedUpdateOfferSession();
  assert.equal(isUpdateOfferDismissedThisSession('1.5.0'), false);
  dismissUpdateOfferForSession('1.5.0');
  assert.equal(isUpdateOfferDismissedThisSession('1.5.0'), true);
  clearDismissedUpdateOfferSession();
});

test('resolveCodeFontCssValue maps all 4 sizes including Follow System (rem scaling)', () => {
  assert.equal(resolveCodeFontCssValue('small'), '13px');
  assert.equal(resolveCodeFontCssValue('medium'), '15px');
  assert.equal(resolveCodeFontCssValue('large'), '18px');
  assert.equal(resolveCodeFontCssValue('system'), '0.9375rem');
});

test('19 mission badges compute accurately and grant one-time Poin bonuses without farming', () => {
  const progress = createInitialProgress();
  progress.streak = 30;
  progress.bestCombo = 15;
  progress.missionStats = {
    perfectLessons: 15,
    noClueLessons: 10,
    cheatSheetsRead: 20,
    sandboxRuns: 15,
    dailyGoalStreak: 7,
    lastDailyGoalDate: '2026-12-19',
    todayLessonsCount: 2,
    todayDateKey: '2026-12-19',
  };

  // Complete Unit 1 across all 8 languages + Units 1-4 and Unit 16 in Python + 150 stars
  const completedIds: string[] = [];
  const lessonStars: Record<string, number> = {};
  for (const meta of COURSE_CATALOG) {
    for (const id of meta.unitLessonIds[0]) {
      completedIds.push(id);
      lessonStars[id] = 3;
    }
  }
  const pyMeta = COURSE_CATALOG.find((c) => c.id === 'python_basics')!;
  for (let u = 1; u < 4; u += 1) {
    for (const id of pyMeta.unitLessonIds[u]) {
      completedIds.push(id);
      lessonStars[id] = 3;
    }
  }
  for (const id of pyMeta.unitLessonIds[15]) {
    completedIds.push(id);
    lessonStars[id] = 3;
  }
  // Ensure >= 150 stars total (50 lessons * 3 stars = 150)
  for (let i = 0; i < 60; i += 1) {
    lessonStars[`extra_star_${i}`] = 3;
  }
  progress.completedLessonIds = Array.from(new Set(completedIds));
  progress.lessonStars = lessonStars;

  const badges = computeAchievements(progress, COURSE_CATALOG);
  assert.equal(badges.length, 19);
  for (const b of badges) {
    assert.equal(b.unlocked, true, `Expected badge ${b.id} to be unlocked`);
  }

  // First claim awards full one-time Poin bonus
  const firstClaim = claimNewlyUnlockedAchievementBonuses(progress, COURSE_CATALOG);
  assert.equal(firstClaim.newlyClaimedIds.length, 19);
  assert.ok(firstClaim.bonusPointsEarned > 0);
  assert.equal(firstClaim.progress.points, firstClaim.bonusPointsEarned);

  // Second claim awards 0 (anti-farm)
  const secondClaim = claimNewlyUnlockedAchievementBonuses(firstClaim.progress, COURSE_CATALOG);
  assert.equal(secondClaim.newlyClaimedIds.length, 0);
  assert.equal(secondClaim.bonusPointsEarned, 0);
  assert.equal(secondClaim.progress.points, firstClaim.progress.points);
});

test('folder close trajectory hovers vertically ABOVE folder slot at p=0.25 before dropping straight into slot', () => {
  const origin = { left: 40, top: 140, width: 48, height: 48 };
  const panel = { left: 300, top: 160, width: 520, height: 500 };
  const geom = computeFolderSlotGeometry(origin, panel);

  const atHover = evaluateFolderFlightFrame(0.24, geom, 'close', false);
  const atSlot = evaluateFolderFlightFrame(0.0, geom, 'close', false);

  const parseTranslate = (tr: string) => {
    const m = /translate3d\((-?[\d.]+)px,\s*(-?[\d.]+)px/.exec(tr);
    assert.ok(m, `Could not parse transform: ${tr}`);
    return { x: Number(m![1]), y: Number(m![2]) };
  };

  const hoverPos = parseTranslate(atHover.panelTransform);
  const slotPos = parseTranslate(atSlot.panelTransform);

  // At p=0.24 on close, X is already aligned to the folder slot center and Y is ~30px ABOVE the slot
  assert.ok(Math.abs(hoverPos.x - slotPos.x) < 0.5, 'Hover X must align straight above folder slot');
  assert.ok(hoverPos.y < slotPos.y - 20, `Hover Y (${hoverPos.y}) must sit clearly above slot Y (${slotPos.y})`);
});

test('syncAllRemoteContent refreshes about, CHANGELOG, league, redeem, and updates in parallel with CORS-safe GET and offline fallback', async () => {
  const rootDir = process.cwd();
  const aboutText = fs.readFileSync(path.join(rootDir, 'about.json'), 'utf8');
  const changelogText = fs.readFileSync(path.join(rootDir, 'CHANGELOG.md'), 'utf8');
  const leagueText = fs.readFileSync(path.join(rootDir, 'league.json'), 'utf8');
  const redeemText = fs.readFileSync(path.join(rootDir, 'redeem.json'), 'utf8');

  const requestedUrls: string[] = [];
  const mockFetch = (async (url: string | URL, init?: RequestInit) => {
    const str = String(url);
    requestedUrls.push(str);
    assert.equal(init?.headers, undefined, `Expected zero custom headers for ${str}`);
    if (str.includes('/about.json')) return new Response(aboutText, { status: 200 });
    if (str.includes('/CHANGELOG.md')) return new Response(changelogText, { status: 200 });
    if (str.includes('/league.json')) return new Response(leagueText, { status: 200 });
    if (str.includes('/redeem.json')) return new Response(redeemText, { status: 200 });
    if (str.includes('/leagues/') && str.includes('limitToLast=15')) {
      return new Response('null', { status: 200 });
    }
    return new Response('Not Found', { status: 404 });
  }) as typeof fetch;

  const synced = await syncAllRemoteContent({
    bustCache: true,
    locale: 'id',
    currentVersion: '1.4.0',
    currentContentVersion: 1,
    leagueTierId: 'bronze',
    fetchImpl: mockFetch,
  });

  assert.equal(synced.anySucceeded, true);
  assert.equal(synced.aboutFetched, true);
  assert.equal(synced.releasesResult.fetchedFromRemote, true);
  assert.equal(synced.leaguesResult.fetchedFromRemote, true);
  assert.equal(synced.realLeaderboardResult.fetchedFromRemote, true);
  assert.equal(synced.realLeaderboardResult.players.length, 0);
  assert.equal(synced.redeemFetched, true);
  assert.equal(synced.updateResult.status, 'up_to_date');
  assert.ok(requestedUrls.some((u) => /about\.json\?t=\d+$/.test(u)));
  assert.ok(requestedUrls.some((u) => /CHANGELOG\.md\?t=\d+$/.test(u)));
  assert.ok(requestedUrls.some((u) => /league\.json\?t=\d+$/.test(u)));
  assert.ok(requestedUrls.some((u) => /redeem\.json\?t=\d+$/.test(u)));
  assert.ok(requestedUrls.some((u) => /\/leagues\/\d{4}-W\d{2}\/bronze\.json\?orderBy=%22xp%22&limitToLast=15$/.test(u)));

  // Unreachable network settles gracefully without throwing and returns anySucceeded=false
  const offline = await syncAllRemoteContent({
    bustCache: true,
    locale: 'id',
    currentVersion: '1.4.0',
    currentContentVersion: 1,
    fetchImpl: (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch,
  });
  assert.equal(offline.anySucceeded, false);
  assert.equal(offline.aboutFetched, false);
  assert.equal(offline.releasesResult.fetchedFromRemote, false);
  assert.equal(offline.leaguesResult.fetchedFromRemote, false);
  assert.equal(offline.redeemFetched, false);
  assert.ok(offline.releasesResult.releases.length >= 9);
});
