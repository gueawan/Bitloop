import { GITHUB_CONFIG } from '../config/githubConfig';
import { APP_VERSION } from '../l10n/strings';
import { AppLocale } from '../models/types';
import { safeFetch } from '../utils/safeFetch';
import { compareSemver } from '../utils/updateService';

export type ReleaseChangeTag = 'NEW' | 'IMPROVED' | 'FIX';

export interface ReleaseChangeItem {
  tag: ReleaseChangeTag;
  text: string;
}

export interface ReleaseEntry {
  version: string;
  title: string;
  publishedAt: string;
  url: string;
  changes: ReleaseChangeItem[];
  source: 'github' | 'bundled';
}

export interface ReleaseFetchResult {
  releases: ReleaseEntry[];
  latestVersion: string;
  fetchedFromRemote: boolean;
  hasNewerThanBundled: boolean;
}

export const CACHED_RELEASES_STORAGE_KEY = 'bitloop_cached_releases_v1';
export const DISMISSED_RELEASES_STORAGE_KEY = 'bitloop_dismissed_release_versions_v1';

interface RawGitHubRelease {
  tag_name?: unknown;
  name?: unknown;
  body?: unknown;
  published_at?: unknown;
  created_at?: unknown;
  html_url?: unknown;
  draft?: unknown;
}

export function normalizeVersionTag(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return APP_VERSION;
  return trimmed.startsWith('v') || trimmed.startsWith('V')
    ? `v${trimmed.slice(1)}`
    : `v${trimmed}`;
}

/**
 * Parses markdown bullet lines from a GitHub Release body or CHANGELOG into tagged entries.
 */
export function parseReleaseBodyToChanges(body: string): ReleaseChangeItem[] {
  const lines = body
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const items: ReleaseChangeItem[] = [];
  let sectionDefaultTag: ReleaseChangeTag = 'IMPROVED';

  for (const line of lines) {
    const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
    if (headingMatch) {
      const heading = headingMatch[1].toLowerCase();
      if (heading.includes('fix') || heading.includes('bug') || heading.includes('perbaikan')) {
        sectionDefaultTag = 'FIX';
      } else if (
        heading.includes('new') ||
        heading.includes('feature') ||
        heading.includes('added') ||
        heading.includes('baru')
      ) {
        sectionDefaultTag = 'NEW';
      } else {
        sectionDefaultTag = 'IMPROVED';
      }
      continue;
    }

    const bulletMatch = line.match(/^[-*+]\s+(.+)$/);
    if (!bulletMatch) continue;

    let content = bulletMatch[1].trim();
    if (!content) continue;

    let tag: ReleaseChangeTag = sectionDefaultTag;

    const explicitTagMatch = content.match(
      /^(?:\*\*|\[)?\s*(NEW|ADDED|FEATURE|IMPROVED|ENHANCED|CHANGED|PERF|FIX|FIXED|BUGFIX)\s*(?:\*\*|\])?\s*[:\-]?\s+(.+)$/i
    );

    if (explicitTagMatch) {
      const rawTag = explicitTagMatch[1].toUpperCase();
      content = explicitTagMatch[2].trim();
      if (rawTag === 'NEW' || rawTag === 'ADDED' || rawTag === 'FEATURE') {
        tag = 'NEW';
      } else if (rawTag === 'FIX' || rawTag === 'FIXED' || rawTag === 'BUGFIX') {
        tag = 'FIX';
      } else {
        tag = 'IMPROVED';
      }
    }

    // Strip wrapping markdown bold markers while keeping inline `code` intact
    content = content.replace(/\*\*([^*]+)\*\*/g, '$1').trim();
    if (content.length > 0) {
      items.push({ tag, text: content });
    }
  }

  return items.slice(0, 12);
}

/**
 * Parses a structured Markdown CHANGELOG (`## [v1.4.0] - 2026-12-19` + optional `### Subtitle` + bullets)
 * into `ReleaseEntry[]` suitable for `ReleaseNotesModal`.
 */
