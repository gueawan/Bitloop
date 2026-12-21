<div align="center">
  <img src="docs/logo.svg" alt="Bitloop Logo" width="112" height="112" />
  <h1>Bitloop</h1>
  <p>Aplikasi latihan koding interaktif untuk Android dan Web.</p>
  <p>
    <img src="https://img.shields.io/badge/version-1.6.1-FF8FA3?style=flat&labelColor=181214" alt="Versi 1.6.1" />
    <img src="https://img.shields.io/badge/platform-Android%20%26%20Web-3B82F6?style=flat&labelColor=181214" alt="Platform Android dan Web" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-CC%20BY--NC--SA%204.0-109E62?style=flat&labelColor=181214" alt="Lisensi CC BY-NC-SA 4.0" /></a>
    <img src="https://img.shields.io/badge/node-%3E%3D20.0.0-6E56CF?style=flat&labelColor=181214" alt="Node >=20.0.0" />
    <a href="https://github.com/gueawan/Bitloop/actions/workflows/build-apk.yml"><img src="https://github.com/gueawan/Bitloop/actions/workflows/build-apk.yml/badge.svg" alt="Build APK" /></a>
  </p>
  <p>
    <a href="README.md">English</a> • <a href="README.id.md"><strong>Bahasa Indonesia</strong></a>
  </p>
</div>

Materi latihan di Bitloop disusun ke dalam jalur belajar (*learning path*) terstruktur, lengkap dengan kotak latihan ketik kode di dalam pelajaran, ringkasan sintaks, dan maskot pendamping bernama Bitty. Seluruh progres berjalan lokal di perangkat lewat `localStorage`, tanpa server backend, tanpa akun, dan tanpa API key. iya tau udah ada aplikasi yang sama tapi mereka perlu langganan buat dapat materi lengkap, atau mungkin iklan dan lain lain. Sedangkan gw bikin buat orang yang mau belajar koding tanpa terkendala biaya langganan, iya iya ini dibantu AI buatnya tapi gak full AI ya, AI hanya membantu memeriksa logika sedangkan sebagian besar ku buat dan cek secara manual.

## Fitur Utama & Detail Teknis

### Kurikulum & Mesin Latihan
- **8 Bahasa Pemrograman:** Python, JavaScript, TypeScript, C++, HTML & CSS, Java, SQL, dan Go.
- **Jalur Belajar Terstruktur:** 16 unit per bahasa yang dibagi ke dalam 4 Bagian (4 unit per bagian, 5 level per unit, 80 level per bahasa, total 640 level), ditutup dengan Ujian Final di Unit 16 dan dilengkapi 128 Ringkasan Sintaks.
- **8 Tipe Soal Interaktif & Sandbox:** Susun blok kode dengan animasi FLIP (`arrange_blocks`), isi bagian kosong (`fill_blank`), cari bug (`bug_hunter`), cocokkan pasangan (`match_pairs`), ketik kode dengan tombol simbol cepat (`type_code`), tebak output (`predict_output`), pilih beberapa jawaban (`multi_select`), benar/salah (`true_false`), serta pratinjau langsung HTML/CSS (`LiveHtmlPreview`).

