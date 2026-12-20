# AGENTS.md (Bitloop Native Android)

Engineering rules for AI coding agents working inside `bitloop-native/` (**Bitloop Native `v1.6.1`**, React Native 0.88 + Expo SDK 58, Android 7.0+ / API 24). See also the repository root `../AGENT.md`.

## 1. Architecture Summary

- **No Expo Router, No WebView:** This app uses a custom zero-stall pre-mounted 4-tab shell (`TabNavigatorShell` + `AnimatedTabPane` in `App.tsx`) with `OverlayPortalProvider` for root-layered popups, sheets, and tours.
- **Keep `../src/` Untouched:** Do not edit the legacy Web edition in `../src/`, `../public/`, or `../android/` unless explicitly requested.
- **Continuous Native Generation (CNG):** Never hand-edit `bitloop-native/android/`. Configure all native Android behavior via `app.config.ts` and config plugins in `plugins/` (`withMinSdk24.js`, `withTransparentNavBar.js`, `withReleaseDebugSigning.js`, `withMavenMirror.js`).

## 2. Core Native Modules & Responsibilities

- **Lifecycle & Flows (`App.tsx`):** `StartupSplashOverlay` (storage + course + SFX preload + fast GitHub update check) -> `UpdateOfferPopup` (direct `.apk` download link) -> `OnboardingScreen` -> `BootUpWelcomeOverlay` -> Home -> auto-open `ReleaseNotesSheet` (once per version via `lastSeenChangelogVersion`, never colliding with `SpotlightTour`).
- **Audio & Mascot:**
  - `src/services/audioService.ts`: Single-channel interruptible Bitty `.mp3` player (77 Indonesian clips, Indonesian-only guard) + reactive `isBittySpeakingNow()` / `subscribeBittySpeaking()`.
  - `src/services/sfxService.ts`: 17 preloaded tactile `.wav` SFX (`assets/audio/sfx/*.wav`, `0ms` latency, synced via `syncGlobalSfxSettings`).
  - `src/components/BittyMascot.tsx`: Smooth GPU-animated organic talking mouth synced to `subscribeBittySpeaking()`, plus blink, float, and mood animations.
- **UI-Thread Animations (`react-native-reanimated`):**
  - `App.tsx`: Directional spring-bounce tab switching (`translateX: ±22 -> 0`, `scale: 0.985 -> 1`, `opacity: 0.45 -> 1`).
  - `src/context/ThemeContext.tsx` & `src/components/ThemeRevealOverlay.tsx`: Instant `startTransition` theme switch + zero-blur GPU radial ripple (`280ms`) and subtle surface settle (`160ms`).
  - `src/components/FolderPopup.tsx` & `src/utils/folderMotion.ts`: Single-element damped spring popup with exact pocket-lip clipping (`u < 0.26`) and solid blank paper crossfade.
  - `src/components/SpotlightTour.tsx`: Pre-measured cached rects + static `<Path fillRule="evenodd">` rounded cutout + GPU opacity dip/reveal (zero per-frame SVG morphing).
  - `src/components/SlideUpSheet.tsx`: Unified flush-to-bottom slide sheet strictly above Bottom Nav.
  - `src/components/SettingsBottomSheet.tsx`: UI-thread Reanimated `VolumeSliderSection` + custom `ToggleSwitch` + 9 themes + 4 UI fonts + reactive `codeFontSize`.
- **Remote Sync & Releases:**
  - `src/services/remoteSyncService.ts`: Parallel CORS-safe GitHub sync (`about.json`, `CHANGELOG.md`, `league.json`, `redeem.json`, and GitHub Releases latest API extracting the first `.apk` `browser_download_url`).
  - `src/services/leagueService.ts`: Accountless weekly Top 15 leaderboard via Firebase RTDB REST API (zero fake bots, offline cache, retry queue).
  - `src/utils/redeemToken.ts` & `src/services/redeemService.ts`: Offline 2-tier HMAC-SHA256 cryptographic tokens (`BLP-XXXX-XXXX-XXXX-XXXX`, replay-protected) + GitHub `redeem.json`.

## 3. Strict Guardrails

- **60fps & Zero Abrupt UI:** Animate strictly via GPU `opacity` and `transform`; never let any modal, toast, popover, or card snap in/out abruptly. Pause idle `withRepeat` loops on hidden tabs.
- **Typography & Code Sizing:** Always use `<AppText>` (zero raw `<Text>`). Wire `resolveCodeFontNumericSize` into every code block and snippet.
- **Worklets & Fabric Safety:** Wrap `runOnJS` targets in `useCallback` (never pass `ref.current` inside a worklet). Keep `fillOpacity` numeric on SVG `<Path>` instead of toggling `fill="none"`.
- **Dependencies & Babel:** Keep `babel-preset-expo` explicitly in `devDependencies` (matching Expo SDK 58) and keep `babel.config.js` stripping `console.log`/`debug`/`info` in production.
- **Branding & Privacy:** Strictly **0 mentions** of third-party language-learning or utility-token brands, and **0 legal names** anywhere (use `gueawan` / `@gueawan` / `Awan` only). Zero emojis, zero em dashes, zero `"offline"` / `"online"` wording in user-facing UI strings.

## 4. Verification & Release Commands

```bash
# Typecheck (must exit 0)
npx tsc --noEmit

# Native core unit tests (all tests must pass)
npx tsx --test src/core.native.test.ts

# Local dev server
npx expo start

# Verify production Android Hermes export when Babel/dependencies change
NODE_ENV=production npx expo export --platform android
```

Cloud APK builds run via `../.github/workflows/build-native-apk.yml` (Node 20, Java 17, `arm64-v8a`, `minSdkVersion = 24`) and auto-publish `Bitloop-Native-v*.apk` to GitHub Releases on `v*` tag pushes.