export function parseChangelogMarkdown(
  markdown: string,
  url: string = GITHUB_CONFIG.changelogWebUrl
): ReleaseEntry[] {
  if (typeof markdown !== 'string' || markdown.trim().length === 0) return [];

  const lines = markdown.split(/\r?\n/);
  const entries: ReleaseEntry[] = [];

  let currentVersion = '';
  let currentDate = '';
  let currentTitle = '';
  let currentBodyLines: string[] = [];

  const flushCurrent = () => {
    if (!currentVersion) return;
    const bodyText = currentBodyLines.join('\n').trim();
    const changes = parseReleaseBodyToChanges(bodyText);
    if (changes.length > 0) {
      entries.push({
        version: currentVersion,
        title: currentTitle || currentVersion,
        publishedAt: currentDate || '2026-12-19',
        url,
        source: 'github',
        changes,
      });
    }
    currentVersion = '';
    currentDate = '';
    currentTitle = '';
    currentBodyLines = [];
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    // Match `## [v1.4.0] - 2026-12-19` or `## v1.4.0 (2026-12-19)` or `## v1.4.0 - 2026-12-19: Optional Title`
    const versionHeading = trimmed.match(
      /^##\s+\[?(v?\d+\.\d+(?:\.\d+)?)\]?(?:\s*(?:[-–—:]|\()\s*(\d{4}-\d{2}-\d{2})\)?)?(?:\s*[:\-]\s*(.+))?$/i
    );
    if (versionHeading) {
      flushCurrent();
      currentVersion = normalizeVersionTag(versionHeading[1]);
      currentDate = versionHeading[2]?.trim() ?? '';
      currentTitle = versionHeading[3]?.trim() ?? '';
      continue;
    }

    if (!currentVersion) continue;

    // Optional subtitle immediately under version heading (e.g., `### Go (Golang), 16 Units...`)
    if (!currentTitle && currentBodyLines.length === 0) {
      const subHeading = trimmed.match(/^###\s+(.+)$/);
      if (subHeading) {
        const candidate = subHeading[1].trim();
        const lower = candidate.toLowerCase();
        const isTagGroupHeading =
          lower === 'new' ||
          lower === 'added' ||
          lower === 'improved' ||
          lower === 'changed' ||
          lower === 'fixed' ||
          lower === 'bug fixes' ||
          lower === 'new features';
        if (!isTagGroupHeading) {
          currentTitle = candidate;
          continue;
        }
      }
    }

    currentBodyLines.push(rawLine);
  }

  flushCurrent();
  return entries.slice(0, 15);
}

export function getBundledReleaseNotes(locale: AppLocale = 'id'): ReleaseEntry[] {
  if (locale === 'en') {
    return [
      {
        version: 'v1.4.0',
        title: 'Go (Golang) 8th Language, 16 Units (80 Levels) & 4-Section Learning Path',
        publishedAt: '2026-12-19',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'NEW',
            text: 'Added `Go (Golang)` as the 8th programming language with 16 progressive units (80 levels), 16 Cheat Sheets, and a crisp custom monochrome SVG emblem.',
          },
          {
            tag: 'NEW',
            text: 'Expanded all 7 existing languages (`Python`, `JavaScript`, `TypeScript`, `C++`, `HTML & CSS`, `Java`, `SQL`) from 12 to 16 units (80 levels each, 640 total levels) while preserving all saved progress IDs.',
          },
          {
            tag: 'NEW',
            text: 'Introduced a Duolingo-style 4-Section (`Section 1` to `Section 4`) architecture in `LearningPathScreen` with a compact Section Switcher and portaled Section Picker (`z-40`) that mounts only 4 units at a time for locked 60fps scrolling.',
          },
          {
            tag: 'IMPROVED',
            text: 'Upgraded the 3D folder popup to a single-element rAF spring with theme-cohesive tinted morphing and refreshed all Light Mode presets with pure white cards and vibrant WCAG AA accents.',
          },
        ],
      },
      {
        version: 'v1.3.3',
        title: 'Zero-Overlap 3D Folders, Official GitHub Leagues, Light Nav Contrast & 100dvh Lessons',
        publishedAt: '2026-12-17',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'FIX',
            text: 'Enforced strict mutually exclusive flight phases in `FolderPopup` with tactile open/close folder icon bounce so the flying paper proxy and modal content never overlap.',
          },
          {
            tag: 'IMPROVED',
            text: 'Removed all simulated league competitors so Competition displays only official GitHub `leagues.json` standings alongside your real local Weekly XP and a manual refresh button.',
          },
          {
            tag: 'IMPROVED',
            text: 'Boosted Light Mode floating bottom navigation contrast with dedicated elevated pill surfaces, crisp borders, WCAG AA inactive icons, and a solid accent active tab pill.',
          },
          {
            tag: 'NEW',
            text: 'Added subtle low-opacity bilingual coding easter-egg notes and crisp computer/coding line-art sketches to the studio blueprint background.',
          },
          {
            tag: 'FIX',
            text: 'Hardened `LessonScreen` to a locked `100dvh` flex layout with an in-flow feedback dock, clean scrollable question stage, and zero overflow across all 7 question types.',
          },
        ],
      },
      {
        version: 'v1.3.2',
        title: 'Modal Portal Fix, Zero-Glitch Folder Proxy, Richer Avatar Studio & League Profiles',
        publishedAt: '2026-12-15',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'FIX',
            text: 'Portaled all bottom sheets and modals cleanly into `document.body` so Edit Profile & Avatar and competitor sheets always layer above the floating bottom navigation pill.',
          },
          {
            tag: 'FIX',
            text: 'Rebuilt 3D Folder animations with a dedicated lightweight GPU Flying Paper Proxy and locked modal dimensions to eliminate squishing, height jumps, and white flashes.',
          },
          {
            tag: 'NEW',
            text: 'Expanded the geometric SVG Avatar Studio with 6 expressions, 8 hairstyles per gender, 7 hair colors, 8 accessories, 4 outfits, 8 backdrops, and a one-tap Randomize button.',
          },
          {
            tag: 'IMPROVED',
            text: 'Upgraded Competition League rows with Gold/Silver/Bronze rank shields, circular avatars with `avatarUrl` support, formatted XP, and tappable competitor mini profile sheets.',
          },
          {
            tag: 'IMPROVED',
            text: 'Removed duplicate Export and Delete App Data buttons from Edit Profile & Avatar so data management lives cleanly inside Settings.',
          },
        ],
      },
      {
        version: 'v1.3.1',
        title: 'Precision 3D Folder Paper Morph & GitHub About / League Sync',
        publishedAt: '2026-12-13',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'FIX',
            text: 'Fixed the 3D Folder paper animation flash and landing alignment so the white paper now ejects from and tucks dead-center into the exact 48x48 folder icon slot with zero flicker.',
          },
          {
            tag: 'NEW',
            text: 'Synced the About modal bio, creator profile, and social media links dynamically from public `about.json` on GitHub with automatic platform icon matching and local caching.',
          },
          {
            tag: 'NEW',
            text: 'Synced weekly Competition leagues dynamically from public `leagues.json` on GitHub with 7-day auto-refresh, live season countdown, manual refresh button, and weekly rollover result banners.',
          },
        ],
      },
      {
        version: 'v1.3.0',
        title: 'Multi-Part Progress Rings, Richer Bitty & Paper-Sheet 3D Morph',
        publishedAt: '2026-12-11',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'NEW',
            text: 'Introduced Duolingo-style Multi-Part Levels (`Part 1 of 3` for lessons, `2` parts for Checkpoints & Final Boss) with animated SVG circular progress rings around every active path node.',
          },
          {
            tag: 'NEW',
            text: 'Expanded every unit across all 7 languages to 5 progressive lesson nodes plus Bonus Chest (420 lessons total), adding dedicated Code Lab & Speed Drill nodes with distinct multi-part banks.',
          },
          {
            tag: 'NEW',
            text: 'Expanded Bitty dialogue to 12+ unique non-repeating lines per category across `Normal`, `Sarcastic`, and `Flirty`, plus interactive rapid-tap Easter egg expressions (`giggle`, `salty`, `blush`).',
          },
          {
            tag: 'IMPROVED',
            text: 'Upgraded 3D folder popups to a 2-phase Paper-Sheet Morph animation with live folder-flap tilt and tuned haptic patterns for Bitty pokes, ring fills, and folder transitions.',
          },
          {
            tag: 'FIX',
            text: 'Eliminated the stray background card edge peeking beneath the sticky Learning Path header and verified zero ring clipping across 360px to 1280px screens.',
          },
        ],
      },
      {
        version: 'v1.2.0',
        title: 'Floating Pill Nav, True 3D Folder Morph & Unified Motion',
        publishedAt: '2026-12-08',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'NEW',
            text: 'Redesigned bottom navigation into a compact floating pill dock with crisp icon-only tabs and your live custom SVG Avatar on the Account tab.',
          },
          {
            tag: 'NEW',
            text: 'Upgraded both All Courses and Syntax Summary into true FLIP 3D folder popups that expand from and fold right back into the tapped folder icon.',
          },
          {
            tag: 'IMPROVED',
            text: 'Unified app-wide motion grammar across bottom tabs, drill-down routes, slide-up bottom sheets, and 3D folders at 60fps.',
          },
          {
            tag: 'IMPROVED',
            text: 'Consolidated Release Notes to a single clean entry point on the `v1.2.0` version pill beside the Bitloop title.',
          },
          {
            tag: 'FIX',
            text: 'Fixed split inline code chips in Legal & Release Notes readers, prevented bottom-dock overlap, and hardened layout padding across 360px to 1280px screens.',
          },
        ],
      },
      {
        version: 'v1.1.0',
        title: 'Bitty Personalities, 3D Folders, Code Typing & 12-Unit Mastery',
        publishedAt: '2026-12-05',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'NEW',
            text: 'Added 3 selectable Bitty personalities (`Normal`, `Sarcastic`, `Flirty`) with live SVG facial expressions and dynamic coaching dialogue.',
          },
          {
            tag: 'NEW',
            text: 'Expanded Onboarding & Avatar Studio with Male and Female geometric SVG presets (including fade, hoodie, bob, long hair, ponytail, and hijab styles).',
          },
          {
            tag: 'NEW',
            text: 'Introduced 3D layered SVG folder buttons with origin-morph open/close animations for All Courses and Syntax Summary.',
          },
          {
            tag: 'NEW',
            text: 'Expanded the lesson engine to 7 interactive question types including `type_code` with quick symbol chips, `predict_output`, `multi_select`, and `true_false`.',
          },
          {
            tag: 'NEW',
            text: 'Expanded all 7 programming languages to 12 progressive units (84 units / 336 lessons) and added GitHub-synced Privacy Policy & Terms reader.',
          },
          {
            tag: 'IMPROVED',
            text: 'Upgraded tactile haptic feedback engine with 8 tuned vibration patterns and hardened strict z-index layering across headers, sheets, and Spotlight Tour.',
          },
        ],
      },
      {
        version: 'v1.0.1',
        title: 'Bitty Onboarding, Weekly Leagues, Account & Avatar Studio',
        publishedAt: '2026-12-02',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'NEW',
            text: 'Added interactive 5-step first-time onboarding guided by Bitty to personalize your name, goal, coding level, and starting language.',
          },
          {
            tag: 'NEW',
            text: 'Launched 4-tab Bottom Navigation (`Home`, `Learn`, `Leagues`, `Account`) plus 5-tier Weekly League Competition from Bronze to Diamond.',
          },
          {
            tag: 'NEW',
            text: 'Introduced Account profile screen with geometric SVG Avatar customizer, active language chips, and 5 real progress achievements.',
          },
          {
            tag: 'NEW',
            text: 'Added grouped Learning Experience preferences (`Sound Effects`, `Haptic Feedback`, `Animations`, `Motivational Messages`) and live Bitty encouragement in lessons.',
          },
          {
            tag: 'IMPROVED',
            text: 'Added complete `Delete App Data` wipe confirmation with instant local storage reset and clean exit screen.',
          },
        ],
      },
      {
        version: 'v0.5.0',
        title: 'Points Economy, Bottom Sheets & Dynamic Release Notes',
        publishedAt: '2026-11-26',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'NEW',
            text: 'Added dynamic Release Notes modal synced from public GitHub releases with local fallback and `CHANGELOG.md` link.',
          },
          {
            tag: 'NEW',
            text: 'Introduced unified `Points` currency (+25 Lesson, +60 Checkpoint, +120 Final Boss) with Heart/Clue exchange shop and 5-hour persistent cooldown timer.',
          },
          {
            tag: 'NEW',
            text: 'Added single-use SHA-256 redeem codes via `crypto.subtle.digest` and an About Awan info sheet.',
          },
          {
            tag: 'IMPROVED',
            text: 'Upgraded modals to responsive 60fps spring-bounce Slide-Up Bottom Sheets with background scroll lock and richer Light/Dark studio grid contrast.',
          },
          {
            tag: 'IMPROVED',
            text: 'Added Settings SFX volume slider (0% to 100%) wired to a shared Web Audio `GainNode` plus View Transitions circular theme reveals.',
          },
          {
            tag: 'FIX',
            text: 'Hardened z-index layering, scrollbar clipping inside rounded shells, and 360px mobile touch targets.',
          },
        ],
      },
      {
        version: 'v0.4.0',
        title: '7-Unit Mastery Paths, Final Boss & Spotlight Tour',
        publishedAt: '2026-11-18',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'NEW',
            text: 'Expanded all 7 programming tracks to 7 progressive units (196 lessons, 994 questions) culminating in a `Final Boss` exam.',
          },
          {
            tag: 'NEW',
            text: 'Added brisk startup splash screen, non-blocking update check toast, and 6-step interactive Spotlight Tour.',
          },
          {
            tag: 'IMPROVED',
            text: 'Added lazy dynamic `import()` course loading and reactive Bitty companion greeting and combo animations.',
          },
        ],
      },
      {
        version: 'v0.3.0',
        title: 'Coding Studio Foundation',
        publishedAt: '2026-11-10',
        url: GITHUB_CONFIG.releasesWebUrl,
        source: 'bundled',
        changes: [
          {
            tag: 'NEW',
            text: 'Launched 9 unified Material 3 dark and light theme presets, 3-star lesson mastery, and `JSON` backup import/export.',
          },
          {
            tag: 'IMPROVED',
            text: 'Built 4 interactive challenge formats: `arrange_blocks`, `fill_blank`, `bug_hunter`, and `match_pairs` with sandboxed HTML/CSS preview.',
          },
        ],
      },
    ];
  }

  return [
    {
      version: 'v1.4.0',
      title: 'Bahasa ke-8 Go (Golang), 16 Unit (80 Level) & Jalur 4 Bagian',
      publishedAt: '2026-12-19',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'NEW',
          text: 'Menambahkan `Go (Golang)` sebagai bahasa pemrograman ke-8 dengan 16 unit progresif (80 level), 16 Ringkasan Sintaks, dan ikon SVG monokrom khusus.',
        },
        {
          tag: 'NEW',
          text: 'Memperluas seluruh 7 bahasa sebelumnya (`Python`, `JavaScript`, `TypeScript`, `C++`, `HTML & CSS`, `Java`, `SQL`) dari 12 menjadi 16 unit (80 level per bahasa, total 640 level) dengan migrasi progres aman.',
        },
        {
          tag: 'NEW',
          text: 'Menghadirkan arsitektur 4 Bagian (`Bagian 1` sampai `Bagian 4`) di `LearningPathScreen` lengkap dengan kartu Pengalih Bagian dan pemilih portal (`z-40`) yang hanya me-render 4 unit aktif agar guliran tetap mulus 60fps.',
        },
        {
          tag: 'IMPROVED',
          text: 'Memperbarui animasi folder 3D dengan pegas rAF tunggal bernuansa aksen tema serta menyegarkan seluruh preset Mode Terang dengan kartu putih bersih dan aksen cerah standar WCAG AA.',
        },
      ],
    },
    {
      version: 'v1.3.3',
      title: 'Folder 3D Bebas Dobel, Liga Resmi GitHub, Navigasi Mode Terang & Pelajaran 100dvh',
      publishedAt: '2026-12-17',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'FIX',
          text: 'Menegakkan fase animasi terpisah penuh pada `FolderPopup` plus pantulan halus ikon folder saat buka/tutup agar proxy kertas putih dan kotak modal tidak pernah muncul bersamaan.',
        },
        {
          tag: 'IMPROVED',
          text: 'Menghapus seluruh pesaing tiruan sehingga Kompetisi hanya menampilkan klasemen resmi dari `leagues.json` GitHub bersama XP Mingguan lokal kamu dan tombol Muat Ulang.',
        },
        {
          tag: 'IMPROVED',
          text: 'Meningkatkan kontras bilah navigasi melayang di Mode Terang dengan kapsul putih tegas, bingkai kontras tinggi, ikon nonaktif jelas, dan pil aktif berwarna aksen solid.',
        },
        {
          tag: 'NEW',
          text: 'Menambahkan catatan easter-egg koding samar dwibahasa serta sketsa garis tipis monitor, editor kode, chip CPU, laptop, dan cabang git di latar cetak biru studio.',
        },
        {
          tag: 'FIX',
          text: 'Memperkuat `LessonScreen` dengan tata letak `100dvh` terkunci, dok umpan balik sejajar alur tanpa tumpang tindih, dan bebas luapan di seluruh 7 tipe soal.',
        },
      ],
    },
    {
      version: 'v1.3.2',
      title: 'Perbaikan Portal Modal, Proxy Folder 3D Mulus, Studio Avatar & Profil Liga',
      publishedAt: '2026-12-15',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'FIX',
          text: 'Memindahkan seluruh lembar bawah dan modal melalui portal `document.body` agar Edit Profil & Avatar selalu tampil rapi di atas bilah navigasi melayang.',
        },
        {
          tag: 'FIX',
          text: 'Membangun ulang animasi Folder 3D memakai Proxy Kertas GPU ringan dan dimensi modal stabil untuk menghilangkan gepeng, lompatan tinggi, dan kilatan putih.',
        },
        {
          tag: 'NEW',
          text: 'Memperluas Studio Avatar SVG dengan 6 ekspresi wajah, 8 gaya rambut per gender, 7 warna rambut, 8 aksesori, 4 gaya pakaian, 8 latar, serta tombol Acak Avatar.',
        },
        {
          tag: 'IMPROVED',
          text: 'Meningkatkan papan Kompetisi Liga dengan perisai peringkat Emas/Perak/Perunggu, avatar bulat berdukungan `avatarUrl`, format XP, dan kartu profil peserta saat diketuk.',
        },
        {
          tag: 'IMPROVED',
          text: 'Menghapus tombol duplikat Ekspor dan Hapus Data Aplikasi dari Edit Profil & Avatar agar pengelolaan data terpusat rapi di Pengaturan.',
        },
      ],
    },
    {
      version: 'v1.3.1',
      title: 'Presisi Animasi Kertas Folder 3D & Sinkronisasi About / Liga GitHub',
      publishedAt: '2026-12-13',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'FIX',
          text: 'Memperbaiki kilatan putih dan posisi mendarat animasi kertas Folder 3D agar keluar dan masuk tepat di tengah slot ikon folder 48x48 tanpa kedipan.',
        },
        {
          tag: 'NEW',
          text: 'Menyinkronkan isi modal Tentang Aplikasi dan tautan media sosial secara dinamis dari file publik `about.json` di GitHub lengkap dengan pencocokan ikon otomatis dan cache lokal.',
        },
        {
          tag: 'NEW',
          text: 'Menyinkronkan data Kompetisi Liga secara mingguan dari file publik `leagues.json` di GitHub dengan pembaruan otomatis 7 hari, hitung mundur musim, tombol segarkan, dan banner hasil pekan.',
        },
      ],
    },
    {
      version: 'v1.3.0',
      title: 'Cincin Progres Multi-Bagian, Bitty Lebih Hidup & Morph Lembar Kertas',
      publishedAt: '2026-12-11',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'NEW',
          text: 'Menghadirkan Level Multi-Bagian ala Duolingo (`Bagian 1 dari 3` untuk pelajaran, `2` bagian untuk Ujian Unit & Final) lengkap dengan cincin progres SVG melingkar di sekitar node aktif.',
        },
        {
          tag: 'NEW',
          text: 'Memperluas setiap unit di seluruh 7 bahasa menjadi 5 node pelajaran progresif plus Peti Bonus (420 pelajaran total), termasuk Lab Kode & Latihan Cepat dengan soal berbeda di tiap bagian.',
        },
        {
          tag: 'NEW',
          text: 'Memperkaya dialog Bitty menjadi 12+ kalimat unik anti-ulang per kategori untuk `Normal`, `Sinis`, dan `Menggoda`, plus ekspresi kejutan saat Bitty diketuk cepat 3 kali.',
        },
        {
          tag: 'IMPROVED',
          text: 'Meningkatkan popup Folder 3D dengan animasi 2 fase Paper-Sheet Morph, kelopak folder yang ikut terbuka, dan pola getaran haptik baru untuk sentuhan Bitty, pengisian cincin, dan folder.',
        },
        {
          tag: 'FIX',
          text: 'Menghilangkan garis kotak latar yang mengintip di bawah header lengket Jalur Belajar serta memastikan cincin progres tidak terpotong di layar 360px hingga 1280px.',
        },
      ],
    },
    {
      version: 'v1.2.0',
      title: 'Navigasi Kapsul Melayang, Morph Folder 3D & Animasi Terpadu',
      publishedAt: '2026-12-08',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'NEW',
          text: 'Merancang ulang navigasi bawah menjadi bilah kapsul melayang ringkas khusus ikon lengkap dengan Avatar SVG aktif kamu di tab Akun.',
        },
        {
          tag: 'NEW',
          text: 'Meningkatkan Daftar Kursus dan Ringkasan Sintaks dengan animasi FLIP origin-morph sejati yang mengembang dan melipat kembali tepat ke ikon folder 3D.',
        },
        {
          tag: 'IMPROVED',
          text: 'Menyatukan ritme animasi di seluruh aplikasi untuk perpindahan tab, navigasi masuk/kembali, lembar bawah, dan folder 3D secara mulus 60fps.',
        },
        {
          tag: 'IMPROVED',
          text: 'Menyederhanakan akses Catatan Rilis menjadi satu titik bersih melalui lencana `v1.2.0` di samping judul Bitloop.',
        },
        {
          tag: 'FIX',
          text: 'Memperbaiki potongan kotak kode inline di pembaca Privasi dan Catatan Rilis, jarak aman navigasi bawah, serta padding rapi dari layar 360px hingga 1280px.',
        },
      ],
    },
    {
      version: 'v1.1.0',
      title: 'Kepribadian Bitty, Folder 3D, Ketik Kode & 12 Unit Bahasa',
      publishedAt: '2026-12-05',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'NEW',
          text: 'Menambahkan 3 kepribadian Bitty (`Normal`, `Sinis`, `Menggoda`) lengkap dengan ekspresi wajah SVG dinamis dan dialog responsif.',
        },
        {
          tag: 'NEW',
          text: 'Memperluas Onboarding & Studio Avatar dengan 2 tipe avatar geometris (`Laki-laki` dan `Perempuan` termasuk gaya hijab, kuncir, topi, dan hoodie).',
        },
        {
          tag: 'NEW',
          text: 'Hadir ikon Folder 3D berlapis dengan animasi origin-morph mengembang dari dalam folder untuk Daftar Kursus dan Ringkasan Sintaks.',
        },
        {
          tag: 'NEW',
          text: 'Menambahkan tipe soal interaktif baru: `type_code` (ketik kode dengan tombol simbol cepat), `predict_output`, `multi_select`, dan `true_false`.',
        },
        {
          tag: 'NEW',
          text: 'Memperluas seluruh 7 bahasa menjadi 12 unit progresif (84 unit / 336 pelajaran) serta pembaca Kebijakan Privasi & Ketentuan tersinkronisasi GitHub.',
        },
        {
          tag: 'IMPROVED',
          text: 'Meningkatkan mesin umpan balik haptik dengan 8 pola getaran halus serta memperbaiki lapisan z-index header, modal, dan Panduan Sorotan.',
        },
      ],
    },
    {
      version: 'v1.0.1',
      title: 'Onboarding Bitty, Kompetisi Liga, Akun & Avatar Studio',
      publishedAt: '2026-12-02',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'NEW',
          text: 'Menambahkan alur perkenalan 5 langkah bersama Bitty saat pertama kali membuka aplikasi untuk mengatur nama, tujuan, level koding, dan bahasa fokus.',
        },
        {
          tag: 'NEW',
          text: 'Hadir bilah Navigasi Bawah 4 tab (`Beranda`, `Belajar`, `Kompetisi`, `Akun`) beserta Kompetisi Liga Mingguan 5 tingkat dari Perunggu hingga Berlian.',
        },
        {
          tag: 'NEW',
          text: 'Menambahkan menu Akun dengan editor Avatar SVG geometris, chip bahasa aktif, serta 5 lencana pencapaian berbasis progres nyata.',
        },
        {
          tag: 'NEW',
          text: 'Menghadirkan kartu Pengalaman Belajar (`Efek suara`, `Tanggapan haptik`, `Animasi`, `Pesan motivasi`) lengkap dengan dukungan Bitty di tengah pelajaran.',
        },
        {
          tag: 'IMPROVED',
          text: 'Menambahkan tombol `Hapus Data Aplikasi` dengan konfirmasi aman untuk membersihkan data lokal dan mengembalikan aplikasi seperti baru.',
        },
      ],
    },
    {
      version: 'v0.5.0',
      title: 'Sistem Poin, Bottom Sheet & Catatan Rilis Otomatis',
      publishedAt: '2026-11-26',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'NEW',
          text: 'Menambahkan modal Catatan Rilis dinamis dari GitHub publik dengan cadangan lokal dan tautan `CHANGELOG.md`.',
        },
        {
          tag: 'NEW',
          text: 'Menghadirkan sistem `Poin` (+25 Pelajaran, +60 Ujian Unit, +120 Ujian Final), toko tukar Hati/Clue, dan timer pemulihan otomatis 5 jam.',
        },
        {
          tag: 'NEW',
          text: 'Menambahkan kode token sekali pakai berbasis SHA-256 (`crypto.subtle.digest`) serta lembar info Tentang Awan.',
        },
        {
          tag: 'IMPROVED',
          text: 'Mengubah semua modal menjadi Slide-Up Bottom Sheet 60fps dengan animasi pegas, kunci gulir latar, dan latar studio Mode Terang lebih tegas.',
        },
        {
          tag: 'IMPROVED',
          text: 'Menambahkan pengatur Volume SFX (0% sampai 100%) pada `GainNode` terpadu dan transisi tema melingkar View Transitions.',
        },
        {
          tag: 'FIX',
          text: 'Merapikan hierarki z-index, potongan scrollbar di sudut membulat, serta ruang sentuh ponsel 360px.',
        },
      ],
    },
    {
      version: 'v0.4.0',
      title: 'Jalur 7 Unit, Ujian Final & Panduan Interaktif',
      publishedAt: '2026-11-18',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'NEW',
          text: 'Memperluas seluruh 7 bahasa pemrograman menjadi 7 unit progresif (196 pelajaran, 994 soal) hingga tantangan `Ujian Final`.',
        },
        {
          tag: 'NEW',
          text: 'Menambahkan layar pembuka singkat, pemeriksaan pembaruan non-blokir, dan Tur Panduan 6 langkah.',
        },
        {
          tag: 'IMPROVED',
          text: 'Memuat modul kursus secara lazy `import()` serta menambahkan animasi sapaan dan perayaan kombo Bitty.',
        },
      ],
    },
    {
      version: 'v0.3.0',
      title: 'Fondasi Studio Koding',
      publishedAt: '2026-11-10',
      url: GITHUB_CONFIG.releasesWebUrl,
      source: 'bundled',
      changes: [
        {
          tag: 'NEW',
          text: 'Merilis 9 preset tema gelap dan terang Material 3, penilaian 3 bintang per pelajaran, serta cadangan progres `JSON`.',
        },
        {
          tag: 'IMPROVED',
          text: 'Menyediakan 4 format latihan interaktif: `arrange_blocks`, `fill_blank`, `bug_hunter`, dan `match_pairs` beserta pratinjau HTML/CSS.',
        },
      ],
    },
  ];
}