### Arsitektur Ringan & Anti-Bloat
- **Pemecahan Chunk (Lazy Loading):** Kedelapan file kurikulum bahasa (`src/data/courses/*.ts`) dan layar sekunder (`LessonScreen`, `LearningPathScreen`, `OnboardingScreen`, `SettingsSheet`, `ReleaseNotesModal`, `CompetitionScreen`, `AccountScreen`) dimuat secara dinamis lewat `import()` dan `React.lazy`.
- **Pembatasan DOM 4 Bagian:** `LearningPathScreen` hanya merender 1 Bagian aktif (4 unit) di DOM, bukan 80 node sekaligus.
- **Isolasi Timer:** Hitung mundur 1 detik untuk Hati/Clue (`HeartCountdownBadge`, `ClueCountdownBadge`) dan pembaruan sapaan 60 detik (`TimeGreetingText`) diisolasi di komponen daun `React.memo`. `App.tsx` memakai satu `setTimeout` tepat waktu ditambah sinkronisasi `visibilitychange`, tanpa polling 1 detik di root.
- **Animasi Berbasis GPU:** Tanpa `backdrop-filter: blur()` dan tanpa pustaka animasi eksternal. Popup folder 3D memakai loop pegas `requestAnimationFrame` elemen tunggal (hanya `transform` dan `opacity`), sedangkan perpindahan blok soal memakai FLIP `getBoundingClientRect` bawaan. Seluruh gerak mematuhi `prefers-reduced-motion` dan tombol matikan Animasi di Pengaturan.

### Sistem Permainan & Progres
- **Hati:** Maksimal 5 hati (`MAX_HEARTS = 5`), otomatis pulih +1 hati setiap 30 menit berdasarkan timestamp `lastHeartRegenAt` yang tersimpan (0/5 ke 5/5 memakan waktu 2 jam 30 menit meski aplikasi ditutup).
- **Poin Clue Tanpa Batas:** Mulai dengan 3 Clue gratis (pulih otomatis saat habis setelah 5 jam) dan tidak memiliki batas maksimum saat dikumpulkan dari Tukar Poin, bonus, atau kode hadiah.
- **19 Lencana Misi:** Dihitung langsung dari statistik lokal yang tersimpan (streak 7 dan 30 hari, pelajaran sempurna tanpa salah, mandiri tanpa Clue, kombo 15x, 15/50/150 bintang, penakluk Bagian, Ujian Final Unit 16, 8 bahasa, target harian beruntun, baca sintaks, dan latihan Sandbox), masing-masing memberi bonus Poin satu kali yang dicatat di `claimedAchievementIds`.
- **Target Harian & Liga Mingguan:** Pilihan target 5, 10, atau 15 menit saat onboarding atau di Pengaturan, serta liga mingguan 5 tingkat (`bronze` sampai `diamond`) dengan sinkronisasi opsional `leagues.json`.

### Audio Bitty, Waktu Lokal & Notifikasi Native
- **Audio Hybrid (`src/services/bittyVoice.ts`):** Klip suara `.mp3` yang dimuat sesuai kebutuhan untuk onboarding dan sapaan beranda (menyesuaikan kepribadian Bitty: `normal`, `sinis`, atau `menggoda`), dipadukan dengan efek suara sintetis 0 KB via Web Audio API (`correct`, `wrong`, `streak`, `complete`, `bitty_tap`) serta tombol mute 1 ketuk.
- **Waktu & Zona Lokal (`src/utils/timeLocale.ts`):** Sapaan waktu (`04:00-10:59`, `11:00-14:59`, `15:00-17:59`, `18:00-03:59`) dan tanggal streak `YYYY-MM-DD` membaca langsung jam lokal perangkat. Tampilan tanggal memakai `Intl.DateTimeFormat`, sedangkan masa berlaku kode hadiah dibandingkan secara epoch UTC (`Date.now() > Date.parse(expiresAt)`).
- **Notifikasi Sesuai Kepribadian (`src/services/notificationService.ts`):** Pengingat latihan harian, streak terancam putus (20:30 waktu lokal), hati penuh (`5/5`), dan sapaan kembali setelah 2 hari sesuai gaya bicara Bitty. Terhubung langsung ke `@capacitor/local-notifications` di Android, Web `Notification` API di browser (izin hanya diminta saat pengguna mengaktifkan switch), dan banner dalam aplikasi (`BittyNotificationBanner`) sebagai cadangan.

