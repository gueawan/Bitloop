# Bitty Static MP3 Audio Folder

Letakkan file `.mp3` dialog suara Bitty sesuai struktur folder berikut:

```text
public/audio/bitty/
├── onboarding_01_intro.mp3        # Umum (Step 1, sebelum pilih kepribadian)
├── onboarding_02_avatar.mp3       # Umum (Step 2, sebelum pilih kepribadian)
├── normal/                        # 25 file mode Normal
├── sinis/                         # 25 file mode Sinis
├── menggoda/                      # 25 file mode Menggoda
└── sfx/                           # Opsional: override efek suara Web Audio
    ├── correct.mp3
    ├── wrong.mp3
    ├── streak.mp3
    ├── complete.mp3
    └── bitty_tap.mp3
```

- Bitloop memuat file `.mp3` secara lazy (tanpa preload berat, tanpa API key, dan tanpa fallback TTS robot).
- Jika file di `sinis/` atau `menggoda/` belum tersedia, aplikasi otomatis mencoba `normal/<nama_file>.mp3`, lalu gagal senyap tanpa error jika belum ada sama sekali.
- Lihat seluruh 77 naskah dialog Bahasa Indonesia (termasuk tag ekspresi untuk mode Sinis & Menggoda) di `BITTY_DIALOGUES.md` pada root proyek.
