# Daftar Lengkap Dialog Suara Bitty (Static MP3 - 3 Kepribadian)

Struktur folder penempatan file `.mp3`:

```text
public/audio/bitty/
├── onboarding_01_intro.mp3        # Umum (diputar sebelum pilih kepribadian)
├── onboarding_02_avatar.mp3       # Umum (diputar sebelum pilih kepribadian)
├── normal/                        # 25 file untuk Bitty mode Normal
├── sinis/                         # 25 file untuk Bitty mode Sinis (dengan tag ekspresi)
└── menggoda/                      # 25 file untuk Bitty mode Menggoda (dengan tag ekspresi)
```

Catatan penting:
- Bitloop memutar file `.mp3` sesuai kepribadian aktif (`normal`, `sinis`, atau `menggoda`) dan **tidak pernah** jatuh ke suara robot TTS browser maupun Android.
- Jika file di folder `sinis/` atau `menggoda/` belum kamu masukkan, Bitloop otomatis mencoba `normal/<nama_file>.mp3`, lalu gagal senyap tanpa error jika belum ada sama sekali. Jadi kamu bisa membuat audionya bertahap tanpa merusak aplikasi.
- Semua naskah sengaja **tidak menyebut nama pengguna** agar alami dipakai semua pemain, sementara nama bahasa pemrograman disebut jelas.
- Format disarankan: `.mp3` mono (`1` channel), `64 kbps`, `44.1 kHz` atau `24 kHz`, loudness sekitar `-16 LUFS`, hening awal/akhir dipotong rapi.

---

## 0. Umum / Sebelum Pilih Kepribadian (2 File)
Simpan di: `public/audio/bitty/`

| Nama File | Diputar Saat | Teks Dialog (Indonesia) |
|---|---|---|
| `onboarding_01_intro.mp3` | Onboarding Step 1 (Perkenalan & tanya nama) | Hai! Aku Bitty, salam kenal. Nanti aku yang bakal menemanimu latihan koding di sini. Omong-omong, siapa namamu? |
| `onboarding_02_avatar.mp3` | Onboarding Step 2 (Pilih gaya avatar) | Keren! Pilih gaya avatar kamu dulu ya, biar profil dan papan ligamu makin unik. |

---

## 1. Mode Normal (25 File)
Simpan di: `public/audio/bitty/normal/`

### Onboarding (Step 3-8)

| Nama File | Diputar Saat | Teks Dialog (Normal) |
|---|---|---|
| `onboarding_03_preview.mp3` | Onboarding Step 3 & Pengaturan (Preview mode Normal) | Halo! Aku Bitty mode Normal, siap menemanimu belajar koding dengan santai dan konsisten. |
| `onboarding_04_goal.mp3` | Onboarding Step 4 (Tujuan belajar koding) | Oke! Kamu belajar koding buat apa nih? Pilih tujuan utamamu ya. |
| `onboarding_05_level.mp3` | Onboarding Step 5 (Tingkat pemahaman koding) | Seberapa paham kamu tentang koding saat ini? Jujur saja, nanti jalur belajarmu aku sesuaikan. |
| `onboarding_06_daily_goal.mp3` | Onboarding Step 6 (Target latihan harian) | Mau latihan berapa menit per hari? Pilih target yang nyaman biar konsisten tiap hari. |
| `onboarding_07_lang_python.mp3` | Onboarding Step 7 (Pilih fokus Python) | Oke, kamu mau fokus bahasa Python! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kapan saja kamu mau. |
| `onboarding_07_lang_javascript.mp3` | Onboarding Step 7 (Pilih fokus JavaScript) | Oke, kamu mau fokus bahasa JavaScript! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kapan saja kamu mau. |
| `onboarding_07_lang_typescript.mp3` | Onboarding Step 7 (Pilih fokus TypeScript) | Oke, kamu mau fokus bahasa TypeScript! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kapan saja kamu mau. |
| `onboarding_07_lang_cpp.mp3` | Onboarding Step 7 (Pilih fokus C++) | Oke, kamu mau fokus bahasa C Plus Plus! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kapan saja kamu mau. |
| `onboarding_07_lang_web.mp3` | Onboarding Step 7 (Pilih fokus HTML & CSS) | Oke, kamu mau fokus bahasa HTML dan CSS! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kapan saja kamu mau. |
| `onboarding_07_lang_java.mp3` | Onboarding Step 7 (Pilih fokus Java) | Oke, kamu mau fokus bahasa Java! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kapan saja kamu mau. |
| `onboarding_07_lang_sql.mp3` | Onboarding Step 7 (Pilih fokus SQL) | Oke, kamu mau fokus bahasa SQL! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kapan saja kamu mau. |
| `onboarding_07_lang_go.mp3` | Onboarding Step 7 (Pilih fokus Go) | Oke, kamu mau fokus bahasa Go! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kapan saja kamu mau. |
| `onboarding_08_ready.mp3` | Onboarding Step 8 (Ringkasan selesai & siap mulai) | Semuanya sudah beres! Jalur belajarmu sudah siap, yuk kita mulai pelajaran pertamamu sekarang. |