### Personalisasi & Pengelolaan Mandiri
- **Tema Material 3:** 5 preset Gelap (`Sakura Latte`, `Ocean Slate`, `Midnight Forest`, `Soft Violet`, `Warm Amber`) dan 4 preset Terang berkontras tinggi (`Paper Sage`, `Crisp Mono`, `Berry Cream`, `Oat Caramel`) dengan warna teks aksen `#FFFFFF`, tersinkron otomatis dengan Status Bar native Android.
- **Bahasa Otomatis & Tipografi:** Opsi bahasa mendukung `Ikuti Perangkat` (membaca `navigator.languages`, termasuk pengaturan bahasa per aplikasi di Android dan prefix lama `in-*`), `Bahasa Indonesia`, dan `English`. Pemilih font UI menyediakan `Plus Jakarta Sans`, `Inter`, `Nunito`, dan `Ikuti Font Perangkat` (`--app-font-sans`, tanpa mengubah blok kode monospace `IBM Plex Mono`). Ukuran font kode mendukung `Kecil` (`13px`), `Sedang` (`15px`), `Besar` (`18px`), dan `Sistem` (`0.9375rem`) lewat `--code-font-size`.
- **Cadangan, Cek Pembaruan & Tukar Kode:** Ekspor/impor progres `.json`, cek pembaruan non-blocking ke `about.json` saat startup (batas waktu `2500ms` via `AbortController` + modal changelog yang bisa ditutup), serta sistem Tukar Kode 2 tingkat (Token Creator berbasis SHA-256 + kode event pemain sekali pakai lewat `redeem.json` di GitHub).

## Stack Teknologi

- **Antarmuka & Build:** React 19, TypeScript 7, Vite 8, Tailwind CSS 4 (`@tailwindcss/vite`), `lucide-react`
- **Runtime Android Native:** Capacitor 7 (`@capacitor/core`, `@capacitor/android`, `@capacitor/app`, `@capacitor/status-bar`, `@capacitor/local-notifications`)
- **Pengujian:** Test runner bawaan Node (`node:test`) dijalankan via `tsx`
- **CI/CD:** GitHub Actions (`.github/workflows/build-apk.yml`) dengan Node 20 dan Java 21 (Temurin)

## Struktur Proyek

