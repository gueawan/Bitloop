import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkPublicGitHubUpdates,
  compareSemver,
  isValidManifest,
  normalizeUpdatePayload,
} from './updateService';
import { parseRemoteAboutJson } from '../services/aboutService';
import { parseUpdateOfferFromAboutJson } from '../services/startupService';
import { sanitizeRemoteRedeemPayload } from '../services/redeemService';
import { GITHUB_CONFIG } from '../config/githubConfig';

test('compares semantic versions accurately for v0.4.0', () => {
  assert.equal(compareSemver('0.4.0', '0.4.0'), 0);
  assert.equal(compareSemver('0.5.0', '0.4.0'), 1);
  assert.equal(compareSemver('0.4.0', '0.4.1'), -1);
  assert.equal(compareSemver('v1.0.0', '0.4.0'), 1);
});

test('validates GitHub manifest schema', () => {
  const validManifest = {
    content_version: 2,
    latest_apk_version: '0.4.0',
    apk_download_url: 'https://github.com/org/repo/releases/download/v0.4.0/app-release.apk',
    changelog: {
      id: 'Materi baru.',
      en: 'New content.',
    },
    courses: [
      {
        id: 'python_basics',
        url: 'https://raw.githubusercontent.com/org/repo/main/courses/python_basics.json',
      },
    ],
  };

  assert.equal(isValidManifest(validManifest), true);
  assert.equal(isValidManifest({ content_version: '2' }), false);
  assert.equal(isValidManifest(null), false);
});

