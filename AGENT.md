# AGENT.md

Engineering and design contract for AI coding agents working on Bitloop (**Native Android `v1.6.1`** & **Web `v1.4.0`**). Follow every constraint below before editing code, adding features, or committing changes.

## 1. Dual-Edition Repository Scope

This repository contains two editions:

- **Primary Active Target: Native Android (`bitloop-native/`, `v1.6.1`, `versionCode: 161`)**
  - 100% native React Native 0.88 + Expo SDK 58 app (`dev.gueawan.bitloop`, zero WebView, `arm64-v8a`, **Android 7.0+ / API 24**).
  - Read `bitloop-native/AGENTS.md` alongside this file when working inside `bitloop-native/`.
- **Web Edition (`src/`, `public/`, `v1.4.0`)**
  - React 19 + TypeScript + Vite + Tailwind CSS web reference app.
  - **Strict Isolation Rule:** Keep `src/`, `public/`, and root `android/` untouched unless the user explicitly asks to modify the Web edition.

## 2. Native Android (`bitloop-native/`) Key File Map

| Concern | Primary Files |
|---|---|
| Root shell, startup splash, boot-up, spring tabs, modals | `bitloop-native/App.tsx`, `bitloop-native/index.ts` |
| Expo Android config, plugins (`minSdk 24`, edge-to-edge, signing) | `bitloop-native/app.config.ts`, `bitloop-native/babel.config.js`, `bitloop-native/plugins/*.js` |
| Startup splash, boot-up welcome & direct APK update popup | `bitloop-native/src/components/StartupSplashOverlay.tsx`, `BootUpWelcomeOverlay.tsx`, `UpdateOfferPopup.tsx` |
| Bitty mascot with organic voice-synced talking mouth | `bitloop-native/src/components/BittyMascot.tsx`, `bitloop-native/src/utils/bittyDialogue.ts` |
| Single-channel Bitty `.mp3` voice (77 clips) + reactive speaking state | `bitloop-native/src/services/audioService.ts`, `bitloop-native/src/services/audioAssetMap.ts` |
| 17 preloaded tactile `.wav` SFX engine (`0ms` latency) | `bitloop-native/src/services/sfxService.ts`, `bitloop-native/assets/audio/sfx/*.wav` |
| Zero-blur radial ripple theme provider (5 Dark + 4 Light presets) | `bitloop-native/src/context/ThemeContext.tsx`, `bitloop-native/src/components/ThemeRevealOverlay.tsx`, `bitloop-native/src/theme/presets.ts` |
| UI fonts (`AppText`) & reactive Code Font Size (`13`/`15`/`18`/`system`) | `bitloop-native/src/components/AppText.tsx`, `bitloop-native/src/theme/fonts.ts`, `bitloop-native/src/theme/typography.ts` |
| 3D folder pocket-lip clipped popups (`Daftar Kursus` & `Ringkasan Sintaks`) | `bitloop-native/src/components/FolderIcon3D.tsx`, `FolderPopup.tsx`, `bitloop-native/src/utils/folderMotion.ts` |
| Flush bottom sheets, toggles & UI-thread SFX volume slider | `bitloop-native/src/components/SlideUpSheet.tsx`, `ToggleSwitch.tsx`, `SettingsBottomSheet.tsx` |
| Cached static-cutout 6-step Guided Tour & Floating Pill Bottom Nav | `bitloop-native/src/components/SpotlightTour.tsx`, `BottomTabBar.tsx`, `bitloop-native/src/context/OverlayPortalContext.tsx` |
| Core screens (Onboarding, Home, Learn, Lesson, League, Profile) | `bitloop-native/src/screens/*.tsx` |
| Curriculum data (8 languages, 128 units, 640 levels) | `bitloop-native/src/data/courseIndex.ts`, `bitloop-native/src/data/courses/*.ts`, `bitloop-native/src/services/courseRepository.ts` |
| Remote sync, GitHub Releases direct `.apk` parser, CHANGELOG cache | `bitloop-native/src/services/remoteSyncService.ts`, `bitloop-native/src/config/githubConfig.ts`, `bitloop-native/src/components/ReleaseNotesSheet.tsx` |
| Persistence, debounced writes, `.json` backup, changelog seen tracking | `bitloop-native/src/services/storageService.ts`, `bitloop-native/src/services/kvStore.ts` |
| Accountless weekly Top 15 League (Firebase RTDB REST API) | `bitloop-native/src/services/leagueService.ts`, `bitloop-native/src/utils/leagueEngine.ts` |
| Offline 2-tier HMAC-SHA256 redeem tokens & GitHub `redeem.json` | `bitloop-native/src/utils/redeemToken.ts`, `bitloop-native/src/services/redeemService.ts` |
| Bilingual UI strings (`id` / `en`) & `APP_SEMVER` | `bitloop-native/src/l10n/strings.ts` |
| Cloud Release APK build & GitHub Releases auto-publish (`v*` tags) | `.github/workflows/build-native-apk.yml` |

## 3. Non-Negotiable Engineering, Performance & UI Rules

- **Strict 60fps UI-Thread Motion (`react-native-reanimated`):**
  - Drive all transitions (`AnimatedTabPane`, `FolderPopup`, `SlideUpSheet`, `ThemeRevealOverlay`, `SpotlightTour`, `BittyMascot`, `LessonScreen` blocks, `VolumeSliderSection`) strictly on the UI thread via `opacity` and `transform`.
  - **Zero abrupt pop-ins or pop-outs:** Every modal, sheet, tooltip, toast, popover, and overlay must animate smoothly in and out and stay mounted until exit completes.
  - **Zero heavy rasterization:** Never use `captureRef` + `MaskedView` blur snapshots for theme switches, never use SVG `<Mask>` or per-frame `useAnimatedProps` SVG path morphing in `SpotlightTour`, and never attach heavy Android `elevation` shadows to light-mode floating pills.
  - **Zero tab-switch JS stalls:** Keep all 4 main tabs pre-mounted with referentially stable elements; pause continuous `withRepeat` animations on hidden tabs and defer resuming Home idle animations until after tab settle (`~200ms`).
