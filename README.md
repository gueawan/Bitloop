<div align="center">
  <img src="docs/logo.svg" alt="Logo Bitloop" width="112" height="112" />
  <h1>Bitloop</h1>
  <p>Studio latihan koding interaktif untuk Android Native dan Web.</p>
  <p>
    <img src="https://img.shields.io/badge/android%20native-v1.6.1-FF8FA3?style=flat&labelColor=181214" alt="Bitloop Native v1.6.1" />
    <img src="https://img.shields.io/badge/android-7.0%2B%20(API%2024)-109E62?style=flat&labelColor=181214" alt="Android 7.0+ (API 24)" />
    <img src="https://img.shields.io/badge/platform-Android%20Native%20%26%20Web-3B82F6?style=flat&labelColor=181214" alt="Platform Android Native dan Web" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/lisensi-CC%20BY--NC--SA%204.0-6E56CF?style=flat&labelColor=181214" alt="Lisensi CC BY-NC-SA 4.0" /></a>
    <a href="https://github.com/gueawan/Bitloop/actions/workflows/build-native-apk.yml"><img src="https://github.com/gueawan/Bitloop/actions/workflows/build-native-apk.yml/badge.svg" alt="Build Native APK" /></a>
  </p>
  <p>
    <a href="https://github.com/gueawan/Bitloop/releases/latest"><strong>Unduh Bitloop-Native-v1.6.1.apk</strong></a> • <a href="CHANGELOG.md">Changelog</a> • <a href="README.md">English</a>
  </p>
</div>

Bitloop organizes bite-sized coding exercises into structured learning paths, complete with interactive code challenges, syntax summaries, and a companion mascot named Bitty. Everything runs *offline-first* right on your device—no ads, no accounts, and no API keys. Sure, other coding apps already exist, but I built this so anyone can learn to code without hitting a paywall or subscription barrier.

Bitloop is developed in two editions within this repository:

- **Bitloop Native (`bitloop-native/`, v1.6.1):** 100% Native Android app built with **React Native + Expo** (zero WebView, compact `arm64-v8a` APK, 60fps UI-thread animations via `react-native-reanimated`, supporting **Android 7.0+ / API 24**).
- **Bitloop Web (`src/`, v1.4.0):** Lightweight browser edition built with React, TypeScript, Vite, and Tailwind CSS.

## Download & Install (Android)