```text
.
├── .github/
│   └── workflows/
│       └── build-apk.yml              # Build APK Android otomatis (manual & tag v*)
├── android/                           # Proyek Android native Capacitor (v1.4.0)
│   └── app/src/main/
│       ├── AndroidManifest.xml        # Izin INTERNET & POST_NOTIFICATIONS
│       └── res/                       # Ikon adaptif & mipmap khusus Bitloop {>_}
├── docs/
│   └── logo.svg                       # Aset logo studio repositori
├── public/
│   ├── audio/bitty/README.md          # Panduan file suara .mp3 & override SFX
│   └── redeem.json                    # Template contoh kode event pemain
├── scripts/
│   ├── generate-android-icons.mjs     # Generator 15 PNG mipmap {>_} anti-aliased
│   └── hash-token.mjs                 # Generator hash SHA-256 Token Creator
├── src/
│   ├── components/                    # Komponen UI, modal, popup folder 3D, SVG Bitty
│   │   ├── BackgroundSchematics.tsx   # Grid teknis + 13 easter-egg developer
│   │   ├── BitloopLogo.tsx            # Ikon 3D & simbol terminal transparan {>_}
│   │   ├── BittyCompanion.tsx         # Maskot SVG dengan ekspresi kepribadian
│   │   ├── BittyNotificationBanner.tsx# Banner notifikasi dalam aplikasi
│   │   ├── BottomNavBar.tsx           # Navigasi pil melayang (z-30)
│   │   ├── FolderIcon3D.tsx           # Ikon folder 3D dengan engsel penutup
│   │   ├── FolderPopup.tsx            # Modal folder pegas rAF elemen tunggal
│   │   ├── ResourceShopModal.tsx      # Tukar Poin, countdown terisolasi, Tukar Kode
│   │   ├── SplashScreen.tsx           # Layar muat startup asinkron nyata
│   │   └── UpdateOfferModal.tsx       # Penawaran pembaruan semver + changelog
│   ├── config/
│   │   ├── githubConfig.ts            # URL mentah GitHub publik (tanpa API key)
│   │   └── tokens.ts                  # Daftar hash SHA-256 Token Creator
│   ├── data/
│   │   ├── courseIndex.ts             # Metadata ringan + pemuat kursus dinamis
│   │   └── courses/                   # 8 bahasa bermuat dinamis (16 unit/bahasa)
│   ├── l10n/strings.ts                # Kamus teks dwibahasa (id / en)
│   ├── models/types.ts                # Tipe data inti TypeScript
│   ├── screens/
│   │   ├── AccountScreen.tsx          # Profil, statistik, 19 lencana misi
│   │   ├── CompetitionScreen.tsx      # Papan liga mingguan 5 tingkat
│   │   ├── LearningPathScreen.tsx     # Jalur belajar 4 Bagian & peti bonus
│   │   ├── LessonScreen.tsx           # 8 tipe soal, blok FLIP, sandbox
│   │   ├── OnboardingScreen.tsx       # 8 langkah awal termasuk Target Harian
│   │   ├── SettingsSheet.tsx          # Tema, bahasa auto, font, notifikasi
│   │   └── WelcomeScreen.tsx          # Beranda studio, folder 3D, sapaan waktu
│   ├── services/
│   │   ├── aboutService.ts            # Sinkronisasi & cache about.json
│   │   ├── bittyVoice.ts              # Pemutar .mp3 dinamis + SFX Web Audio
│   │   ├── nativeAndroidService.ts    # Hook tombol Back & Status Bar Android
│   │   ├── notificationService.ts     # Pengingat hybrid Capacitor / Web / banner
│   │   ├── redeemService.ts           # Verifikasi SHA-256 Creator & redeem.json
│   │   ├── startupService.ts          # Pipeline startup & perbandingan semver
│   │   └── storageService.ts          # Penyimpanan localStorage & ekspor .json
│   ├── theme/
│   │   ├── fonts.ts                   # Pengelola --app-font-sans & --code-font-size
│   │   └── presets.ts                 # 5 tema Gelap & 4 tema Terang Material 3
│   ├── utils/
│   │   ├── folderMotion.ts            # Fisika pegas & jalur celah atas folder
│   │   ├── leagueEngine.ts            # Evaluasi liga mingguan & 19 lencana misi
│   │   ├── lessonEngine.ts            # Evaluasi soal, regen hati 30m, validasi backup
│   │   └── timeLocale.ts              # Sapaan lokal, kunci YYYY-MM-DD, locale auto
│   ├── App.tsx                        # State utama, lazy routes, tombol Back native
│   └── index.css                      # Variabel CSS, keyframe GPU, safe-area
├── capacitor.config.json              # Konfigurasi Android Capacitor (dev.gueawan.bitloop)
├── index.html                         # viewport-fit=cover & Google Fonts display=swap
├── LICENSE                            # Lisensi CC BY-NC-SA 4.0 & hak cipta
├── package.json
└── vite.config.ts                     # base: './' untuk aset lokal Android WebView
```

## Menjalankan & Membuild Proyek

```bash
# Instal dependensi
npm install

# Jalankan server pengembangan lokal
npm run dev

# Cek tipe TypeScript & build produksi
npm run lint
npm run build

# Jalankan unit test
npx tsx --test \
  src/services/startupService.test.ts \
  src/utils/folderMotion.test.ts \
  src/utils/timeLocale.test.ts \
  src/services/notificationService.test.ts \
  src/utils/lessonEngine.test.ts \
  src/services/redeemService.test.ts \
  src/services/bittyVoice.test.ts \
  src/services/githubSync.test.ts

# Sinkronkan hasil build web ke proyek Android native
npx cap sync android
```

### Build APK Android via GitHub Actions

