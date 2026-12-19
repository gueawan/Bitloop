# AGENT.md

Engineering and design contract for AI coding agents working on Bitloop (`v1.4.0`). Follow every constraint below before editing code, adding features, or committing changes.

## 1. Architecture & Key File Map

| Concern | Primary Files |
|---|---|
| Root state, lazy routes, native Back handler | `src/App.tsx`, `src/main.tsx` |
| Domain models & progress schema | `src/models/types.ts` |
| Persistence, `.json` export/import, wipe | `src/services/storageService.ts` |
| Lesson evaluation, 30-min heart regen, backup validator | `src/utils/lessonEngine.ts` |
| Weekly leagues & 19 mission badges (`computeAchievements`, anti-farm bonus claim) | `src/utils/leagueEngine.ts` |
| Course metadata & dynamic lazy loaders (8 languages) | `src/data/courseIndex.ts`, `src/services/courseRepository.ts`, `src/data/courses/*.ts` |
| Material 3 Dark/Light presets & DOM variable writer | `src/theme/presets.ts`, `src/theme/themeTransition.ts` |
| UI fonts (`--app-font-sans`) & reactive code font size (`--code-font-size`) | `src/theme/fonts.ts`, `src/index.css`, `index.html` |
| Bilingual UI strings (`id` / `en`) & `APP_SEMVER` | `src/l10n/strings.ts` |
| Local time greetings, `YYYY-MM-DD` streak keys, `auto` locale resolver | `src/utils/timeLocale.ts` |
| Startup pipeline (storage sync, token apply, 2500ms update check) | `src/services/startupService.ts`, `src/components/SplashScreen.tsx`, `src/components/UpdateOfferModal.tsx` |
| 3D folder icon & single-element rAF top-slot spring popup | `src/components/FolderIcon3D.tsx`, `src/components/FolderPopup.tsx`, `src/utils/folderMotion.ts` |
| Home screen, centered Bitty, `main.loop` wireframe, 4 mobile easter-egg slots | `src/screens/WelcomeScreen.tsx`, `src/components/BackgroundSchematics.tsx`, `src/components/BitloopLogo.tsx` |
| 4-section Learning Path & 8-type Lesson Engine (FLIP blocks, sandbox) | `src/screens/LearningPathScreen.tsx`, `src/screens/LessonScreen.tsx`, `src/components/CodeBlockChip.tsx`, `src/components/LiveHtmlPreview.tsx` |
| 8-step Onboarding (including Target Harian) & Settings Sheet | `src/screens/OnboardingScreen.tsx`, `src/screens/SettingsSheet.tsx` |
| Hybrid Bitty voice (`.mp3`) + Web Audio SFX engine | `src/services/bittyVoice.ts`, `src/services/audioHapticService.ts`, `public/audio/bitty/README.md` |
| Personality-driven notifications (Capacitor / Web / in-app banner) | `src/services/notificationService.ts`, `src/components/BittyNotificationBanner.tsx` |
| Self-managed Redeem Code system (SHA-256 Creator + GitHub `redeem.json`) | `src/services/redeemService.ts`, `src/config/tokens.ts`, `src/components/ResourceShopModal.tsx`, `scripts/hash-token.mjs` |
| Native Android hooks & Capacitor config | `src/services/nativeAndroidService.ts`, `capacitor.config.json`, `android/app/src/main/AndroidManifest.xml` |
| Cloud Android APK builder | `.github/workflows/build-apk.yml` |

## 2. Non-Negotiable Performance & UI Constraints

- **Zero `backdrop-filter: blur()`:** Never add blur filters on scrims, navbars, cards, or modals. Use solid or tinted opaque tokens (`--app-scrim`, `--app-folder-scrim`, `--app-surface`).
- **Zero external animation libraries:** Do not install Framer Motion, GSAP, or Lottie. Keep animations GPU-composited (`transform` and `opacity` only) via CSS keyframes, native FLIP (`getBoundingClientRect`), or the single-element rAF spring loop in `src/utils/folderMotion.ts`.
- **Isolated ticking state:** Never place a 1-second or 60-second `setInterval` inside `App.tsx`, `WelcomeScreen.tsx`, or `ResourceShopModal.tsx` root state. Isolate countdowns and clocks in `React.memo` leaf components (`HeartCountdownBadge`, `ClueCountdownBadge`, `TimeGreetingText`). Keep `App.tsx` recovery event-driven via exact `setTimeout` + `visibilitychange`.
- **Clean teardown:** Every `useEffect`, `setInterval`, `setTimeout`, `requestAnimationFrame`, and DOM/Capacitor listener must clean up on unmount. Clear inline `transform` and `will-change` after transitions settle. Disconnect finished Web Audio nodes (`osc.onended`) and keep `sfxAudioCache` capped.
- **Lazy-loading discipline:** Keep all 8 course files (`src/data/courses/*.ts`) and heavy secondary screens (`LessonScreen`, `LearningPathScreen`, `OnboardingScreen`, `SettingsSheet`, `ReleaseNotesModal`, `CompetitionScreen`, `AccountScreen`) code-split via dynamic `import()` / `React.lazy`.
- **Semantic CSS tokens only:** Never hardcode dark-only Tailwind utilities (`text-white`, `bg-white/10`, `border-white/10`) on shared UI. Use `--app-bg`, `--app-surface`, `--app-surface-elevated`, `--app-border`, `--app-text`, `--app-text-muted`, `--app-accent`, `--app-on-accent`, `--app-accent-badge-bg`, and `--app-code-bg`. All 4 Light presets (`Paper Sage`, `Crisp Mono`, `Berry Cream`, `Oat Caramel`) must retain `#FFFFFF` `--app-on-accent` and WCAG AA contrast.
- **Typography separation:** UI font selection writes `--app-font-sans` only and must never override `.font-code` (`IBM Plex Mono`). All code blocks, code chips, sandbox editors, and cheat sheet snippets must consume `--code-font-size` (`small: 13px`, `medium: 15px`, `large: 18px`, `system: 0.9375rem`).
- **Focus rings (`focus-visible` only):** Never leave stray focus outlines after mouse clicks or touch taps (`:focus:not(:focus-visible) { outline: none; }` and pointer blur on `BottomNavBar` tabs) while keeping `:focus-visible` outlines intact for keyboard navigation.
- **Layering & layout discipline:**
  - Portal all modals, bottom sheets, and folder popups to `document.body` at `z-40` or `z-50` so they stay above the `z-30` Floating Pill Bottom Nav.
  - Respect `viewport-fit=cover` and `.pt-safe` / `.pb-safe` safe-area insets.
  - Maintain `document.documentElement.scrollWidth <= window.innerWidth` and comfortable `>= 44px` mobile tap targets across `360x740`, `390x844`, `768x1024`, and `1280x800`.
  - Respect both `prefers-reduced-motion: reduce` and `html[data-reduce-motion="true"]`.