1. Open [GitHub Releases](https://github.com/gueawan/Bitloop/releases/latest) and download **`Bitloop-Native-v1.6.1.apk`**.
2. Open the downloaded `.apk` file on your Android 7.0+ phone and allow installation from your browser or file manager if prompted.
3. Future updates are checked automatically on launch via GitHub Releases and link straight to the latest `.apk` download via the **Update Now** button.

## Key Features

### Curriculum & Interactive Exercises
- **8 Programming Languages:** Python, JavaScript, TypeScript, C++, HTML & CSS, Java, SQL, and Go.
- **128 Units / 640 Levels:** 16 progressive units per language split into 4 Sections (`Section 1` through `Section 4`, 4 units per section, 5 lessons per unit) culminating in a Final Exam at Unit 16, backed by 128 Syntax Summary notes.
- **8 Gamified Exercise Types:** Arrange code blocks with *spring pop* animation (`arrange_blocks`), fill in the blank (`fill_blank`), find & fix bugs (`bug_hunter`), match pairs (`match_pairs`), type code with quick-symbol keys (`type_code`), predict output (`predict_output`), multi-select (`multi_select`), and true/false (`true_false`), complete with mistake diagnostics.

### Bitty Mascot, Voice & Instant Sound Effects (SFX)
- **Organic Talking Mouth Animation:** Bitty's mouth moves smoothly in real time with voice rhythm on the GPU, paired with subtle speech bounce, head tilt, periodic blinking, and 3 personalities (`Normal`, `Sarcastic`, `Playful`).
- **Local Voice Clips (`.mp3`):** 77 built-in Indonesian Bitty voice clips on a single non-overlapping audio channel (auto-muted when non-Indonesian is selected, plus a one-tap mute toggle).
- **17 *Preloaded* Interaction SFX:** Lightweight `.wav` assets preloaded at startup (`0ms` latency) for button taps, tab switches, folder open/close, bottom sheets, ON/OFF toggles, theme switches, Bitty boops, quiz block pick/remove, combos, wrong answers, rewards, and level completion—controlled by a 60fps UI-thread SFX Volume slider.

### 60fps Native Android UI & Personalization
- **9 Material 3 Themes:** 5 Dark themes (`Sakura Latte`, `Ocean Slate`, `Midnight Forest`, `Soft Violet`, `Warm Amber`) and 4 high-contrast Light themes (`Paper Sage`, `Crisp Mono`, `Berry Cream`, `Oat Caramel`) with instant radial wave transitions (no heavy blur) and transparent *edge-to-edge* system bars.
- **Pure UI-Thread Animations:** Directional tab transitions with smooth spring bounce, 3D folder popups with pocket-lip clipping (`Course List` & `Syntax Summary`), smooth level detail cards, post-onboarding terminal welcome animation, and a lightweight 6-step Guided Tour.
- **Typography & Localization:** Automatic device language detection (`Auto`, `Bahasa Indonesia`, `English`), 4 UI font choices (`Plus Jakarta Sans`, `Inter`, `Nunito`, `System Default`), and Code Font Size settings (`Small 13`, `Medium 15`, `Large 18`, `System`) applied across all quiz blocks and syntax summaries.
- **Customization & Progress:** 19 achievement badges, SVG Avatar Studio, 5-heart system with regeneration (30 minutes per heart), unlimited Clues, daily study goals (5/10/15 minutes), local reminder notifications, offline cryptographic redeem tokens + GitHub `redeem.json`, and `.json` progress backup export/import.
- **Account-Free Weekly League:** Real-time Top 15 weekly leaderboard via Firebase Realtime Database REST API using an anonymous device ID, local offline cache, and pending XP retry queue.

## Tech Stack

### Android Native Edition (`bitloop-native/`)
- **Runtime & UI:** React Native 0.88, Expo SDK 58, TypeScript, `react-native-reanimated`, `react-native-gesture-handler`, `react-native-svg`, `react-native-safe-area-context`
- **Native Capabilities:** `expo-audio`, `expo-haptics`, `expo-notifications`, `expo-font`, `expo-localization`, `expo-crypto`, `@react-native-async-storage/async-storage`
- **CI/CD:** GitHub Actions (`.github/workflows/build-native-apk.yml`) automatically builds `Bitloop-Native-v*.apk` (`arm64-v8a`, `minSdkVersion 24`) and publishes it directly to GitHub Releases on every `v*` tag.

### Web Edition (`src/`)
- **UI & Build:** React 19, TypeScript, Vite, Tailwind CSS 4, `lucide-react`

## Project Structure

```text
.
├── .github/workflows/
│   ├── build-native-apk.yml          # Build Release APK & auto-publish to GitHub Releases (v*)
│   └── build-apk.yml                 # Legacy Capacitor WebView APK workflow
│
├── bitloop-native/                   # Android Native Edition (React Native + Expo, v1.6.1)
│   ├── assets/
│   │   ├── audio/
│   │   │   ├── bitty/                # 77 Indonesian Bitty .mp3 voice clips
│   │   │   └── sfx/                  # 17 preloaded interaction .wav SFX assets
│   │   ├── icon.png                  # App icon & adaptive icon
│   │   └── splash-icon.png           # Native splash screen asset
│   ├── plugins/
│   │   ├── withMinSdk24.js           # Locks minimum Android 7.0+ (API 24)
│   │   ├── withTransparentNavBar.js  # Edge-to-edge transparent system bars
│   │   ├── withReleaseDebugSigning.js# Release APK signing configuration
│   │   └── withMavenMirror.js        # Google Maven mirror for CI build stability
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
│   │   └── core.native.test.ts       # Core unit tests (curriculum, audio, SFX, sync, tokens)
│   ├── App.tsx                       # Main shell, startup splash, boot-up, spring tabs & modals
│   ├── app.config.ts                 # Expo Android config (dev.gueawan.bitloop, v1.6.1)
│   ├── babel.config.js               # babel-preset-expo + production console stripping
│   ├── index.ts                      # Expo entry point
│   └── package.json
│
├── src/                              # Web Edition (React + TypeScript + Vite + Tailwind CSS)
│   ├── components/                   # Web UI components, 3D folders, modals, Bitty companion
│   ├── config/                       # Raw GitHub URLs & creator token hashes
│   ├── data/                         # Lazy-loaded 8-language curriculum (16 units per language)
│   ├── l10n/                         # Bilingual web UI strings (id / en)
│   ├── models/                       # Shared domain models
│   ├── screens/                      # Welcome, LearningPath, Lesson, Onboarding, League, Account, Settings
│   ├── services/                     # Audio/SFX, notifications, GitHub sync, storage, redeem
│   ├── theme/                        # Tonal theme presets & font tokens
│   ├── utils/                        # Quiz engine, folder physics, time localization, unit tests
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── public/
│   ├── audio/                        # Static web audio assets & guide
│   └── redeem.json                   # Sample event redeem payload
├── scripts/                          # CLI helper scripts for icons & tokens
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
├── CHANGELOG.md                      # Full release history
├── BITTY_DIALOGUES.md                # Full Indonesian Bitty voice script catalog
├── README.md                         # Project documentation (English)
├── README.id.md                      # Project documentation (Bahasa Indonesia)
└── LICENSE                           # CC BY-NC-SA 4.0 License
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

# Type-check & run core unit tests
npx tsc --noEmit
npx tsx --test src/core.native.test.ts

# Verify Android Hermes production bundle
NODE_ENV=production npx expo export --platform android
```

### Cloud Release APK Build (GitHub Actions)

No local Android Studio installation required:
- Push a version tag matching `v*` (e.g., `v1.6.1`) to trigger **Build Bitloop Native Android APK** (`.github/workflows/build-native-apk.yml`), which builds `Bitloop-Native-v1.6.1.apk` and attaches it automatically to the corresponding GitHub Release.
- Or trigger the workflow manually from the **Actions** tab via **Run workflow** to download the APK artifact.

### Bitloop Web (Repository Root)

```bash
npm install
npm run dev
npm run lint
npm run build
```

## License & Usage Terms

Bitloop is licensed under the [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](LICENSE). Copyright (c) 2026 [@gueawan](https://github.com/gueawan). This license covers all source code, curriculum materials, and visual/audio assets in this repository.

| Allowed | Not Allowed |
| --- | --- |
| Use the app for free for self-study, school, or university coursework. | **Commercial use:** Selling the app, paid distribution, injecting ads, paywalls, or subscriptions, bundling it into paid courses/bootcamps, or using it for business/monetized services without written permission from the author. |
| Read, inspect, and learn from the entire source code. | **Closed-source distribution:** Modifying Bitloop and releasing an APK or web build while hiding the modified source code. |
| Fork, modify, add features, or adapt the code for non-commercial projects. | **Removing attribution or claiming ownership:** Removing the original author's name or license file, or claiming Bitloop as your own original work. |
| Redistribute or deploy modified versions publicly, as long as all modified source code remains open under the same `CC BY-NC-SA 4.0` license and credits the original author (`@gueawan`) with a link to the [original repository](https://github.com/gueawan/Bitloop). | **Changing the license:** Switching the license of a fork or derivative work to a more permissive license (such as MIT) or a proprietary license. |
