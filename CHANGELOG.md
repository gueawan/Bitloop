# Changelog

All notable changes to Bitloop are documented in this file.
Format follows semantic versioning with structured `[NEW]`, `[IMPROVED]`, and `[FIX]` entries.

## [1.6.1] - 2026-12-20
### Animasi Mulut Bitty, 17 Efek Suara Interaksi, Haptik Multi-Pola, Transisi 60fps & Sinkronisasi Live GitHub
- [NEW] Sistem umpan balik haptik multi-pola sadar perangkat keras (*hardware-aware*): memanfaatkan primitif motor linear `AndroidHaptics` di Android 11+/14+ dengan fallback aman untuk Android 7.0-10 (API 24+), mencakup ketukan tab, detent slider 5% `Volume SFX`, toggle ON/OFF, folder, ganti tema, Bitty boop, blok kuis, benar/kombo/salah, dan hadiah, serta patuh penuh pada toggle `Getaran Haptik`.
- [NEW] Animasi mulut Bitty yang bergerak halus dan organik mengikuti ritme suara saat berbicara.
- [NEW] Koleksi efek suara interaksi (SFX) yang jauh lebih kaya dan variatif (ketuk tombol, pindah tab, buka/tutup folder, bottom sheet, toggle ON/OFF, ganti tema, sapaan Bitty, pilih/lepas balok kuis, hingga suara hadiah) dengan *preloading* instan.
- [IMPROVED] Animasi naik/turun seluruh bottom sheet (*Pengaturan*, *About*, *Catatan Rilis*, *Tukar Poin*, *Ganti Bagian*) dibuat lebih halus dan tidak terlalu cepat (`370ms` masuk / `260ms` keluar).
- [IMPROVED] Transisi perpindahan tab lebih luwes dengan efek *spring bounce* halus yang tetap ringan 60fps.
- [IMPROVED] Optimalisasi transisi Guided Tour, transisi tema gelap/terang tanpa blur (*radial ripple*), penyempurnaan animasi kertas keluar-masuk folder, serta tautan unduh `.apk` langsung dari GitHub Releases.
- [FIX] Perbaikan sinkronisasi langsung `about.json` dan `CHANGELOG.md` dari GitHub (`gueawan/Bitloop` branch `main`) dengan pembaruan latar belakang otomatis tanpa cache basi saat lembar dibuka.

## [1.6.0] - 2026-12-20
### Startup Update Check, Boot-Up Welcome, SFX Interaktif & 60fps Android 7.0+ Optimization
- [NEW] Layar *loading* pembuka dengan pengecekan pembaruan otomatis dari GitHub Releases (popup **Update Sekarang** / **Nanti Dulu**).
- [NEW] Animasi sambutan ala komputer menyala (*boot-up sequence*) setelah menyelesaikan pemilihan awal (Onboarding) yang disambung otomatis ke catatan rilis terbaru.
- [NEW] Efek suara interaksi (SFX) baru yang hangat, interaktif, dan responsif (termasuk suara ketuk, jawaban benar/kombo, salah, dan selesai level) dengan *preloading* instan.
- [NEW] Animasi interaktif khusus untuk setiap tipe soal kuis (Susun Blok, Pilihan Ganda, Isian/Ketik Kode, Perbaiki Bug, serta animasi umpan balik benar & getar salah).
- [IMPROVED] Optimalisasi performa 60fps menyeluruh untuk berbagai perangkat Android (Android 7.0+): transisi ganti tema gelap/terang lebih ringan, perpindahan tab geser arah (*directional slide*) responsif, animasi kartu level, *Ganti Bagian*, serta animasi kertas folder lebih solid tanpa *fade* aneh.
- [FIXED] Perbaikan *slider* Volume SFX agar ringan digeser di UI thread, penerapan pengaturan Ukuran Font Kode di seluruh blok kuis & ringkasan sintaks, perbaikan *overlap* ikon Bottom Nav, serta audit menyeluruh Liga, About, Changelog, Privasi, dan Ketentuan oleh `gueawan`.

