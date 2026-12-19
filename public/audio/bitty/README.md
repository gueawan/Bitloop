# Bitty Hybrid Audio Asset Guide

Bitloop loads spoken Bitty voice clips lazily from `public/audio/bitty/` with zero API keys and zero preload overhead. If a personality-specific file is missing, Bitloop automatically falls back to `default/` and stays completely silent (text-only) without errors if no `.mp3` files have been added yet.

Interaction sounds (`correct`, `wrong`, `streak`, `complete`, `bitty_tap`) work immediately out of the box via 0 KB Web Audio synthesis, and can be overridden anytime by placing `.mp3` files in `public/audio/bitty/sfx/`.

## Recommended Audio Format

- **Format:** `.mp3` (CBR or VBR)
- **Channels:** Mono (`1` channel)
- **Bitrate:** `64 kbps` (keeps each short line around `15-35 KB`)
- **Sample Rate:** `44.1 kHz` or `24 kHz`
- **Loudness:** Normalized around `-16 LUFS`, true peak `<= -1 dBTP`, with leading and trailing silence trimmed cleanly

Example `ffmpeg` conversion command:

```bash
ffmpeg -i raw_clip.wav -ac 1 -ar 44100 -b:a 64k -af "silenceremove=start_periods=1:start_threshold=-45dB" onboarding_intro.mp3
```

## Exact Folder Structure

```text
public/audio/bitty/
├── README.md
├── sfx/                           # Optional .mp3 overrides for Web Audio interaction sounds
│   ├── correct.mp3
│   ├── wrong.mp3
│   ├── streak.mp3
│   ├── complete.mp3
│   └── bitty_tap.mp3
├── id/                            # Indonesian voice packs
│   ├── default/                   # Fallback when a personality folder has no clip
│   │   ├── onboarding_intro.mp3
│   │   ├── onboarding_avatar.mp3
│   │   ├── onboarding_personality.mp3
│   │   ├── onboarding_goal.mp3
│   │   ├── onboarding_level.mp3
│   │   ├── onboarding_daily_goal.mp3
│   │   ├── onboarding_lang_python.mp3
│   │   ├── onboarding_lang_javascript.mp3
│   │   ├── onboarding_lang_typescript.mp3
│   │   ├── onboarding_lang_cpp.mp3
│   │   ├── onboarding_lang_web.mp3
│   │   ├── onboarding_lang_java.mp3
│   │   ├── onboarding_lang_sql.mp3
│   │   ├── onboarding_lang_go.mp3
│   │   └── welcome_back.mp3
│   ├── normal/                    # Mode Normal (optional overrides)
│   ├── sinis/                     # Mode Sinis (optional overrides)
│   └── menggoda/                  # Mode Menggoda (optional overrides)
└── en/                            # English voice packs (same structure as id/)
    ├── default/
    ├── normal/
    ├── sinis/
    └── menggoda/
```

## Exact Indonesian Scripts (Zero User Name)

All scripts deliberately omit the user's name so every recording stays universal while still naming the exact chosen programming language.

### 1. Core Onboarding & Welcome Clips (`id/default/` & `id/normal/`)

| Filename | Trigger | Script (Indonesian) |
|---|---|---|
| `onboarding_intro.mp3` | Step 1 (Name) | "Hai! Aku Bitty, salam kenal. Nanti aku yang bakal membersamaimu saat belajar. Btw, siapa namamu?" |
| `onboarding_avatar.mp3` | Step 2 (Avatar) | "Keren! Pilih gaya avatar kamu dulu ya, biar profil dan papan ligamu makin unik." |
| `onboarding_personality.mp3` | Step 3 (Personality: Normal) | "Halo! Aku Bitty mode Normal, siap menemanimu belajar koding dengan santai dan konsisten." |
| `onboarding_goal.mp3` | Step 4 (Goal) | "Halo! Kamu belajar koding buat apa nih?" |
| `onboarding_level.mp3` | Step 5 (Skill Level) | "Seberapa paham kamu tentang koding?" |
| `onboarding_daily_goal.mp3` | Step 6 (Target Harian) | "Mau latihan berapa menit per hari? Pilih target yang nyaman biar konsisten tiap hari." |
| `welcome_back.mp3` | Returning Welcome Greeting (once/session) | "Halo, selamat datang kembali! Yuk lanjut latihan singkat hari ini bareng Bitty." |

### 2. Personality-Specific Overrides (`id/sinis/` & `id/menggoda/`)

Place these inside `id/sinis/` and `id/menggoda/` to give each personality its own distinct voice (any omitted file automatically falls back to `id/default/`):

- `id/sinis/onboarding_personality.mp3`:
  "Halo! Aku Bitty mode Sinis. Siap-siap aku komentari jujur kalau kamu salah titik koma."
- `id/sinis/welcome_back.mp3`:
  "Akhirnya balik juga. Ayo latihan dulu, XP kamu tidak bakal naik sendiri."
- `id/menggoda/onboarding_personality.mp3`:
  "Halo! Aku Bitty mode Menggoda, siap menyemangatimu pelan-pelan di setiap baris kode."
- `id/menggoda/welcome_back.mp3`:
  "Hai, kangen nih. Yuk lanjut belajar bareng Bitty sebentar saja hari ini."

### 3. Language-Specific Clips (Step 7, All 8 Languages)

Place these in `id/default/` (and optionally per personality folder):

| Filename | Language | Script (Indonesian) |
|---|---|---|
| `onboarding_lang_python.mp3` | Python | "Oke, kamu mau fokus bahasa Python! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kalau kamu mau, nanti tinggal pilih sendiri ya." |
| `onboarding_lang_javascript.mp3` | JavaScript | "Oke, kamu mau fokus bahasa JavaScript! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kalau kamu mau, nanti tinggal pilih sendiri ya." |
| `onboarding_lang_typescript.mp3` | TypeScript | "Oke, kamu mau fokus bahasa TypeScript! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kalau kamu mau, nanti tinggal pilih sendiri ya." |
| `onboarding_lang_cpp.mp3` | C++ | "Oke, kamu mau fokus bahasa C Plus Plus! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kalau kamu mau, nanti tinggal pilih sendiri ya." |
| `onboarding_lang_web.mp3` | HTML & CSS | "Oke, kamu mau fokus HTML dan CSS! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kalau kamu mau, nanti tinggal pilih sendiri ya." |
| `onboarding_lang_java.mp3` | Java | "Oke, kamu mau fokus bahasa Java! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kalau kamu mau, nanti tinggal pilih sendiri ya." |
| `onboarding_lang_sql.mp3` | SQL | "Oke, kamu mau fokus bahasa SQL! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kalau kamu mau, nanti tinggal pilih sendiri ya." |
| `onboarding_lang_go.mp3` | Go (Golang) | "Oke, kamu mau fokus bahasa Go! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kalau kamu mau, nanti tinggal pilih sendiri ya." |

## Optional SFX Override Files (`public/audio/bitty/sfx/`)

If any of these files exist, Bitloop plays them instead of the built-in Web Audio synthesizer:

- `correct.mp3`: Bright ascending 2-note chime + playful chirp
- `wrong.mp3`: Gentle soft descending "boop-aww" tone
- `streak.mp3`: Sparkly 3-note upbeat arpeggio
- `complete.mp3`: Celebratory mini fanfare chord
- `bitty_tap.mp3`: Tiny friendly robot chirp
