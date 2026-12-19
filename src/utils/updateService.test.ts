import test from 'node:test';
import assert from 'node:assert/strict';
import { checkPublicGitHubUpdates, compareSemver, isValidManifest } from './updateService';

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