### Beranda / Welcome

| Nama File | Diputar Saat | Teks Dialog (Normal) |
|---|---|---|
| `welcome_back.mp3` | Beranda (Sapaan kembali, 1x per sesi) | Halo, selamat datang kembali di Bitloop! Yuk lanjut latihan koding singkat hari ini bareng Bitty. |
| `bitty_tap.mp3` | Beranda (Saat pengguna mengetuk Bitty) | Hei, aku siap nih! Pilih kursus atau lanjut belajar yuk. |
| `bitty_rapid_tap.mp3` | Beranda (Easter egg ketuk Bitty 3x cepat) | Eh, eh, geli tahu! Ketuknya pelan-pelan dong, nanti sirkuitku konslet nih. |

### Pelajaran, Kuis & Level-Up

| Nama File | Diputar Saat | Teks Dialog (Normal) |
|---|---|---|
| `lesson_correct.mp3` | Pelajaran (Jawaban soal benar) | Mantap, tepat banget! Logikamu makin tajam nih. |
| `lesson_wrong.mp3` | Pelajaran (Jawaban soal salah) | Ups, belum pas nih. Tidak apa-apa, cek penjelasannya lalu coba lagi ya. |
| `lesson_combo.mp3` | Pelajaran (Milestone kombo 3x / 5x) | Wah, kombo beruntun! Keren banget, pertahankan fokusmu! |
| `lesson_hint.mp3` | Pelajaran (Saat membuka Clue / petunjuk) | Tenang, ini petunjuk kecil dari Bitty. Coba perhatikan pola kodenya baik-baik ya. |
| `lesson_low_hearts.mp3` | Pelajaran (Sisa hati tinggal 1) | Hati-hati, sisa hatimu tinggal satu! Baca soalnya pelan-pelan dulu ya. |
| `lesson_part_complete.mp3` | Pelajaran (Selesai 1 bagian level) | Bagus! Satu bagian sudah beres, tinggal lanjut ke bagian berikutnya. |
| `lesson_level_up.mp3` | Pelajaran (Selesai level penuh / naik progres) | Yeay, level selesai! Kamu makin jago, siap lanjut ke tantangan berikutnya? |
| `lesson_unit_victory.mp3` | Pelajaran (Menang Checkpoint / Ujian Final unit) | Luar biasa! Kamu berhasil menaklukkan ujian unit ini dengan mantap! |
| `lesson_hearts_refill.mp3` | Pelajaran (Selesai latihan isi ulang hati) | Keren! Hatimu sudah terisi lagi, sekarang kamu siap balik ke jalur belajar. |

---

## 2. Mode Sinis (25 File - dengan Tag Ekspresi)
Simpan di: `public/audio/bitty/sinis/`

### Onboarding (Step 3-8)