test('handles placeholder GitHub URLs, detects updates, and reports download progress', async () => {
  const placeholderRes = await checkPublicGitHubUpdates({
    manifestUrl: 'https://raw.githubusercontent.com/<USERNAME>/<REPO>/main/manifest.json',
    currentAppVersion: '0.4.0',
    currentContentVersion: 1,
  });
  assert.equal(placeholderRes.status, 'offline_or_error');

  const progressSteps: number[] = [];
  const mockFetch = (async (url: string | URL) => {
    const strUrl = String(url);
    if (strUrl.endsWith('manifest.json')) {
      return new Response(
        JSON.stringify({
          content_version: 3,
          latest_apk_version: '0.5.0',
          apk_download_url: 'https://github.com/org/repo/releases/download/v0.5.0/app-release.apk',
          changelog: { id: 'Pembaruan', en: 'Update' },
          courses: [
            {
              id: 'python_basics',
              url: 'https://raw.githubusercontent.com/org/repo/main/courses/python_basics.json',
            },
          ],
        }),
        { status: 200 }
      );
    }
    if (strUrl.endsWith('python_basics.json')) {
      return new Response(
        JSON.stringify({
          id: 'python_basics',
          languageKey: 'python',
          title: { id: 'Python', en: 'Python' },
          subtitle: { id: 'Sub', en: 'Sub' },
          units: [],
        }),
        { status: 200 }
      );
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const updateRes = await checkPublicGitHubUpdates({
    manifestUrl: 'https://raw.githubusercontent.com/org/repo/main/manifest.json',
    currentAppVersion: '0.4.0',
    currentContentVersion: 1,
    fetchImpl: mockFetch,
    onDownloadProgress: (percent) => progressSteps.push(percent),
  });

  assert.equal(updateRes.status, 'update_available');
  assert.equal(updateRes.hasContentUpdate, true);
  assert.equal(updateRes.hasApkUpdate, true);
  assert.equal(updateRes.updatedCourses?.length, 1);
  assert.ok(progressSteps.length >= 2);
  assert.equal(progressSteps[progressSteps.length - 1], 100);
});

test('distinguishes HTTP 404, invalid JSON, timeout, network errors, and uses CORS-safe query bust on retry', async () => {
  let seenUrl = '';
  let seenHeaders: HeadersInit | undefined;
  let seenCache: RequestCache | undefined;

  const res404 = await checkPublicGitHubUpdates({
    manifestUrl: GITHUB_CONFIG.aboutUrl,
    currentAppVersion: '1.4.0',
    currentContentVersion: 1,
    timeoutMs: GITHUB_CONFIG.manualRequestTimeoutMs,
    bustCache: true,
    fetchImpl: (async (url: string | URL, init?: RequestInit) => {
      seenUrl = String(url);
      seenHeaders = init?.headers;
      seenCache = init?.cache;
      return new Response('Not Found', { status: 404 });
    }) as typeof fetch,
  });
  assert.equal(res404.status, 'offline_or_error');
  assert.equal(res404.errorKind, 'http');
  assert.equal(res404.httpStatus, 404);
  assert.equal(res404.errorMessage, 'HTTP 404');
  assert.match(seenUrl, /^https:\/\/raw\.githubusercontent\.com\/gueawan\/Bitloop\/main\/about\.json\?t=\d+$/);
  assert.equal(seenHeaders, undefined);
  assert.equal(seenCache, undefined);
  assert.equal(GITHUB_CONFIG.startupTimeoutMs, 3000);
  assert.equal(GITHUB_CONFIG.manualRequestTimeoutMs, 10000);

  const resBadJson = await checkPublicGitHubUpdates({
    manifestUrl: GITHUB_CONFIG.aboutUrl,
    currentAppVersion: '1.4.0',
    currentContentVersion: 1,
    fetchImpl: (async () => new Response('<html>not json</html>', { status: 200 })) as typeof fetch,
  });
  assert.equal(resBadJson.errorKind, 'invalid_json');

  const resTimeout = await checkPublicGitHubUpdates({
    manifestUrl: GITHUB_CONFIG.aboutUrl,
    currentAppVersion: '1.4.0',
    currentContentVersion: 1,
    fetchImpl: (async () => {
      const err = new Error('The operation was aborted');
      err.name = 'AbortError';
      throw err;
    }) as typeof fetch,
  });
  assert.equal(resTimeout.errorKind, 'timeout');

  const resNetwork = await checkPublicGitHubUpdates({
    manifestUrl: GITHUB_CONFIG.aboutUrl,
    currentAppVersion: '1.4.0',
    currentContentVersion: 1,
    fetchImpl: (async () => {
      throw new TypeError('Failed to fetch');
    }) as typeof fetch,
  });
  assert.equal(resNetwork.errorKind, 'network');
});

test('repository root about.json and redeem.json parse cleanly against TypeScript schemas', async () => {
  const rootDir = process.cwd();
  const aboutRaw = JSON.parse(fs.readFileSync(path.join(rootDir, 'about.json'), 'utf8')) as unknown;
  const redeemRaw = JSON.parse(fs.readFileSync(path.join(rootDir, 'redeem.json'), 'utf8')) as unknown;

  assert.equal(
    GITHUB_CONFIG.aboutUrl,
    'https://raw.githubusercontent.com/gueawan/Bitloop/main/about.json'
  );
  assert.equal(
    GITHUB_CONFIG.redeemUrl,
    'https://raw.githubusercontent.com/gueawan/Bitloop/main/redeem.json'
  );

  const parsedAbout = parseRemoteAboutJson(aboutRaw, 'github');
  assert.ok(parsedAbout);
  assert.equal(parsedAbout!.creatorName, 'Awan');

  // Current version 1.4.0 is up to date; older version 1.3.0 sees an update offer
  assert.equal(parseUpdateOfferFromAboutJson(aboutRaw, '1.4.0', 'id'), null);
  const olderOffer = parseUpdateOfferFromAboutJson(aboutRaw, '1.3.0', 'id');
  assert.ok(olderOffer);
  assert.equal(olderOffer!.latestVersion, '1.4.0');
  assert.equal(olderOffer!.downloadUrl, 'https://github.com/gueawan/Bitloop/releases');

  const normalized = normalizeUpdatePayload(aboutRaw);
  assert.ok(normalized);
  assert.equal(normalized!.latest_apk_version, '1.4.0');
  assert.equal(normalized!.content_version, 1);

  const upToDateRes = await checkPublicGitHubUpdates({
    manifestUrl: GITHUB_CONFIG.aboutUrl,
    currentAppVersion: '1.4.0',
    currentContentVersion: 1,
    fetchImpl: (async () =>
      new Response(JSON.stringify(aboutRaw), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })) as typeof fetch,
  });
  assert.equal(upToDateRes.status, 'up_to_date');

  const sanitizedRedeem = sanitizeRemoteRedeemPayload(redeemRaw);
  assert.ok(Array.isArray(sanitizedRedeem.codes));
  assert.ok(sanitizedRedeem.codes.length >= 1);
  assert.equal(sanitizedRedeem.codes[0].code, 'BITLOOP2026');
});