- **Copy policy:** Zero emojis, zero em dashes (`U+2014`), and zero `"offline"` / `"online"` wording in user-facing UI strings.

## 3. Core Domain Rules

- **Hearts & Clues:**
  - `MAX_HEARTS = 5`. Hearts regenerate +1 every 30 minutes (`HEART_REGEN_INTERVAL_MS = 30 * 60 * 1000`) from persisted `lastHeartRegenAt`. All bonuses, shop exchanges, and redeem bundles must clamp hearts to `<= 5`.
  - Clues have no maximum cap above 3 (free recharge only triggers when `clues <= 0` after 5 hours).
- **Time & Localization:**
  - Daily streaks, daily goal streaks, and backup file date stamps must use local calendar date keys (`getLocalDateKey()` -> `YYYY-MM-DD`), never UTC `toISOString().slice(0, 10)`.
  - Redeem code `expiresAt` validation must stay strictly epoch-based (`Date.now() > Date.parse(expiresAt)`).
  - Keep `settings.languagePreference` (`'auto' | 'id' | 'en'`) separate from resolved `settings.locale` (`'id' | 'en'`), and listen to `languagechange` when `'auto'` is active.
- **Redeem Security:**
  - Never commit plaintext Creator tokens anywhere in `src/` or `public/`. Only store lowercase SHA-256 hex digests in `src/config/tokens.ts` (`CREATOR_TOKEN_HASHES`).
  - Creator tokens never expire and are reusable without writing to `claimedRedeemCodes`. Player codes from `redeem.json` enforce `expiresAt` and single-use tracking in `claimedRedeemCodes`.
- **3D Folder Origin Refs:**
  - Keep the `coursesFolderIconRef` and `syntaxFolderIconRef` attached strictly to the untransformed `48x48` `FolderIcon3D` icon wrapper spans in `WelcomeScreen.tsx` so `evaluateFolderFlightFrame` launches cleanly out of the top folder slot and drops back from directly above the pocket.
- **Capacitor Safety:**
  - Guard every `@capacitor/*` plugin call (`App`, `StatusBar`, `LocalNotifications`) behind `Capacitor.isNativePlatform()` so standard web browsers and Node unit tests run with zero errors.
  - Keep `capacitor.config.json` (not `.ts`) because `@capacitor/cli` v7 does not parse `.ts` configs under `typescript@7`. Keep `base: './'` in `vite.config.ts`.
- **Backward Compatibility:**
  - Never break existing `localStorage` keys or unit/lesson IDs (`python`, `javascript`, `typescript`, `cpp`, `web`, `java`, `sql`, `go`) when expanding content. Preserve legacy progress fields in `validateProgressBackup()`.

## 4. Mandatory Verification Checklist

Run these checks before declaring any change done:

```bash
# 1. TypeScript typecheck
npm run lint

# 2. Production build (verify lazy language & screen chunks)
npm run build

# 3. Unit tests
npx tsx --test \
  src/services/startupService.test.ts \
  src/utils/folderMotion.test.ts \
  src/utils/timeLocale.test.ts \
  src/services/notificationService.test.ts \
  src/utils/lessonEngine.test.ts \
  src/services/redeemService.test.ts \
  src/services/bittyVoice.test.ts \
  src/services/githubSync.test.ts

# 4. Sync Android project whenever web assets, plugins, or config change
npx cap sync android
```

- Verify in live browser preview across `360x740`, `390x844`, `768x1024`, and `1280x800` in both Dark Mode and Light Mode with zero console errors, zero React warnings, and zero horizontal overflow.
- **Never commit:** `.aistudio/`, `metadata.json`, `.env`, `.env.local`, `node_modules/`, `dist/`, `artifacts/`, or plaintext secret tokens.
