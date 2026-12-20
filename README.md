<div align="center">
  <img src="docs/logo.svg" alt="Bitloop Logo" width="112" height="112" />
  <h1>Bitloop</h1>
  <p>Interactive coding practice studio for Native Android and Web.</p>
  <p>
    <img src="https://img.shields.io/badge/native%20android-v1.6.1-FF8FA3?style=flat&labelColor=181214" alt="Bitloop Native v1.6.1" />
    <img src="https://img.shields.io/badge/android-7.0%2B%20(API%2024)-109E62?style=flat&labelColor=181214" alt="Android 7.0+ (API 24)" />
    <img src="https://img.shields.io/badge/platform-Native%20Android%20%26%20Web-3B82F6?style=flat&labelColor=181214" alt="Platform Native Android and Web" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-6E56CF?style=flat&labelColor=181214" alt="License CC BY-NC-SA 4.0" /></a>
    <a href="https://github.com/gueawan/Bitloop/actions/workflows/build-native-apk.yml"><img src="https://github.com/gueawan/Bitloop/actions/workflows/build-native-apk.yml/badge.svg" alt="Build Native APK" /></a>
  </p>
  <p>
    <a href="https://github.com/gueawan/Bitloop/releases/latest"><strong>Download Bitloop-Native-v1.6.1.apk</strong></a> • <a href="CHANGELOG.md">Changelog</a> • <a href="README.id.md">Bahasa Indonesia</a>
  </p>
</div>

Bitloop organizes bite-sized coding drills into structured learning paths with interactive code exercises, syntax cheat sheets, and a mascot companion named Bitty. Everything runs offline-first directly on the user's device with zero ads, zero user accounts, and zero API keys.