## [v1.5.1] - 2026-12-20
### Aplikasi Android 100% Native, Animasi 60fps & Paritas Fitur Penuh
- [NEW] Migrasi penuh ke aplikasi Android 100% Native (React Native + Expo, tanpa WebView) oleh `gueawan` dengan ukuran APK jauh lebih ringkas.
- [IMPROVED] Animasi 60fps di UI thread (`react-native-reanimated`), termasuk animasi popup folder, transisi tab mulus, transisi lingkaran ganti tema, dan Guided Tour interaktif.
- [NEW] Pemutar suara Bitty `.mp3` lokal anti-tumpang-tindih (khusus Bahasa Indonesia), getaran `expo-haptics` asli, notifikasi pengingat lokal, serta sinkronisasi Liga mingguan langsung via Firebase RTDB.
- [IMPROVED] Paritas penuh 9 tema (5 Gelap + 4 Terang), 8 bahasa pemrograman (128 unit / 640 level), 19 lencana, kustomisasi avatar, pilihan font, dan fitur Tukar Poin / cadangan `.json`.

## [v1.4.0] - 2026-12-19
### Go (Golang), 16 Units per Language, Static Bitty Voice, Firebase League, Offline Cryptographic Tokens & Android APK
- [NEW] Added `Go (Golang)` as the 8th programming language with 16 progressive units (80 levels), 16 syntax cheat sheets, and a monochrome SVG icon.
- [NEW] Expanded all 7 existing languages (`Python`, `JavaScript`, `TypeScript`, `C++`, `HTML & CSS`, `Java`, `SQL`) from 12 to 16 units (80 levels each, 640 total levels) while preserving existing saved progress IDs.
- [NEW] Added a 4-Section (`Section 1` to `Section 4`) learning path architecture in `LearningPathScreen` with a compact Section Switcher and portaled Section Picker (`z-40`) that mounts only 4 units at a time.
- [NEW] Replaced robotic browser/native TTS with static Bitty `.mp3` voice clips (`public/audio/bitty/`) across Onboarding, Home, and Lessons/Quizzes (`Normal`, `Sinis`, `Menggoda`), backed by strict single-channel interruptible playback (never overlaps), 0 KB Web Audio API SFX, and an Indonesian-only voice guard (hides voice buttons and shows a Settings notice when the active language is non-Indonesian).
- [NEW] Replaced fake leaderboard bots with a real weekly Top 15 multiplayer League via Firebase Realtime Database REST API (zero-login anonymous `playerId`, local cache, pending retry queue, and Pull-to-Refresh sync).
- [NEW] Added offline 2-tier cryptographic redeem tokens (`BLP-XXXX-XXXX-XXXX-XXXX`, Crockford Base32 + HMAC-SHA256) with Creator vs. Player tier isolation, 6-char deterministic Device ID, replay protection, `.json` backup persistence, and local `npm run gen-token` CLI.
- [NEW] Added device-local timezone greetings, local `YYYY-MM-DD` streak tracking, `Auto` / `ID` / `EN` language selection, UI font picker (3 fonts + `Follow Device`), reactive `--code-font-size` (including `System`), 19 mission badges, personality-driven `@capacitor/local-notifications`, 30-minute heart regeneration (`MAX_HEARTS = 5`), and unlimited Clues.
- [NEW] Packaged Bitloop for Android with Capacitor 7 (`dev.gueawan.bitloop`), native Back button and Status Bar sync, custom `{>_}` adaptive launcher icons, and an automated GitHub Actions APK workflow.
- [IMPROVED] Calibrated real-device Android SFX loudness via a master `GainNode` + `DynamicsCompressorNode` limiter and perceptual volume curve, added first-gesture `AudioContext` unlock, debounced `localStorage` writes, memoized main screens, switched scroll listeners to passive, replaced the full-screen SVG mask background, and smoothed 3D folder open/close animations (`460ms`/`360ms` with stagger).
- [IMPROVED] Upgraded Light Mode presets (`Paper Sage`, `Crisp Mono`, `Berry Cream`, `Oat Caramel`) with `#FFFFFF` on dark accents, added native `getBoundingClientRect` FLIP block flights in `LessonScreen`, transparent `main.loop` terminal emblem, and isolated 1-second timer components.
- [FIX] Added native `WindowInsetsCompat` safe-area padding (`systemBars`, `displayCutout`, `ime`) in `MainActivity.java` for Android 14/15/16 edge-to-edge gesture and 3-button navigation.
- [FIX] Moved the cryptographic redeem token secret out of source control into gitignored `.env.local` and GitHub Actions Secrets.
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