export function loadCachedRemoteReleases(): ReleaseEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CACHED_RELEASES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ReleaseEntry =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as ReleaseEntry).version === 'string' &&
        Array.isArray((item as ReleaseEntry).changes)
    );
  } catch {
    return [];
  }
}

export function saveCachedRemoteReleases(entries: ReleaseEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CACHED_RELEASES_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function loadDismissedReleaseVersions(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DISMISSED_RELEASES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((v): v is string => typeof v === 'string');
  } catch {
    return [];
  }
}

export function isReleaseAutoShowDismissed(version: string): boolean {
  const normalized = normalizeVersionTag(version);
  return loadDismissedReleaseVersions().includes(normalized);
}

export function setReleaseAutoShowDismissed(version: string, dismissed: boolean): string[] {
  const normalized = normalizeVersionTag(version);
  const current = loadDismissedReleaseVersions().filter((v) => v !== normalized);
  const next = dismissed ? [...current, normalized] : current;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(DISMISSED_RELEASES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors gracefully
    }
  }
  return next;
}

export function getEffectiveVersionTag(releases: readonly ReleaseEntry[]): string {
  const topRemote = releases[0]?.version;
  if (!topRemote) return APP_VERSION;
  return compareSemver(topRemote, APP_VERSION) >= 0 ? normalizeVersionTag(topRemote) : APP_VERSION;
}