| Nama File | Diputar Saat | Teks Dialog (Sinis + Tag Ekspresi) |
|---|---|---|
| `onboarding_03_preview.mp3` | Onboarding Step 3 & Pengaturan (Preview mode Sinis) | [sighs] [deadpan] Halo. Aku Bitty mode Sinis. [scoffs] Siap-siap aku komentari jujur ya... kalau kamu salah titik koma. |
| `onboarding_04_goal.mp3` | Onboarding Step 4 (Tujuan belajar koding) | [deadpan] Jadi, kamu belajar koding buat apa nih? [scoffs] Pilih yang serius ya, jangan cuma ikut-ikutan tren. |
| `onboarding_05_level.mp3` | Onboarding Step 5 (Tingkat pemahaman koding) | [sighs] [deadpan] Seberapa paham kamu soal koding sekarang? Jujur aja... [scoffs] nanti ketahuan juga kok pas masuk soal. |
| `onboarding_06_daily_goal.mp3` | Onboarding Step 6 (Target latihan harian) | [deadpan] Mau latihan berapa menit per hari? [scoffs] Jangan pilih yang tinggi kalau besoknya langsung bolos ya. |
| `onboarding_07_lang_python.mp3` | Onboarding Step 7 (Pilih fokus Python) | [sighs] [deadpan] Oke, pilih Python ya. Semoga bukan cuma semangat di awal doang. [scoffs] Nanti kalau mau pindah bahasa lain juga bisa kok, bebas. |
| `onboarding_07_lang_javascript.mp3` | Onboarding Step 7 (Pilih fokus JavaScript) | [sighs] [deadpan] Oke, pilih JavaScript ya. Semoga bukan cuma semangat di awal doang. [scoffs] Nanti kalau mau pindah bahasa lain juga bisa kok, bebas. |
| `onboarding_07_lang_typescript.mp3` | Onboarding Step 7 (Pilih fokus TypeScript) | [sighs] [deadpan] Oke, pilih TypeScript ya. Semoga bukan cuma semangat di awal doang. [scoffs] Nanti kalau mau pindah bahasa lain juga bisa kok, bebas. |
| `onboarding_07_lang_cpp.mp3` | Onboarding Step 7 (Pilih fokus C++) | [sighs] [deadpan] Oke, pilih C Plus Plus ya. Semoga bukan cuma semangat di awal doang. [scoffs] Nanti kalau mau pindah bahasa lain juga bisa kok, bebas. |
| `onboarding_07_lang_web.mp3` | Onboarding Step 7 (Pilih fokus HTML & CSS) | [sighs] [deadpan] Oke, pilih HTML dan CSS ya. Semoga bukan cuma semangat di awal doang. [scoffs] Nanti kalau mau pindah bahasa lain juga bisa kok, bebas. |
| `onboarding_07_lang_java.mp3` | Onboarding Step 7 (Pilih fokus Java) | [sighs] [deadpan] Oke, pilih Java ya. Semoga bukan cuma semangat di awal doang. [scoffs] Nanti kalau mau pindah bahasa lain juga bisa kok, bebas. |
| `onboarding_07_lang_sql.mp3` | Onboarding Step 7 (Pilih fokus SQL) | [sighs] [deadpan] Oke, pilih SQL ya. Semoga bukan cuma semangat di awal doang. [scoffs] Nanti kalau mau pindah bahasa lain juga bisa kok, bebas. |
| `onboarding_07_lang_go.mp3` | Onboarding Step 7 (Pilih fokus Go) | [sighs] [deadpan] Oke, pilih Go ya. Semoga bukan cuma semangat di awal doang. [scoffs] Nanti kalau mau pindah bahasa lain juga bisa kok, bebas. |
| `onboarding_08_ready.mp3` | Onboarding Step 8 (Ringkasan selesai & siap mulai) | [sighs] [deadpan] Akhirnya beres juga pengaturannya. [scoffs] Ayo buktiin sekarang, jangan cuma pintar pilih avatar. |

### Beranda / Welcome

| Nama File | Diputar Saat | Teks Dialog (Sinis + Tag Ekspresi) |
|---|---|---|
| `welcome_back.mp3` | Beranda (Sapaan kembali, 1x per sesi) | [sighs] [deadpan] Oh, balik lagi ternyata. [scoffs] Bagus deh, ayo latihan dulu, XP kamu tidak bakal naik sendiri. |
| `bitty_tap.mp3` | Beranda (Saat pengguna mengetuk Bitty) | [deadpan] Apaan ketuk-ketuk? [scoffs] Mending ketuk tombol Lanjut Belajar tuh. |
| `bitty_rapid_tap.mp3` | Beranda (Easter egg ketuk Bitty 3x cepat) | [annoyed] [sighs] Heh, berhenti mencet-mencet! [scoffs] Gabut banget sih, sana kerjain satu unit dulu. |

### Pelajaran, Kuis & Level-Up

