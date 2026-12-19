# Changelog

All notable changes to Bitloop are documented in this file.
Format follows semantic versioning with structured `[NEW]`, `[IMPROVED]`, and `[FIX]` entries.

## [v1.4.0] - 2026-12-19
### Go (Golang), 16 Units per Language, 4-Section Path, Bitty Audio & Android APK
- [NEW] Added `Go (Golang)` as the 8th programming language with 16 progressive units (80 levels), 16 syntax cheat sheets, and a monochrome SVG icon.
- [NEW] Expanded all 7 existing languages (`Python`, `JavaScript`, `TypeScript`, `C++`, `HTML & CSS`, `Java`, `SQL`) from 12 to 16 units (80 levels each, 640 total levels) while preserving existing saved progress IDs.
- [NEW] Added a 4-Section (`Section 1` to `Section 4`) learning path architecture in `LearningPathScreen` with a compact Section Switcher and portaled Section Picker (`z-40`) that mounts only 4 units at a time.
- [NEW] Added hybrid Bitty audio (`bittyVoice.ts`) combining lazy-loaded `.mp3` clips with 0 KB Web Audio API interaction sounds and a 1-tap mute toggle in Onboarding, WelcomeScreen, and Settings.
- [NEW] Added device-local timezone greetings, local `YYYY-MM-DD` streak tracking, `Auto` / `ID` / `EN` language selection, UI font picker (3 fonts + `Follow Device`), reactive `--code-font-size` (including `System`), and 19 mission badges.
- [NEW] Added personality-driven reminders wired to `@capacitor/local-notifications`, 30-minute real-time heart regeneration (`MAX_HEARTS = 5`), unlimited Clues, and 2-tier Redeem Codes (SHA-256 Creator tokens + GitHub `redeem.json`).
- [NEW] Packaged Bitloop for Android with Capacitor 7 (`dev.gueawan.bitloop`), native Back button and Status Bar sync, custom `{>_}` adaptive launcher icons, and an automated GitHub Actions APK workflow.
- [IMPROVED] Upgraded 3D folder popups to a single-element rAF spring with theme-cohesive tinted morphing and refreshed all 4 Light Mode presets (`Paper Sage`, `Crisp Mono`, `Berry Cream`, `Oat Caramel`) with `#FFFFFF` on dark accents.
- [IMPROVED] Added native `getBoundingClientRect` FLIP block flight animations in `LessonScreen`, transparent `main.loop` terminal emblem with blinking cursor, and isolated 1-second timer components.
- [FIX] Switched live GitHub fetches (`about.json`, `redeem.json`, `CHANGELOG.md`, `league.json`) to CORS-safe simple GET requests with `?t=` cache busting on manual retry and detailed HTTP/timeout error diagnostics.

## [v1.3.3] - 2026-12-17
### Zero-Overlap 3D Folders, Official GitHub Leagues & 100dvh Lessons
- [FIX] Enforced mutually exclusive flight phases in `FolderPopup` with open/close folder icon bounce so flying layers and modal content never overlap.
- [IMPROVED] Removed simulated league competitors so Competition displays GitHub-synced standings alongside local Weekly XP and a manual refresh button.
- [IMPROVED] Improved Light Mode floating bottom navigation contrast with elevated pill surfaces, clear borders, and high-contrast active tab pills.
- [NEW] Added low-opacity bilingual developer easter-egg notes and line-art sketches to the studio blueprint background.
- [FIX] Locked `LessonScreen` to a `100dvh` flex layout with an in-flow feedback dock, clean scrollable question stage, and zero overflow across question types.

## [v1.3.2] - 2026-12-15
### Modal Portal Fix, Richer Avatar Studio & League Profiles
- [FIX] Portaled all bottom sheets and modals into `document.body` so sheets always layer above the floating bottom navigation pill.
- [FIX] Rebuilt 3D folder animations with stable locked modal dimensions to prevent height jumps and flashes.
- [NEW] Expanded the SVG Avatar Studio with 6 expressions, 8 hairstyles per gender, 7 hair colors, 8 accessories, 4 outfits, 8 backdrops, and a Randomize button.
- [IMPROVED] Upgraded Competition League rows with rank shields, `avatarUrl` support, formatted XP, and tappable competitor profile sheets.
- [IMPROVED] Removed duplicate Export and Delete App Data buttons from Edit Profile so data management stays centralized in Settings.

## [v1.3.1] - 2026-12-13
### 3D Folder Alignment & GitHub About / League Sync
- [FIX] Fixed 3D folder animation alignment so the card emerges from and lands centered on the exact 48x48 folder icon wrapper.
- [NEW] Synced About modal creator bio and social links from GitHub `about.json` with automatic platform icon matching and local cache fallback.
- [NEW] Added weekly Competition sync from GitHub with 7-day auto-refresh, season countdown, manual refresh, and weekly rollover result banners.

## [v1.3.0] - 2026-12-11
### Multi-Part Progress Rings & Expanded Bitty Dialogue
- [NEW] Added multi-part lesson progress rings (`1/3` to `3/3` for lessons, 2 parts for unit tests) around active learning path nodes.
- [NEW] Expanded every unit across all 7 languages to 5 progressive lesson nodes plus a Unit Bonus Chest.
- [NEW] Expanded Bitty dialogue to 12+ non-repeating lines per category across `Normal`, `Sinis`, and `Menggoda` personalities.
- [IMPROVED] Added tuned haptic feedback helpers and folder flap hinge motion.
- [FIX] Fixed sticky header seam clipping in `LearningPathScreen` across 360px to 1280px viewports.

## [v1.2.0] - 2026-12-08
### Floating Pill Navigation & 3D Folder Popups
- [NEW] Redesigned bottom navigation into a compact icon-only floating pill bar featuring the user's active SVG avatar on the Account tab.
- [NEW] Introduced interactive 3D SVG folder triggers for Courses and Syntax Cheat Sheets.
- [IMPROVED] Standardized responsive safe-area spacing across mobile, tablet, and desktop screens.

## [v1.1.0] - 2026-12-05
### 8 Interactive Question Types & Personalities
- [NEW] Added `type_code`, `predict_output`, `multi_select`, `true_false`, and live HTML/CSS preview inside `LessonScreen`.
- [NEW] Added selectable Bitty personalities (`Normal`, `Sinis`, `Menggoda`) and avatar gender options.
- [IMPROVED] Added JSON backup export/import schema validation with backward-compatible field migration.

## [v1.0.1] - 2026-12-02
### Competition Leagues, Achievements & Settings Polish
- [NEW] Added 5-tier weekly Competition leagues (`Bronze`, `Silver`, `Gold`, `Sapphire`, `Diamond`) and Account mission badges.
- [IMPROVED] Added Animations and Motivational Messages toggles in Settings.

## [v0.5.0] - 2026-11-26
### Point Shop, 3-Star Mastery & Mistake Diagnosis
- [NEW] Added Point Shop exchanges, 3-star lesson ratings, combo milestones, and targeted mistake diagnosis feedback.

## [v0.4.0] - 2026-11-18
### GitHub Update Checker & Bilingual UI
- [NEW] Added Indonesian and English localization, 2-stage progressive Clue hints, and GitHub update checking.

## [v0.3.0] - 2026-11-10
### Initial Interactive Coding Studio Release
- [NEW] Launched Bitloop with structured local learning paths, syntax cheat sheets, and `localStorage` persistence.