export function formatReleaseDate(isoDate: string, locale: AppLocale): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  try {
    return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(parsed);
  } catch {
    return isoDate.slice(0, 10);
  }
}

function mapGitHubApiReleases(rawList: unknown): ReleaseEntry[] {
  if (!Array.isArray(rawList)) return [];
  const entries: ReleaseEntry[] = [];

  for (const raw of rawList) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as RawGitHubRelease;
    if (item.draft === true) continue;
    if (typeof item.tag_name !== 'string' || !item.tag_name.trim()) continue;

    const version = normalizeVersionTag(item.tag_name);
    const title =
      typeof item.name === 'string' && item.name.trim().length > 0
        ? item.name.trim()
        : version;
    const body = typeof item.body === 'string' ? item.body : '';
    const parsedChanges = parseReleaseBodyToChanges(body);
    const publishedAt =
      typeof item.published_at === 'string'
        ? item.published_at
        : typeof item.created_at === 'string'
        ? item.created_at
        : new Date().toISOString();
    const url =
      typeof item.html_url === 'string' && item.html_url.startsWith('https://')
        ? item.html_url
        : GITHUB_CONFIG.releasesWebUrl;

    entries.push({
      version,
      title,
      publishedAt,
      url,
      source: 'github',
      changes:
        parsedChanges.length > 0
          ? parsedChanges
          : [{ tag: 'IMPROVED', text: title }],
    });
  }

  return entries;
}

