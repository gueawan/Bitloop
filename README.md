<div align="center">
  <img src="docs/logo.svg" alt="Bitloop Logo" width="112" height="112" />
  <h1>Bitloop</h1>
  <p>Interactive coding practice app for Android and Web.</p>
  <p>
    <img src="https://img.shields.io/badge/version-1.4.0-FF8FA3?style=flat&labelColor=181214" alt="Version 1.4.0" />
    <img src="https://img.shields.io/badge/platform-Android%20%26%20Web-3B82F6?style=flat&labelColor=181214" alt="Platform Android and Web" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-109E62?style=flat&labelColor=181214" alt="License CC BY-NC-SA 4.0" /></a>
    <img src="https://img.shields.io/badge/node-%3E%3D20.0.0-6E56CF?style=flat&labelColor=181214" alt="Node >=20.0.0" />
    <a href="https://github.com/gueawan/Bitloop/actions/workflows/build-apk.yml"><img src="https://github.com/gueawan/Bitloop/actions/workflows/build-apk.yml/badge.svg" alt="Build APK" /></a>
  </p>
  <p>
    <a href="README.md"><strong>English</strong></a> • <a href="README.id.md">Bahasa Indonesia</a>
  </p>
</div>

Bitloop organizes bite-sized coding drills into structured learning paths with an in-lesson code editor, syntax cheat sheets, and a mascot companion named Bitty. Everything runs locally on the user's device using `localStorage`, with no backend server, no user accounts, and no API keys.

## Key Features & Engineering Highlights

### Curriculum & Practice Engine
- **8 Programming Languages:** Python, JavaScript, TypeScript, C++, HTML & CSS, Java, SQL, and Go.
- **Structured Learning Path:** 16 units per language grouped into 4 Sections (4 units per section, 5 lessons per unit, 80 lessons per language, 640 lessons total), ending in a Unit 16 Final Exam and paired with 128 unit Syntax Cheat Sheets.
- **8 Interactive Question Types & Sandbox:** Block arrangement with FLIP animations (`arrange_blocks`), fill-in-the-blank (`fill_blank`), bug hunting (`bug_hunter`), pair matching (`match_pairs`), typed code sandbox with quick-symbol chips (`type_code`), output prediction (`predict_output`), multi-select (`multi_select`), true/false (`true_false`), plus sandboxed live HTML/CSS rendering (`LiveHtmlPreview`).

### Performance & Anti-Bloat Architecture
- **Lazy-Loaded Chunks:** Each of the 8 language curricula (`src/data/courses/*.ts`) and secondary screens (`LessonScreen`, `LearningPathScreen`, `OnboardingScreen`, `SettingsSheet`, `ReleaseNotesModal`, `CompetitionScreen`, `AccountScreen`) are code-split via dynamic `import()` and `React.lazy`.
- **4-Section DOM Cap:** `LearningPathScreen` mounts only the active 4-unit section instead of all 80 lesson nodes at once.
- **Isolated Timers:** The 1-second heart/clue countdowns (`HeartCountdownBadge`, `ClueCountdownBadge`) and the 60-second greeting clock (`TimeGreetingText`) run inside `React.memo` leaf components. `App.tsx` uses a single-shot exact timeout plus `visibilitychange` sync instead of 1Hz root polling.
- **GPU-Only Motion:** Zero `backdrop-filter: blur()`, zero external animation libraries. 3D folder popups use a single-element `requestAnimationFrame` spring loop (`transform` and `opacity` only), and lesson block transfers use native `getBoundingClientRect` FLIP transitions. All motion respects `prefers-reduced-motion` and the in-app Animations toggle.