Tidak perlu menginstal Android Studio di komputer lokal. Buka tab **Actions** di repositori GitHub, pilih workflow **Build Bitloop Android APK** (`.github/workflows/build-apk.yml`), lalu klik **Run workflow** (atau push tag versi dengan format `v*`). Setelah selesai, unduh file **`Bitloop-v1.4.0.apk`** di bagian Artifacts.

## Panduan Pengelolaan Mandiri

### 1. Menambahkan Token Creator Pribadi (SHA-256)

Token Creator mengisi ulang Hati ke `5/5`, menambah `+10` Clue, tidak memiliki batas kadaluarsa, dan dapat dipakai berulang kali. Teks kode asli tidak pernah disimpan di repositori.

```bash
node scripts/hash-token.mjs "KODE_RAHASIA_KAMU"
```

Salin hash heksadesimal 64 karakter huruf kecil yang muncul ke dalam array `CREATOR_TOKEN_HASHES` di `src/config/tokens.ts`.

### 2. Mengelola Kode Event Pemain (`redeem.json`)

Simpan file `redeem.json` di root repositori GitHub publik (`GITHUB_CONFIG.redeemUrl`). Setiap kode memeriksa batas waktu `expiresAt` (timestamp ISO UTC) dan dibatasi 1 kali klaim per perangkat melalui `localStorage`:

```json
{
  "codes": [
    {
      "code": "BITLOOP2026",
      "hearts": 2,
      "clues": 3,
      "points": 50,
      "expiresAt": "2026-12-31T23:59:59Z",
      "label": "Bonus Spesial"
    }
  ]
}
```

### 3. Mengumumkan Pembaruan Versi (`about.json`)

Pipeline startup (`src/services/startupService.ts`) membaca `about.json` dengan batas waktu ketat `2500ms`. Jika `latestVersion` lebih baru daripada `APP_SEMVER` lokal, pengguna akan melihat modal Pembaruan Tersedia beserta daftar perubahan dwibahasa:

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

## Lisensi & Aturan Penggunaan

Bitloop dirilis di bawah lisensi [Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International (CC BY-NC-SA 4.0)](LICENSE). Hak cipta (c) 2026 @gueawan (https://github.com/gueawan)). Lisensi ini berlaku untuk kode sumber, materi kurikulum, serta aset visual dan audio di repositori ini.

| Boleh Dilakukan | Tidak Boleh Dilakukan |
| --- | --- |
| Menggunakan aplikasi secara gratis untuk belajar mandiri, sekolah, atau kuliah. | **Penggunaan komersial:** Menjual aplikasi, distribusi berbayar, memasang iklan, paywall, atau langganan, memasukkannya ke kursus atau bootcamp berbayar, atau memakainya untuk layanan bisnis dan monetisasi tanpa izin tertulis dari pembuat. |
| Membaca, meninjau, dan mempelajari seluruh kode sumber. | **Distribusi tertutup (closed-source):** Memodifikasi Bitloop lalu merilis APK atau build web sambil menyembunyikan atau menahan kode sumber hasil modifikasinya. |
| Melakukan fork, memodifikasi, menambah fitur, atau mengadaptasi kode untuk proyek non-komersial. | **Menghapus atribusi atau mengklaim karya sendiri:** Menghapus nama pembuat asli, menghapus file lisensi, atau mengklaim Bitloop sebagai karya asli buatan sendiri. |
| Mendistribusikan ulang atau men-deploy versi modifikasi ke publik, selama seluruh kode sumber hasil modifikasi tetap terbuka di bawah lisensi yang sama (`CC BY-NC-SA 4.0`) dan mencantumkan kredit yang jelas kepada pembuat asli (`@gueawan`) beserta tautan ke [repositori asli](https://github.com/gueawan/Bitloop). | **Mengubah lisensi:** Mengganti lisensi fork atau karya turunan ke lisensi yang lebih permisif (seperti MIT) atau lisensi tertutup (proprietary). |