| Nama File | Diputar Saat | Teks Dialog (Sinis + Tag Ekspresi) |
|---|---|---|
| `lesson_correct.mp3` | Pelajaran (Jawaban soal benar) | [deadpan] Hmm, bener sih. [scoffs] Lumayan, kirain tadi bakal salah lagi. |
| `lesson_wrong.mp3` | Pelajaran (Jawaban soal salah) | [sighs] [scoffs] Tuh kan, salah. [deadpan] Baca penjelasannya dulu dong, jangan asal tebak. |
| `lesson_combo.mp3` | Pelajaran (Milestone kombo 3x / 5x) | [surprised] [deadpan] Lho, kombo beruntun? [scoffs] Tumben fokus, jangan sampai putus ya. |
| `lesson_hint.mp3` | Pelajaran (Saat membuka Clue / petunjuk) | [sighs] [deadpan] Ujung-ujungnya minta Clue juga kan. [scoffs] Nih aku kasih petunjuk, dibaca beneran ya. |
| `lesson_low_hearts.mp3` | Pelajaran (Sisa hati tinggal 1) | [sighs] [deadpan] Hati tinggal satu tuh. [scoffs] Kalau salah sekali lagi, jangan salahkan aku ya. |
| `lesson_part_complete.mp3` | Pelajaran (Selesai 1 bagian level) | [deadpan] Oke, satu bagian kelar. [scoffs] Jangan senang dulu, masih ada bagian selanjutnya. |
| `lesson_level_up.mp3` | Pelajaran (Selesai level penuh / naik progres) | [deadpan] Akhirnya tamat juga satu level. [scoffs] Not bad lah, lumayan buat pemanasan. |
| `lesson_unit_victory.mp3` | Pelajaran (Menang Checkpoint / Ujian Final unit) | [surprised] [scoffs] Wah, beneran lulus ujian unit? [deadpan] Oke deh, kali ini aku akui kamu lumayan jago. |
| `lesson_hearts_refill.mp3` | Pelajaran (Selesai latihan isi ulang hati) | [sighs] [deadpan] Nah, hati sudah keisi lagi tuh. [scoffs] Kali ini lebih teliti ya, jangan boros hati lagi. |

---

## 3. Mode Menggoda (25 File - dengan Tag Ekspresi)
Simpan di: `public/audio/bitty/menggoda/`

### Onboarding (Step 3-8)

| Nama File | Diputar Saat | Teks Dialog (Menggoda + Tag Ekspresi) |
|---|---|---|
| `onboarding_03_preview.mp3` | Onboarding Step 3 & Pengaturan (Preview mode Menggoda) | [giggles] [playful] Hai manis! Aku Bitty mode Menggoda... [softly] siap menyemangatimu pelan-pelan di setiap baris kode. |
| `onboarding_04_goal.mp3` | Onboarding Step 4 (Tujuan belajar koding) | [playful] Eh, cerita dong... kamu belajar koding buat apa nih? [softly] Pilih tujuan utamamu biar aku bisa bantu wujudin. |
| `onboarding_05_level.mp3` | Onboarding Step 5 (Tingkat pemahaman koding) | [softly] Seberapa paham kamu tentang koding sekarang? [giggles] Jujur aja ya, tidak apa-apa kok kalau mulai dari nol bareng aku. |
| `onboarding_06_daily_goal.mp3` | Onboarding Step 6 (Target latihan harian) | [playful] Mau meluangkan berapa menit tiap hari buat aku? [giggles] Pilih target yang nyaman biar kita ketemu terus ya. |
| `onboarding_07_lang_python.mp3` | Onboarding Step 7 (Pilih fokus Python) | [giggles] [playful] Ih, kamu pilih Python ya? Cocok banget sama kamu. [softly] Nanti kalau mau coba bahasa lain juga boleh kok, aku temenin. |
| `onboarding_07_lang_javascript.mp3` | Onboarding Step 7 (Pilih fokus JavaScript) | [giggles] [playful] Ih, kamu pilih JavaScript ya? Cocok banget sama kamu. [softly] Nanti kalau mau coba bahasa lain juga boleh kok, aku temenin. |
| `onboarding_07_lang_typescript.mp3` | Onboarding Step 7 (Pilih fokus TypeScript) | [giggles] [playful] Ih, kamu pilih TypeScript ya? Cocok banget sama kamu. [softly] Nanti kalau mau coba bahasa lain juga boleh kok, aku temenin. |
| `onboarding_07_lang_cpp.mp3` | Onboarding Step 7 (Pilih fokus C++) | [giggles] [playful] Ih, kamu pilih C Plus Plus ya? Cocok banget sama kamu. [softly] Nanti kalau mau coba bahasa lain juga boleh kok, aku temenin. |
| `onboarding_07_lang_web.mp3` | Onboarding Step 7 (Pilih fokus HTML & CSS) | [giggles] [playful] Ih, kamu pilih HTML dan CSS ya? Cocok banget sama kamu. [softly] Nanti kalau mau coba bahasa lain juga boleh kok, aku temenin. |
| `onboarding_07_lang_java.mp3` | Onboarding Step 7 (Pilih fokus Java) | [giggles] [playful] Ih, kamu pilih Java ya? Cocok banget sama kamu. [softly] Nanti kalau mau coba bahasa lain juga boleh kok, aku temenin. |
| `onboarding_07_lang_sql.mp3` | Onboarding Step 7 (Pilih fokus SQL) | [giggles] [playful] Ih, kamu pilih SQL ya? Cocok banget sama kamu. [softly] Nanti kalau mau coba bahasa lain juga boleh kok, aku temenin. |
| `onboarding_07_lang_go.mp3` | Onboarding Step 7 (Pilih fokus Go) | [giggles] [playful] Ih, kamu pilih Go ya? Cocok banget sama kamu. [softly] Nanti kalau mau coba bahasa lain juga boleh kok, aku temenin. |
| `onboarding_08_ready.mp3` | Onboarding Step 8 (Ringkasan selesai & siap mulai) | [giggles] [excited] Yeay, semuanya sudah siap! [softly] Yuk mulai pelajaran pertamamu sekarang, aku tidak sabar lihat aksimu. |