- **Android 7.0+ (`minSdkVersion = 24`) & Production Build Hygiene:**
  - Keep `plugins/withMinSdk24.js` and `plugins/withTransparentNavBar.js` registered in `bitloop-native/app.config.ts` (never hand-edit generated `bitloop-native/android/`).
  - Keep `babel-preset-expo` explicitly declared in `bitloop-native/package.json` `devDependencies` (synced with `package-lock.json`) so CI `npm ci` + Gradle release bundling always resolves `babel.config.js`.
  - Strip `console.log`/`debug`/`info` in production builds via `bitloop-native/babel.config.js`.
  - Never perform synchronous storage or heavy JSON operations on button taps (use `saveUserProgressDebounced`).
  - Always use `<AppText>` in `bitloop-native/` (zero raw React Native `<Text>`) so UI font selection applies everywhere, and wire `resolveCodeFontNumericSize` into every code block.
- **Reanimated Worklet & Android Fabric Safety:**
  - Never call `someRef.current` directly inside `runOnJS(...)` in a worklet; wrap in a `useCallback` JS helper first.
  - Never toggle `fill="none"` <-> `fill="#hex"` on `react-native-svg` `<Path>` (toggle numeric `fillOpacity` instead).
- **Audio & Voice Guardrails:**
  - Single-channel interruptible playback for Bitty's 77 `.mp3` clips (never overlap); strictly suppress voice playback and hide voice buttons when resolved locale is not `'id'`.
  - Preload all 17 `.wav` SFX players on startup via `preloadNativeSfx()`; honor `soundEnabled` and `sfxVolume` everywhere.
  - Keep `isBittySpeaking` listeners and timers cleaned up on stop/finish/unmount.
- **Direct APK Update Flow & Post-Boot Changelog Sequence:**
  - `parseUpdateOfferFromGitHubRelease` must prefer the first attached `.apk` asset's `browser_download_url` for **Update Sekarang**, falling back to `html_url` only if no `.apk` asset is attached.
  - Post-onboarding sequence: `Onboarding -> BootUpWelcomeOverlay -> Home settles (~260ms) -> ReleaseNotesSheet` (shown once per version via `lastSeenChangelogVersion`, waiting until closed before starting any queued Guided Tour).

## 4. Core Domain Rules

- **Hearts & Clues:** `MAX_HEARTS = 5`, regenerating +1 every 30 minutes (`30 * 60 * 1000` ms) from persisted `lastHeartRegenAt`. Clues have no upper cap.
- **Local Calendar & Timezone Safety:** Daily streaks and activity keys must use local `YYYY-MM-DD` (`getLocalDateKey()`), never UTC ISO date slices. Redeem code expiry uses UTC epoch comparison (`Date.now() > Date.parse(expiresAt)`).
- **Theme Contrast:** All 4 Light presets (`Paper Sage`, `Crisp Mono`, `Berry Cream`, `Oat Caramel`) must retain pure `#FFFFFF` `onAccent` contrast.
- **Security:** Never commit plaintext secrets or `.env.local`. Inject `EXPO_PUBLIC_REDEEM_TOKEN_SECRET` via GitHub Actions Secrets only.

## 5. Strict Branding, Copy & Privacy Policy

- **Zero Third-Party Brand Mentions:** Strictly **0 occurrences** of third-party language-learning app brands or third-party utility-token brand abbreviations anywhere in `bitloop-native/`, `README.md`, `CHANGELOG.md`, `about.json`, or `AGENT.md`/`AGENTS.md`.
- **Zero Legal Names:** Strictly **0 occurrences** of any personal legal name anywhere in the repository docs or native app. Use **`gueawan`** / **`@gueawan`** / **`Awan`** only.
- **UI & Docs Copy Rules:** Zero emojis, zero em dashes (`U+2014`), and zero `"offline"` / `"online"` wording in user-facing UI strings.

## 6. Mandatory Release Verification Checklist

Run these checks before committing or tagging any release:

```bash
cd bitloop-native

# 1. TypeScript typecheck (must exit 0)
npx tsc --noEmit

# 2. Core native unit tests (all tests must pass)
npx tsx --test src/core.native.test.ts

# 3. Optional full production Android Hermes bundle check (when Babel/deps change)
NODE_ENV=production npx expo export --platform android
```

- Verify **0 matches** for third-party brand names and legal names across `bitloop-native/`, `README.md`, `CHANGELOG.md`, and `about.json`.
- Verify `../src/` is untouched (unless Web changes were explicitly requested) and `.env.local` is never staged.
- On version bumps, synchronize `bitloop-native/package.json`, `bitloop-native/package-lock.json`, `bitloop-native/app.config.ts` (`version`, `versionCode`, `extra.appSemver`), `bitloop-native/src/l10n/strings.ts`, `bitloop-native/src/components/ReleaseNotesSheet.tsx`, `about.json`, `CHANGELOG.md`, `README.md`, and `.github/workflows/build-native-apk.yml`.
- Pushing a `v*` tag automatically triggers `.github/workflows/build-native-apk.yml`, builds `Bitloop-Native-v*.apk`, and publishes it directly to GitHub Releases.