Bitloop is maintained by **[@gueawan](https://github.com/gueawan)** in two editions inside this repository:

- **Bitloop Native (`bitloop-native/`, v1.6.1):** 100% Native Android app built with **React Native + Expo** (zero WebView, compact `arm64-v8a` APK, 60fps UI-thread animations via `react-native-reanimated`, supporting **Android 7.0+ / API 24**).
- **Bitloop Web (`src/`, v1.4.0):** Lightweight browser edition built with React, TypeScript, Vite, and Tailwind CSS.

## Download & Install (Android)

1. Open [GitHub Releases](https://github.com/gueawan/Bitloop/releases/latest) and download **`Bitloop-Native-v1.6.1.apk`**.
2. Open the downloaded `.apk` file on your Android 7.0+ phone and allow installation from your browser or file manager if prompted.
3. Future updates are checked automatically at startup against GitHub Releases and link directly to the newest `.apk` asset via **Update Sekarang**.

## Key Features

### Curriculum & Interactive Practice
- **8 Programming Languages:** Python, JavaScript, TypeScript, C++, HTML & CSS, Java, SQL, and Go.
- **128 Units / 640 Levels:** 16 progressive units per language grouped into 4 Sections (`Bagian 1` to `Bagian 4`, 4 units per section, 5 lessons per unit) ending with a Unit 16 Final Exam, paired with 128 unit Syntax Cheat Sheets.
- **8 Gamified Exercise Types:** Arrange code blocks with spring pop animations (`arrange_blocks`), fill-in-the-blank (`fill_blank`), bug hunting (`bug_hunter`), pair matching (`match_pairs`), code typing with quick-symbol chips (`type_code`), output prediction (`predict_output`), multi-select (`multi_select`), and true/false (`true_false`), complete with mistake diagnosis (`Penyebab Salah`).

### Bitty Mascot, Voice & Preloaded Tactile SFX
- **Organic Talking Mouth Animation:** Bitty reacts to voice playback with a smooth GPU-animated mouth loop, subtle speech bounce, head tilt, and periodic blinking across 3 personalities (`Normal`, `Sinis`, `Menggoda`).
- **Local Voice Clips (`.mp3`):** 77 bundled single-channel interruptible Indonesian voice clips (automatically suppressed cleanly when the active language is non-Indonesian, with a 1-tap mute button).
- **17 Preloaded Tactile SFX:** Lightweight `.wav` interaction sounds preloaded on startup for `0ms` latency across buttons, tab switches, folder open/close, bottom sheets, ON/OFF toggles, theme switches, Bitty taps, quiz block pick/remove, combos, wrong thuds, rewards, and level completion, controlled by a 60fps UI-thread Volume SFX slider.

### 60fps Native Android UI & Personalization
- **9 Material 3 Theme Presets:** 5 Dark themes (`Sakura Latte`, `Ocean Slate`, `Midnight Forest`, `Soft Violet`, `Warm Amber`) and 4 high-contrast Light themes (`Paper Sage`, `Crisp Mono`, `Berry Cream`, `Oat Caramel`) with instant zero-blur radial ripple transitions and transparent edge-to-edge system bars.
- **UI-Thread Animations:** Spring-bounce directional tab switching, pocket-lip clipped 3D folder popups (`Daftar Kursus` & `Ringkasan Sintaks`), smooth level node popovers, post-onboarding terminal boot-up welcome sequence, and a cached static-cutout 6-step Guided Tour.
- **Typography & Localization:** Automatic device language detection (`Auto`, `Bahasa Indonesia`, `English`), 4 UI font choices (`Plus Jakarta Sans`, `Inter`, `Nunito`, `Follow Device`), and reactive Code Font Size (`Small 13`, `Medium 15`, `Large 18`, `System`) wired across every quiz block and syntax sheet.
- **Customization & Progression:** 19 mission badges, SVG Avatar Studio, 5-heart regeneration (30 minutes per heart), unlimited Clues, daily targets (5/10/15 minutes), local study reminder notifications, offline cryptographic redeem codes + GitHub `redeem.json`, and portable `.json` progress backup/import.
- **Accountless Weekly League:** Real-time weekly Top 15 multiplayer leaderboard via Firebase Realtime Database REST API with an anonymous per-device ID, local offline cache, and pending XP retry queue.

## Tech Stack

### Native Android Edition (`bitloop-native/`)
- **Runtime & UI:** React Native 0.88, Expo SDK 58, TypeScript, `react-native-reanimated`, `react-native-gesture-handler`, `react-native-svg`, `react-native-safe-area-context`
- **Native Capabilities:** `expo-audio`, `expo-haptics`, `expo-notifications`, `expo-font`, `expo-localization`, `expo-crypto`, `@react-native-async-storage/async-storage`
- **CI/CD:** GitHub Actions (`.github/workflows/build-native-apk.yml`) builds `Bitloop-Native-v*.apk` (`arm64-v8a`, `minSdkVersion 24`) and auto-publishes it to GitHub Releases on `v*` tags.

### Web Edition (`src/`)
- **UI & Build:** React 19, TypeScript, Vite, Tailwind CSS 4, `lucide-react`

## Project Structure

```text
.
├── .github/workflows/
│   ├── build-native-apk.yml          # Release APK build & GitHub Releases auto-publish (v*)
│   └── build-apk.yml                 # Legacy Capacitor WebView APK workflow
│
├── bitloop-native/                   # Native Android Edition (React Native + Expo, v1.6.1)
│   ├── assets/
│   │   ├── audio/
│   │   │   ├── bitty/                # 77 bundled Indonesian Bitty .mp3 voice clips
│   │   │   └── sfx/                  # 17 preloaded tactile .wav SFX assets
│   │   ├── icon.png                  # App launcher & adaptive icon assets
│   │   └── splash-icon.png           # Native boot splash asset
│   ├── plugins/
│   │   ├── withMinSdk24.js           # Guarantees Android 7.0+ (API 24) minSdkVersion
│   │   ├── withTransparentNavBar.js  # Transparent edge-to-edge system bar styles
│   │   ├── withReleaseDebugSigning.js# Release APK signing config hook
│   │   └── withMavenMirror.js        # Google Maven mirror for reliable CI builds
│   ├── src/
│   │   ├── components/               # BittyMascot, FolderPopup, SlideUpSheet, SpotlightTour,
│   │   │                             # StartupSplashOverlay, BootUpWelcomeOverlay, UpdateOfferPopup,
│   │   │                             # ThemeRevealOverlay, SettingsBottomSheet, ReleaseNotesSheet, etc.
│   │   ├── config/                   # githubConfig.ts, tokens.ts
│   │   ├── context/                  # ThemeContext.tsx, OverlayPortalContext.tsx
│   │   ├── data/                     # courseIndex.ts & courses/ (8 languages, 128 units / 640 levels)
│   │   ├── l10n/                     # strings.ts (bilingual id / en)
│   │   ├── models/                   # types.ts
│   │   ├── screens/                  # OnboardingScreen, HomeScreen, LearnScreen, LessonScreen,
│   │   │                             # LeagueScreen, ProfileSettingsScreen
│   │   ├── services/                 # audioService, sfxService, audioAssetMap, courseRepository,
│   │   │                             # leagueService, notificationService, redeemService,
│   │   │                             # remoteSyncService, storageService, kvStore
│   │   ├── theme/                    # presets.ts (5 Dark + 4 Light), fonts.ts, typography.ts
│   │   ├── utils/                    # lessonEngine, leagueEngine, folderMotion, bittyDialogue,
│   │   │                             # redeemToken, redeemCodes, safeFetch, timeLocale
│   │   └── core.native.test.ts       # Core unit tests (curricula, audio, SFX, sync, tokens)
│   ├── App.tsx                       # Root shell, startup splash, boot-up, spring tabs & modals
│   ├── app.config.ts                 # Expo Android config (dev.gueawan.bitloop, v1.6.1)
│   ├── babel.config.js               # babel-preset-expo + production console stripping
│   ├── index.ts                      # Expo entry point
│   └── package.json
│
├── src/                              # Web Edition (React + TypeScript + Vite + Tailwind CSS)
│   ├── components/                   # Reusable web UI, 3D folders, modals, Bitty companion
│   ├── config/                       # GitHub raw URLs & creator token hashes
│   ├── data/                         # Lazy-loaded 8-language curricula (16 units each)
│   ├── l10n/                         # Bilingual web UI strings (id / en)
│   ├── models/                       # Shared domain models
│   ├── screens/                      # Welcome, LearningPath, Lesson, Onboarding, League, Account, Settings
│   ├── services/                     # Voice/SFX, notifications, GitHub sync, storage, redeem
│   ├── theme/                        # Tonal theme presets & font tokens
│   ├── utils/                        # Game engine, folder physics, time locale, tests
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── public/
│   ├── audio/                        # Web static audio assets & guide
│   └── redeem.json                   # Sample event redeem payload
├── scripts/                          # Icon & token helper CLI scripts
├── index.html                        # Web app HTML entry
├── vite.config.ts                    # Vite build config
├── capacitor.config.json             # Legacy Capacitor config
├── package.json                      # Web edition package manifest
│
├── docs/
│   └── logo.svg                      # Repository studio logo
├── about.json                        # Remote creator info & latest release metadata
├── league.json                       # Weekly league season & tier metadata
├── redeem.json                       # Public event redeem codes
├── CHANGELOG.md                      # Full version release history
├── BITTY_DIALOGUES.md                # Complete Bitty Indonesian voice script catalog
├── README.md                         # Project documentation (English)
├── README.id.md                      # Project documentation (Bahasa Indonesia)
└── LICENSE                           # CC BY-NC-SA 4.0 license
```

## Development & Build Commands

### Bitloop Native (`bitloop-native/`)

```bash
cd bitloop-native

# Install dependencies
npm install

# Start Expo dev server (local or tunnel for Expo Go)
npx expo start
npx expo start --tunnel

# TypeScript check & core unit tests
npx tsc --noEmit
npx tsx --test src/core.native.test.ts

# Verify production Android Hermes bundle
NODE_ENV=production npx expo export --platform android
```

### Cloud Release APK Build (GitHub Actions)

No local Android Studio setup is required:
- Push a version tag matching `v*` (for example `v1.6.1`) to trigger **Build Bitloop Native Android APK** (`.github/workflows/build-native-apk.yml`), which builds `Bitloop-Native-v1.6.1.apk` and automatically attaches it to the corresponding GitHub Release.
- Or trigger the workflow manually from the **Actions** tab via **Run workflow** to download the APK artifact.

### Bitloop Web (Repository Root)

```bash
npm install
npm run dev
npm run lint
npm run build
```

## License & Usage Rules

Bitloop is licensed under the [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](LICENSE) license. Copyright (c) 2026 [@gueawan](https://github.com/gueawan). This covers the source code, curriculum content, and visual/audio assets in this repository.

| Allowed | Prohibited |
| --- | --- |
| Use the app freely for personal learning, school, or campus study. | **Commercial use:** Selling the app, paid distribution, adding ads, paywalls, or subscriptions, bundling into paid courses or bootcamps, or using it for business or monetized services without written permission from the author. |
| Read, inspect, and learn from the entire source code. | **Closed-source distribution:** Modifying Bitloop and releasing an APK or web build while hiding or withholding the modified source code. |
| Fork, modify, add features, or adapt the codebase for non-commercial projects. | **Removing attribution or rebranding as your own:** Removing the original author's name or license file, or claiming Bitloop as your own original creation. |
| Redistribute or deploy modified versions publicly, as long as the full modified source code stays open under the same `CC BY-NC-SA 4.0` license and clearly credits the original creator (`@gueawan`) with a link to [the original repository](https://github.com/gueawan/Bitloop). | **Changing the license:** Relicensing forks or derivative works under a more permissive license (such as MIT) or a proprietary license. |