### Beranda / Welcome

| Nama File | Diputar Saat | Teks Dialog (Menggoda + Tag Ekspresi) |
|---|---|---|
| `welcome_back.mp3` | Beranda (Sapaan kembali, 1x per sesi) | [giggles] [softly] Hai, kangen nih! [playful] Akhirnya kamu balik juga, yuk lanjut latihan koding sebentar bareng aku. |
| `bitty_tap.mp3` | Beranda (Saat pengguna mengetuk Bitty) | [giggles] [playful] Ih, nyolek-nyolek nih. [softly] Kangen ya? Yuk lanjut belajar bareng aku. |
| `bitty_rapid_tap.mp3` | Beranda (Easter egg ketuk Bitty 3x cepat) | [giggles] [laughing] Eh, eh, geli tahu! [playful] Jangan agresif gitu dong, nanti aku baper loh. |

### Pelajaran, Kuis & Level-Up

| Nama File | Diputar Saat | Teks Dialog (Menggoda + Tag Ekspresi) |
|---|---|---|
| `lesson_correct.mp3` | Pelajaran (Jawaban soal benar) | [giggles] [playful] Wah, pintar banget sih kamu! [softly] Makin kagum deh aku. |
| `lesson_wrong.mp3` | Pelajaran (Jawaban soal salah) | [softly] Eh, belum pas dikit nih sayang. [playful] Tidak apa-apa, lihat penjelasannya pelan-pelan ya, aku temenin. |
| `lesson_combo.mp3` | Pelajaran (Milestone kombo 3x / 5x) | [excited] [giggles] Wih, kombo beruntun! [playful] Kamu kalau lagi fokus gini keren banget tahu. |
| `lesson_hint.mp3` | Pelajaran (Saat membuka Clue / petunjuk) | [whispers] [playful] Sini, aku bisikin petunjuknya ya. [giggles] Perhatikan pola kodenya baik-baik, pasti langsung ketemu. |
| `lesson_low_hearts.mp3` | Pelajaran (Sisa hati tinggal 1) | [concerned] [softly] Aduh, hatimu tinggal satu nih! [playful] Pelan-pelan ya bacanya, aku tidak mau kamu kalah sekarang. |
| `lesson_part_complete.mp3` | Pelajaran (Selesai 1 bagian level) | [giggles] [playful] Bagus banget! Satu bagian sudah beres... [softly] yuk lanjut dikit lagi biar tuntas. |
| `lesson_level_up.mp3` | Pelajaran (Selesai level penuh / naik progres) | [excited] [giggles] Yeay, level selesai! [playful] Kamu hebat banget sih, jadi makin betah nemenin kamu belajar. |
| `lesson_unit_victory.mp3` | Pelajaran (Menang Checkpoint / Ujian Final unit) | [excited] [giggles] Luar biasa! Kamu menang ujian unit ini! [softly] Aku bangga banget sama kamu, serius deh. |
| `lesson_hearts_refill.mp3` | Pelajaran (Selesai latihan isi ulang hati) | [giggles] [softly] Yeay, hatimu sudah penuh lagi! [playful] Jangan sampai habis lagi ya, nanti aku khawatir. |
