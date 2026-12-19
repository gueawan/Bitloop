import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { GITHUB_CONFIG } from '../config/githubConfig';
import {
  fetchPublicReleaseNotes,
  getBundledReleaseNotes,
  getEffectiveVersionTag,
  normalizeVersionTag,
  parseChangelogMarkdown,
  parseReleaseBodyToChanges,
} from './releaseNotesService';

test('normalizeVersionTag prefixes v cleanly and falls back on empty', () => {
  assert.equal(normalizeVersionTag('0.6.0'), 'v0.6.0');
  assert.equal(normalizeVersionTag('v0.6.1'), 'v0.6.1');
  assert.equal(normalizeVersionTag('V1.2.3'), 'v1.2.3');
  assert.equal(normalizeVersionTag('   '), 'v1.4.0');
});

test('parseReleaseBodyToChanges extracts explicit tags, section headings, and preserves inline code', () => {
  const markdown = `
## New Features
- Added dynamic \`ReleaseNotesModal\` with GitHub sync
- **FIX**: Resolved mobile scroll lock edge case

## Bug Fixes
- Fixed \`z-index\` overlap on 360px screens
- [IMPROVED] Faster \`BottomSheet\` spring-bounce physics
`;
  const parsed = parseReleaseBodyToChanges(markdown);
  assert.equal(parsed.length, 4);
  assert.equal(parsed[0].tag, 'NEW');
  assert.ok(parsed[0].text.includes('`ReleaseNotesModal`'));
  assert.equal(parsed[1].tag, 'FIX');
  assert.equal(parsed[2].tag, 'FIX');
  assert.ok(parsed[2].text.includes('`z-index`'));
  assert.equal(parsed[3].tag, 'IMPROVED');
});

test('getEffectiveVersionTag selects newer remote tag and never downgrades below bundled version', () => {
  const bundled = getBundledReleaseNotes('id');
  assert.equal(getEffectiveVersionTag(bundled), 'v1.4.0');

  const newer = [
    {
      version: 'v1.5.0',
      title: 'v1.5.0',
      publishedAt: '2027-02-01',
      url: 'https://github.com/gueawan/Bitloop/releases',
      source: 'github' as const,
      changes: [{ tag: 'NEW' as const, text: 'Release 1.5.0' }],
    },
  ];
  assert.equal(getEffectiveVersionTag(newer), 'v1.5.0');

  const older = [
    {
      version: 'v0.2.0',
      title: 'v0.2.0',
      publishedAt: '2026-11-01',
      url: 'https://github.com/gueawan/Bitloop/releases',
      source: 'github' as const,
      changes: [{ tag: 'NEW' as const, text: 'Old release' }],
    },
  ];
  assert.equal(getEffectiveVersionTag(older), 'v1.4.0');
});

test('fetchPublicReleaseNotes parses mocked public GitHub API response and detects newer tag', async () => {
  const mockFetch = (async () =>
    new Response(
      JSON.stringify([
        {
          tag_name: 'v1.5.0',
          name: 'Studio Polish & Multi-Part Progress Rings',
          published_at: '2027-02-01T10:00:00Z',
          html_url: 'https://github.com/gueawan/Bitloop/releases/tag/v1.5.0',
          draft: false,
          body: '- NEW: Dynamic `ReleaseNotesModal` sync\n- FIX: Body scroll lock',
        },
      ]),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    )) as unknown as typeof fetch;

  const result = await fetchPublicReleaseNotes({
    locale: 'en',
    fetchImpl: mockFetch,
    timeoutMs: 1000,
  });

  assert.equal(result.fetchedFromRemote, true);
  assert.equal(result.latestVersion, 'v1.5.0');
  assert.equal(result.hasNewerThanBundled, true);
  assert.equal(result.releases[0].source, 'github');
  assert.equal(result.releases[0].changes.length, 2);
});

test('fetchPublicReleaseNotes falls back cleanly to bundled local notes when timed out', async () => {
  const failingFetch = (async () => {
    throw new Error('Network unreachable');
  }) as unknown as typeof fetch;

  const result = await fetchPublicReleaseNotes({
    locale: 'id',
    fetchImpl: failingFetch,
    timeoutMs: 100,
  });

  assert.equal(result.fetchedFromRemote, false);
  assert.equal(result.latestVersion, 'v1.4.0');
  assert.equal(result.hasNewerThanBundled, false);
  assert.ok(result.releases.length >= 9);
  assert.equal(result.releases[0].source, 'bundled');
});

test('getBundledReleaseNotes has zero em dashes, real 2026-12-19 date, and bilingual entries', () => {
  for (const locale of ['id', 'en'] as const) {
    const entries = getBundledReleaseNotes(locale);
    assert.ok(entries.length >= 9);
    assert.equal(entries[0].version, 'v1.4.0');
    assert.equal(entries[0].publishedAt, '2026-12-19');
    for (const entry of entries) {
      assert.ok(!entry.title.includes('—') && !entry.title.includes('–'));
      for (const change of entry.changes) {
        assert.ok(!change.text.includes('—') && !change.text.includes('–'));
      }
    }
  }
});

test('parseChangelogMarkdown parses root CHANGELOG.md cleanly and fetchPublicReleaseNotes syncs via CORS-safe GET', async () => {
  const changelogMd = fs.readFileSync(path.join(process.cwd(), 'CHANGELOG.md'), 'utf8');
  assert.ok(!changelogMd.includes('—'), 'CHANGELOG.md must not contain em dashes');
  assert.ok(!/\p{Extended_Pictographic}/u.test(changelogMd), 'CHANGELOG.md must not contain emojis');

  const parsed = parseChangelogMarkdown(changelogMd);
  assert.ok(parsed.length >= 9, `Expected >= 9 releases, got ${parsed.length}`);
  assert.equal(parsed[0].version, 'v1.4.0');
  assert.equal(parsed[0].publishedAt, '2026-12-19');
  assert.ok(parsed[0].title.includes('Go (Golang)'));
  assert.ok(parsed[0].changes.some((c) => c.tag === 'NEW'));
  assert.ok(parsed[0].changes.some((c) => c.tag === 'IMPROVED'));
  assert.ok(parsed[0].changes.some((c) => c.tag === 'FIX'));

  let seenUrl = '';
  let seenHeaders: HeadersInit | undefined;
  const liveRes = await fetchPublicReleaseNotes({
    locale: 'id',
    bustCache: true,
    fetchImpl: (async (url: string | URL, init?: RequestInit) => {
      seenUrl = String(url);
      seenHeaders = init?.headers;
      return new Response(changelogMd, { status: 200 });
    }) as typeof fetch,
  });

  assert.equal(liveRes.fetchedFromRemote, true);
  assert.equal(liveRes.latestVersion, 'v1.4.0');
  assert.equal(liveRes.releases[0].publishedAt, '2026-12-19');
  assert.equal(seenHeaders, undefined);
  assert.match(seenUrl, /^https:\/\/raw\.githubusercontent\.com\/gueawan\/Bitloop\/main\/CHANGELOG\.md\?t=\d+$/);
  assert.equal(
    GITHUB_CONFIG.changelogWebUrl,
    'https://github.com/gueawan/Bitloop/blob/main/CHANGELOG.md'
  );
  assert.equal(GITHUB_CONFIG.repoWebUrl, 'https://github.com/gueawan/Bitloop');
});