export interface FetchReleasesOptions {
  locale?: AppLocale;
  rawChangelogUrl?: string;
  releasesApiUrl?: string;
  rawFallbackUrl?: string;
  timeoutMs?: number;
  bustCache?: boolean;
  fetchImpl?: typeof fetch;
}

/**
 * Fetches release notes from GitHub (`CHANGELOG.md` first via CORS-safe simple GET,
 * then GitHub Releases API / fallback JSON). Always falls back cleanly to cached or bundled notes.
 */
export async function fetchPublicReleaseNotes(
  options: FetchReleasesOptions = {}
): Promise<ReleaseFetchResult> {
  const locale = options.locale ?? 'id';
  const changelogUrl = options.rawChangelogUrl ?? GITHUB_CONFIG.rawChangelogUrl;
  const apiUrl = options.releasesApiUrl ?? GITHUB_CONFIG.releasesApiUrl;
  const fallbackUrl = options.rawFallbackUrl ?? GITHUB_CONFIG.rawReleasesFallbackUrl;
  const timeoutMs = options.timeoutMs ?? GITHUB_CONFIG.startupTimeoutMs;
  const bustCache = options.bustCache === true;
  const bundled = getBundledReleaseNotes(locale);

  // 1. Primary: CORS-safe raw CHANGELOG.md (zero custom headers, zero GitHub API rate limit)
  try {
    const changelogRes = await safeFetch(changelogUrl, {
      timeoutMs,
      fetchImpl: options.fetchImpl,
      bustCache,
    });
    if (changelogRes.ok) {
      const markdown = await changelogRes.text();
      const parsed = parseChangelogMarkdown(markdown, GITHUB_CONFIG.changelogWebUrl);
      if (parsed.length > 0) {
        saveCachedRemoteReleases(parsed);
        const latestVersion = getEffectiveVersionTag(parsed);
        return {
          releases: parsed,
          latestVersion,
          fetchedFromRemote: true,
          hasNewerThanBundled: compareSemver(latestVersion, APP_VERSION) > 0,
        };
      }
    }
  } catch {
    // Fall through to GitHub Releases API below
  }

  const fetchJsonWithTimeout = (url: string): Promise<Response> =>
    safeFetch(url, {
      timeoutMs,
      fetchImpl: options.fetchImpl,
      headers: { Accept: 'application/vnd.github+json' },
      bustCache,
    });

  try {
    const response = await fetchJsonWithTimeout(apiUrl);
    if (response.ok) {
      const json = (await response.json()) as unknown;
      const remote = mapGitHubApiReleases(json);
      if (remote.length > 0) {
        saveCachedRemoteReleases(remote);
        const latestVersion = getEffectiveVersionTag(remote);
        return {
          releases: remote,
          latestVersion,
          fetchedFromRemote: true,
          hasNewerThanBundled: compareSemver(latestVersion, APP_VERSION) > 0,
        };
      }
    }
  } catch {
    // Try raw releases.json fallback below
  }

  try {
    const fallbackRes = await safeFetch(fallbackUrl, {
      timeoutMs,
      fetchImpl: options.fetchImpl,
      bustCache,
    });
    if (fallbackRes.ok) {
      const json = (await fallbackRes.json()) as unknown;
      const remote = mapGitHubApiReleases(json);
      if (remote.length > 0) {
        saveCachedRemoteReleases(remote);
        const latestVersion = getEffectiveVersionTag(remote);
        return {
          releases: remote,
          latestVersion,
          fetchedFromRemote: true,
          hasNewerThanBundled: compareSemver(latestVersion, APP_VERSION) > 0,
        };
      }
    }
  } catch {
    // Offline or repo not published yet -> clean fallback
  }

  const cached = loadCachedRemoteReleases();
  const resolved = cached.length > 0 ? cached : bundled;
  const latestVersion = getEffectiveVersionTag(resolved);
  return {
    releases: resolved,
    latestVersion,
    fetchedFromRemote: false,
    hasNewerThanBundled: compareSemver(latestVersion, APP_VERSION) > 0,
  };
}