### Game Loop & Progression
- **Hearts:** Maximum of 5 hearts (`MAX_HEARTS = 5`), regenerating 1 heart every 30 minutes based on persisted `lastHeartRegenAt` timestamps (0/5 to 5/5 takes 2 hours 30 minutes even when the app is closed).
- **Unlimited Clues:** Starts with 3 free clues (recharges when depleted after 5 hours) with no upper cap when earned through Point Shop exchanges, bonuses, or redeem codes.
- **19 Mission Badges:** Tracked from persisted local stats (7-day and 30-day streaks, perfect runs, no-clue completions, 15x combos, 15/50/150 stars, full section, Unit 16 Final Exam, all 8 languages, daily goal streaks, syntax opens, and sandbox runs), each granting a one-time Point bonus tracked in `claimedAchievementIds`.
- **Daily Goal & Weekly League:** 5, 10, or 15-minute daily targets configured during onboarding or Settings, plus a 5-tier weekly league (`bronze` through `diamond`) with optional `leagues.json` sync.

### Bitty Audio, Local Time & Native Notifications
- **Hybrid Audio Engine (`src/services/bittyVoice.ts`):** Lazy-loaded `.mp3` voice clips for onboarding and returning greetings (adapting to Bitty's `normal`, `sinis`, or `menggoda` personality) paired with 0 KB Web Audio API synthesized interaction sounds (`correct`, `wrong`, `streak`, `complete`, `bitty_tap`) and a 1-tap mute toggle.
- **Device-Aware Time (`src/utils/timeLocale.ts`):** Greetings (`04:00-10:59`, `11:00-14:59`, `15:00-17:59`, `18:00-03:59`) and `YYYY-MM-DD` streak day keys read directly from the device clock and local timezone. Displayed dates use `Intl.DateTimeFormat`, while redeem token expiration uses UTC epoch comparison (`Date.now() > Date.parse(expiresAt)`).
- **Personality-Driven Notifications (`src/services/notificationService.ts`):** Daily practice, streak-at-risk (20:30 local), full-hearts (`5/5`), and 2-day comeback reminders adapted to Bitty's active personality. Uses `@capacitor/local-notifications` on Android, Web `Notification` API in browsers (permission requested only when toggled on), and an in-app banner fallback (`BittyNotificationBanner`).

### Personalization & Self-Managed Sync
- **Material 3 Theme Presets:** 5 Dark themes (`Sakura Latte`, `Ocean Slate`, `Midnight Forest`, `Soft Violet`, `Warm Amber`) and 4 high-contrast Light themes (`Paper Sage`, `Crisp Mono`, `Berry Cream`, `Oat Caramel`) using pure `#FFFFFF` on dark accents, synced to the native Android Status Bar.
- **Auto Language & Typography:** Language preference supports `Auto` (reads `navigator.languages`, including Android per-app language and legacy `in-*` prefixes), `Bahasa Indonesia`, and `English`. UI font picker offers `Plus Jakarta Sans`, `Inter`, `Nunito`, and `Follow Device` (`--app-font-sans`, keeping monospace `IBM Plex Mono` code blocks untouched). Code font size supports `Small` (`13px`), `Medium` (`15px`), `Large` (`18px`), and `System` (`0.9375rem`) via `--code-font-size`.
- **Backups, Update Checker & Redeem System:** Export/import `.json` progress backups, non-blocking startup update check against GitHub `about.json` (2500ms `AbortController` timeout + dismissible changelog modal), and a 2-tier Redeem Code system (SHA-256 Creator tokens + GitHub `redeem.json` single-use player event codes).

## Tech Stack

- **UI & Build:** React 19, TypeScript 7, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`), `lucide-react`
- **Android Native Runtime:** Capacitor 7 (`@capacitor/core`, `@capacitor/android`, `@capacitor/app`, `@capacitor/status-bar`, `@capacitor/local-notifications`)
- **Testing:** Node built-in test runner (`node:test`) executed with `tsx`
- **CI/CD:** GitHub Actions (`.github/workflows/build-apk.yml`) with Node 20 and Java 21 (Temurin)

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── build-apk.yml              # Manual & tag-triggered Android APK cloud build
├── android/                           # Capacitor native Android project (v1.4.0)
│   └── app/src/main/
│       ├── AndroidManifest.xml        # INTERNET & POST_NOTIFICATIONS permissions
│       └── res/                       # Custom Bitloop {>_} adaptive & mipmap icons
├── docs/
│   └── logo.svg                       # Repository studio logo asset
├── public/
│   ├── audio/bitty/README.md          # Optional .mp3 voice pack & SFX override guide
│   └── redeem.json                    # Sample player event redeem code template
├── scripts/
│   ├── generate-android-icons.mjs     # Generates 15 anti-aliased {>_} PNG mipmaps
│   └── hash-token.mjs                 # Generates lowercase SHA-256 Creator token hashes
├── src/
│   ├── components/                    # Reusable UI, modals, 3D folder popup, Bitty SVG
│   │   ├── BackgroundSchematics.tsx   # Technical grid + 13 dev easter-egg pills
│   │   ├── BitloopLogo.tsx            # 3D tile & transparent terminal {>_} glyph
│   │   ├── BittyCompanion.tsx         # Personality-driven SVG mascot
│   │   ├── BittyNotificationBanner.tsx# In-app notification fallback banner
│   │   ├── BottomNavBar.tsx           # Floating pill bottom nav (z-30)
│   │   ├── FolderIcon3D.tsx           # 3D SVG folder trigger with flap hinge
│   │   ├── FolderPopup.tsx            # Single-element rAF spring folder modal
│   │   ├── ResourceShopModal.tsx      # Point Shop, isolated countdowns, Redeem Code
│   │   ├── SplashScreen.tsx           # Real async startup progress screen
│   │   └── UpdateOfferModal.tsx       # Semver update prompt with changelog bullets
│   ├── config/
│   │   ├── githubConfig.ts            # Public GitHub raw URLs (zero API keys)
│   │   └── tokens.ts                  # SHA-256 Creator token hash list
│   ├── data/
│   │   ├── courseIndex.ts             # Lightweight metadata + lazy course loaders
│   │   └── courses/                   # 8 lazy-loaded languages (16 units each)
│   ├── l10n/strings.ts                # Bilingual UI string dictionary (id / en)
│   ├── models/types.ts                # Core TypeScript domain models
│   ├── screens/
│   │   ├── AccountScreen.tsx          # Profile, stats, 19 mission badges
│   │   ├── CompetitionScreen.tsx      # 5-tier weekly league standings
│   │   ├── LearningPathScreen.tsx     # 4-section learning path & unit chests
│   │   ├── LessonScreen.tsx           # 8 question types, FLIP blocks, sandbox
│   │   ├── OnboardingScreen.tsx       # 8-step setup including Target Harian
│   │   ├── SettingsSheet.tsx          # Themes, auto locale, fonts, notifications
│   │   └── WelcomeScreen.tsx          # Studio home, 3D folders, time greeting
│   ├── services/
│   │   ├── aboutService.ts            # GitHub about.json sync & cache
│   │   ├── bittyVoice.ts              # Lazy .mp3 playback + Web Audio SFX
│   │   ├── nativeAndroidService.ts    # Capacitor Back button & Status Bar hooks
│   │   ├── notificationService.ts     # Hybrid Capacitor / Web / in-app reminders
│   │   ├── redeemService.ts           # SHA-256 Creator + GitHub redeem.json engine
│   │   ├── startupService.ts          # Async startup pipeline & semver comparator
│   │   └── storageService.ts          # localStorage persistence & .json export
│   ├── theme/
│   │   ├── fonts.ts                   # --app-font-sans & --code-font-size manager
│   │   └── presets.ts                 # 5 Dark & 4 Light Material 3 tonal themes
│   ├── utils/
│   │   ├── folderMotion.ts            # Damped spring & top-slot flight trajectory
│   │   ├── leagueEngine.ts            # Weekly league & 19 mission badge evaluator
│   │   ├── lessonEngine.ts            # Answer eval, 30m heart regen, backup schema
│   │   └── timeLocale.ts              # Local greetings, YYYY-MM-DD keys, auto locale
│   ├── App.tsx                        # Root state, lazy routes, native back handler
│   └── index.css                      # CSS variables, GPU keyframes, safe-area rules
├── capacitor.config.json              # Capacitor Android config (dev.gueawan.bitloop)
├── index.html                         # viewport-fit=cover & display=swap Google Fonts
├── LICENSE                            # CC BY-NC-SA 4.0 license & copyright notice
├── package.json
└── vite.config.ts                     # base: './' for Android WebView asset loading
```

## Getting Started & Commands

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Typecheck and production build
npm run lint
npm run build

# Run unit tests
npx tsx --test \
  src/services/startupService.test.ts \
  src/utils/folderMotion.test.ts \
  src/utils/timeLocale.test.ts \
  src/services/notificationService.test.ts \
  src/utils/lessonEngine.test.ts \
  src/services/redeemService.test.ts \
  src/services/bittyVoice.test.ts \
  src/services/githubSync.test.ts

# Sync web build into native Android project
npx cap sync android
```

### Building the Android APK in GitHub Actions

No local Android Studio setup is required. Open the repository's **Actions** tab on GitHub, select **Build Bitloop Android APK** (`.github/workflows/build-apk.yml`), and click **Run workflow** (or push a version tag matching `v*`). Once finished, download **`Bitloop-v1.4.0.apk`** from the workflow run artifacts.

## Maintainer Guide

### 1. Adding a Private Creator Token (SHA-256)

Creator tokens refill Hearts to `5/5`, grant `+10` Clues, never expire, and can be reused unlimited times. Plaintext codes are never stored in the repository.

```bash
node scripts/hash-token.mjs "YOUR_PRIVATE_CODE"
```

Copy the printed 64-character lowercase hex hash into `CREATOR_TOKEN_HASHES` in `src/config/tokens.ts`.

### 2. Managing Player Event Codes (`redeem.json`)

Place `redeem.json` at the root of the public GitHub repository (`GITHUB_CONFIG.redeemUrl`). Each code is checked against `expiresAt` (UTC ISO timestamp) and restricted to 1 claim per device via `localStorage`:

```json
{
  "codes": [
    {
      "code": "BITLOOP2026",
      "hearts": 2,
      "clues": 3,
      "points": 50,
      "expiresAt": "2026-12-31T23:59:59Z",
      "label": "Special Bonus"
    }
  ]
}
```

### 3. Publishing App Update Notices (`about.json`)

The startup pipeline (`src/services/startupService.ts`) fetches `about.json` with a strict `2500ms` timeout. When `latestVersion` is higher than local `APP_SEMVER`, users see the dismissible Update Available modal with localized changelog bullets:

```json
{
  "creatorName": "Awan",
  "latestVersion": "1.5.0",
  "updateUrl": "https://github.com/gueawan/Bitloop/releases/latest",
  "releaseNotes": {
    "id": [
      "Penambahan materi latihan baru",
      "Perbaikan performa Android WebView"
    ],
    "en": [
      "Added new practice modules",
      "Improved Android WebView performance"
    ]
  }
}
```

## License & Usage Rules

Bitloop is licensed under the [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](LICENSE) license. Copyright (c) 2026 Fathir Adila Satriawan ([@gueawan](https://github.com/gueawan)). This covers the source code, curriculum content, and visual/audio assets in this repository.

| Allowed | Prohibited |
| --- | --- |
| Use the app freely for personal learning, school, or campus study. | **Commercial use:** Selling the app, paid distribution, adding ads, paywalls, or subscriptions, bundling into paid courses or bootcamps, or using it for business or monetized services without written permission from the author. |
| Read, inspect, and learn from the entire source code. | **Closed-source distribution:** Modifying Bitloop and releasing an APK or web build while hiding or withholding the modified source code. |
| Fork, modify, add features, or adapt the codebase for non-commercial projects. | **Removing attribution or rebranding as your own:** Removing the original author's name or license file, or claiming Bitloop as your own original creation. |
| Redistribute or deploy modified versions publicly, as long as the full modified source code stays open under the same `CC BY-NC-SA 4.0` license and clearly credits the original creator (`Fathir Adila Satriawan / @gueawan`) with a link to [the original repository](https://github.com/gueawan/Bitloop). | **Changing the license:** Relicensing forks or derivative works under a more permissive license (such as MIT) or a proprietary license. |

For commercial licensing or collaboration inquiries, contact the author directly on GitHub at [@gueawan](https://github.com/gueawan).
