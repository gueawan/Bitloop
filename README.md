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

Bitloop menyusun latihan koding ringkas ke dalam jalur belajar terstruktur, lengkap dengan soal kode interaktif, ringkasan sintaks, dan maskot pendamping bernama Bitty. Seluruh sistem berjalan *offline-first* langsung di perangkat pengguna—tanpa iklan, tanpa akun, dan tanpa API key, iya tau ada aplikasi lain, tapi gw bikin ini buat semua orang tanpa harus langganan buat belajar koding jadi gak terkendala biaya langganan.

Bitloop dikembangkan dalam dua edisi di dalam repositori ini:

- **Bitloop Native (`bitloop-native/`, v1.6.1):** Aplikasi Android 100% Native berbasis **React Native + Expo** (tanpa WebView, ukuran APK `arm64-v8a` ringkas, animasi 60fps di UI thread lewat `react-native-reanimated`, mendukung **Android 7.0+ / API 24**).
- **Bitloop Web (`src/`, v1.4.0):** Edisi browser ringan berbasis React, TypeScript, Vite, dan Tailwind CSS.

## Unduh & Pasang (Android)

1. Buka [GitHub Releases](https://github.com/gueawan/Bitloop/releases/latest) dan unduh **`Bitloop-Native-v1.6.1.apk`**.
2. Buka file `.apk` yang sudah diunduh pada ponsel Android 7.0+ milikmu, lalu izinkan pemasangan dari browser atau manajer file jika diminta.
3. Pembaruan versi berikutnya dicek otomatis saat aplikasi dibuka melalui GitHub Releases dan langsung mengarah ke unduhan `.apk` terbaru lewat tombol **Update Sekarang**.

## Fitur Utama

### Kurikulum & Latihan Interaktif
- **8 Bahasa Pemrograman:** Python, JavaScript, TypeScript, C++, HTML & CSS, Java, SQL, dan Go.
- **128 Unit / 640 Level:** 16 unit bertahap per bahasa yang dibagi ke dalam 4 Bagian (`Bagian 1` sampai `Bagian 4`, 4 unit per bagian, 5 pelajaran per unit) dan ditutup dengan Ujian Akhir di Unit 16, lengkap dengan 128 catatan Ringkasan Sintaks.
- **8 Tipe Latihan Gamifikasi:** Susun blok kode dengan animasi *spring pop* (`arrange_blocks`), isi bagian kosong (`fill_blank`), cari & perbaiki bug (`bug_hunter`), cocokkan pasangan (`match_pairs`), ketik kode dengan tombol simbol cepat (`type_code`), tebak keluaran (`predict_output`), pilih beberapa jawaban (`multi_select`), serta benar/salah (`true_false`), lengkap dengan diagnosis kesalahan (`Penyebab Salah`).

### Maskot Bitty, Suara & Efek Suara (SFX) Instan
- **Animasi Mulut Berbicara Organik:** Mulut Bitty bergerak halus mengikuti ritme suara secara *real-time* di GPU, disertai pantulan bicara tipis, kemiringan kepala, dan kedipan mata berkala dengan 3 kepribadian (`Normal`, `Sinis`, `Menggoda`).
- **Klip Suara Lokal (`.mp3`):** 77 klip suara Bitty berbahasa Indonesia bawaan satu kanal yang anti-tumpang-tindih (otomatis senyap saat bahasa aktif non-Indonesia, lengkap dengan tombol bisu sekali ketuk).
- **17 Efek Suara Interaksi (SFX) *Preloaded*:** Aset `.wav` ringan yang langsung dimuat saat aplikasi dibuka (`0ms` jeda) untuk ketuk tombol, pindah tab, buka/tutup folder, *bottom sheet*, sakelar ON/OFF, ganti tema, sapaan Bitty, pilih/lepas balok kuis, kombo, jawaban salah, hadiah, hingga selesai level—diatur lewat *slider* Volume SFX 60fps di UI thread.

### Antarmuka Android Native 60fps & Personalisasi
- **9 Tema Material 3:** 5 tema Gelap (`Sakura Latte`, `Ocean Slate`, `Midnight Forest`, `Soft Violet`, `Warm Amber`) dan 4 tema Terang kontras tinggi (`Paper Sage`, `Crisp Mono`, `Berry Cream`, `Oat Caramel`) dengan transisi gelombang radial instan tanpa blur serta *system bar* transparan *edge-to-edge*.
- **Animasi Murni di UI Thread:** Perpindahan tab geser arah dengan *spring bounce* halus, popup folder 3D dengan kliping bibir saku (`Daftar Kursus` & `Ringkasan Sintaks`), kartu detail level mulus, animasi sambutan terminal pasca-onboarding, serta Guided Tour 6 langkah yang ringan.
- **Tipografi & Bahasa:** Deteksi bahasa perangkat otomatis (`Otomatis`, `Bahasa Indonesia`, `English`), 4 pilihan font antarmuka (`Plus Jakarta Sans`, `Inter`, `Nunito`, `Ikuti Perangkat`), serta pengaturan Ukuran Font Kode (`Kecil 13`, `Sedang 15`, `Besar 18`, `Sistem`) yang aktif di seluruh blok kuis dan ringkasan sintaks.
- **Kustomisasi & Progres:** 19 lencana pencapaian, Studio Avatar SVG, sistem 5 nyawa dengan regenerasi (30 menit per nyawa), petunjuk (*Clue*) tak terbatas, target belajar harian (5/10/15 menit), notifikasi pengingat lokal, tukar kode hadiah kriptografis offline + `redeem.json` GitHub, serta ekspor/impor cadangan progres `.json`.
- **Liga Mingguan Tanpa Akun:** Papan peringkat Top 15 mingguan *real-time* via Firebase Realtime Database REST API dengan ID perangkat anonim, *cache* offline lokal, dan antrean kirim ulang XP tertunda.

## Teknologi yang Digunakan

### Edisi Android Native (`bitloop-native/`)
- **Runtime & UI:** React Native 0.88, Expo SDK 58, TypeScript, `react-native-reanimated`, `react-native-gesture-handler`, `react-native-svg`, `react-native-safe-area-context`
- **Fitur Native:** `expo-audio`, `expo-haptics`, `expo-notifications`, `expo-font`, `expo-localization`, `expo-crypto`, `@react-native-async-storage/async-storage`
- **CI/CD:** GitHub Actions (`.github/workflows/build-native-apk.yml`) otomatis membangun `Bitloop-Native-v*.apk` (`arm64-v8a`, `minSdkVersion 24`) dan merilisnya langsung ke GitHub Releases pada setiap tag `v*`.

### Edisi Web (`src/`)
- **UI & Build:** React 19, TypeScript, Vite, Tailwind CSS 4, `lucide-react`

## Struktur Proyek

```text
.
├── .github/workflows/
│   ├── build-native-apk.yml          # Build Release APK & rilis otomatis ke GitHub Releases (v*)
│   └── build-apk.yml                 # Workflow APK Capacitor WebView lama
│
├── bitloop-native/                   # Edisi Android Native (React Native + Expo, v1.6.1)
│   ├── assets/
│   │   ├── audio/
│   │   │   ├── bitty/                # 77 klip suara .mp3 Bitty Bahasa Indonesia
│   │   │   └── sfx/                  # 17 aset .wav SFX interaksi preloaded
│   │   ├── icon.png                  # Ikon aplikasi & adaptive icon
│   │   └── splash-icon.png           # Aset splash screen native
│   ├── plugins/
│   │   ├── withMinSdk24.js           # Mengunci batas minimal Android 7.0+ (API 24)
│   │   ├── withTransparentNavBar.js  # Gaya system bar transparan edge-to-edge
│   │   ├── withReleaseDebugSigning.js# Konfigurasi signing Release APK
│   │   └── withMavenMirror.js        # Mirror Google Maven untuk kestabilan build CI
│   ├── src/
│   │   ├── components/               # BittyMascot, FolderPopup, SlideUpSheet, SpotlightTour,
│   │   │                             # StartupSplashOverlay, BootUpWelcomeOverlay, UpdateOfferPopup,
│   │   │                             # ThemeRevealOverlay, SettingsBottomSheet, ReleaseNotesSheet, dll.
│   │   ├── config/                   # githubConfig.ts, tokens.ts
│   │   ├── context/                  # ThemeContext.tsx, OverlayPortalContext.tsx
│   │   ├── data/                     # courseIndex.ts & courses/ (8 bahasa, 128 unit / 640 level)
│   │   ├── l10n/                     # strings.ts (dwibahasa id / en)
│   │   ├── models/                   # types.ts
│   │   ├── screens/                  # OnboardingScreen, HomeScreen, LearnScreen, LessonScreen,
│   │   │                             # LeagueScreen, ProfileSettingsScreen
│   │   ├── services/                 # audioService, sfxService, audioAssetMap, courseRepository,
│   │   │                             # leagueService, notificationService, redeemService,
│   │   │                             # remoteSyncService, storageService, kvStore
│   │   ├── theme/                    # presets.ts (5 Gelap + 4 Terang), fonts.ts, typography.ts
│   │   ├── utils/                    # lessonEngine, leagueEngine, folderMotion, bittyDialogue,
│   │   │                             # redeemToken, redeemCodes, safeFetch, timeLocale
│   │   └── core.native.test.ts       # Unit test inti (kurikulum, audio, SFX, sinkronisasi, token)
│   ├── App.tsx                       # Shell utama, startup splash, boot-up, spring tabs & modal
│   ├── app.config.ts                 # Konfigurasi Expo Android (dev.gueawan.bitloop, v1.6.1)
│   ├── babel.config.js               # babel-preset-expo + pembersihan console di produksi
│   ├── index.ts                      # Entry point Expo
│   └── package.json
│
├── src/                              # Edisi Web (React + TypeScript + Vite + Tailwind CSS)
│   ├── components/                   # Komponen UI web, folder 3D, modal, pendamping Bitty
│   ├── config/                       # URL raw GitHub & hash token kreator
│   ├── data/                         # Kurikulum 8 bahasa lazy-loaded (16 unit per bahasa)
│   ├── l10n/                         # String UI web dwibahasa (id / en)
│   ├── models/                       # Model domain bersama
│   ├── screens/                      # Welcome, LearningPath, Lesson, Onboarding, League, Account, Settings
│   ├── services/                     # Suara/SFX, notifikasi, sinkronisasi GitHub, penyimpanan, redeem
│   ├── theme/                        # Preset tema tonal & token font
│   ├── utils/                        # Mesin kuis, fisika folder, lokalisasi waktu, unit test
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── public/
│   ├── audio/                        # Aset audio statis web & panduan
│   └── redeem.json                   # Contoh payload kode tukar acara
├── scripts/                          # Skrip CLI bantu ikon & token
├── index.html                        # Entry HTML aplikasi web
├── vite.config.ts                    # Konfigurasi build Vite
├── capacitor.config.json             # Konfigurasi Capacitor lama
├── package.json                      # Manifes paket edisi web
│
├── docs/
│   └── logo.svg                      # Logo studio repositori
├── about.json                        # Info kreator jarak jauh & metadata rilis terbaru
├── league.json                       # Metadata musim & kasta liga mingguan
├── redeem.json                       # Kode tukar acara publik
├── CHANGELOG.md                      # Riwayat rilis versi lengkap
├── BITTY_DIALOGUES.md                # Katalog lengkap naskah suara Bitty Bahasa Indonesia
├── README.md                         # Dokumentasi proyek (English)
├── README.id.md                      # Dokumentasi proyek (Bahasa Indonesia)
└── LICENSE                           # Lisensi CC BY-NC-SA 4.0
```

## Perintah Pengembangan & Build

### Bitloop Native (`bitloop-native/`)

```bash
cd bitloop-native

# Pasang dependensi
npm install

# Jalankan dev server Expo (lokal atau tunnel untuk Expo Go)
npx expo start
npx expo start --tunnel

# Cek TypeScript & jalankan unit test inti
npx tsc --noEmit
npx tsx --test src/core.native.test.ts

# Verifikasi bundle produksi Android Hermes
NODE_ENV=production npx expo export --platform android
```

### Build Release APK via Cloud (GitHub Actions)

Tidak perlu memasang Android Studio secara lokal:
- Push tag versi berformat `v*` (misalnya `v1.6.1`) untuk memicu **Build Bitloop Native Android APK** (`.github/workflows/build-native-apk.yml`), yang langsung membangun `Bitloop-Native-v1.6.1.apk` dan menempelkannya otomatis ke GitHub Release terkait.
- Atau jalankan workflow secara manual dari tab **Actions** lewat tombol **Run workflow** untuk mengunduh artefak APK.

### Bitloop Web (Root Repositori)

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Lisensi & Aturan Penggunaan

Bitloop dilisensikan di bawah [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](LICENSE). Hak Cipta (c) 2026 [@gueawan](https://github.com/gueawan). Lisensi ini mencakup seluruh kode sumber, materi kurikulum, serta aset visual dan audio di dalam repositori ini.

| Diperbolehkan | Dilarang |
| --- | --- |
| Menggunakan aplikasi secara gratis untuk belajar mandiri, sekolah, atau kuliah. | **Penggunaan komersial:** Menjual aplikasi, distribusi berbayar, menyisipkan iklan, *paywall*, atau langganan, membundel ke dalam kursus/bootcamp berbayar, maupun memakainya untuk layanan bisnis/monetisasi tanpa izin tertulis dari pembuat. |
| Membaca, memeriksa, dan mempelajari seluruh kode sumber. | **Distribusi sumber tertutup (*closed-source*):** Memodifikasi Bitloop lalu merilis APK atau versi web sambil menyembunyikan kode sumber hasil modifikasinya. |
| Melakukan *fork*, memodifikasi, menambah fitur, atau mengadaptasi kode untuk proyek non-komersial. | **Menghapus atribusi atau mengklaim ulang:** Menghapus nama pembuat asli maupun file lisensi, atau mengklaim Bitloop sebagai karya asli sendiri. |
| Mendistribusikan ulang atau men-deploy versi modifikasi ke publik, selama seluruh kode sumber modifikasinya tetap terbuka di bawah lisensi `CC BY-NC-SA 4.0` yang sama serta mencantumkan kredit pembuat asli (`@gueawan`) dengan tautan ke [repositori asli](https://github.com/gueawan/Bitloop). | **Mengubah lisensi:** Mengganti lisensi *fork* atau karya turunan ke lisensi yang lebih permisif (seperti MIT) maupun lisensi proprietary. |
