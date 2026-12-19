import { AppLocale, BittyPersonality, LanguageKey } from '../models/types';

export type BittySharedClipId = 'onboarding_01_intro' | 'onboarding_02_avatar';

export type BittyPersonalityClipId =
  | 'onboarding_03_preview'
  | 'onboarding_04_goal'
  | 'onboarding_05_level'
  | 'onboarding_06_daily_goal'
  | 'onboarding_07_lang_python'
  | 'onboarding_07_lang_javascript'
  | 'onboarding_07_lang_typescript'
  | 'onboarding_07_lang_cpp'
  | 'onboarding_07_lang_web'
  | 'onboarding_07_lang_java'
  | 'onboarding_07_lang_sql'
  | 'onboarding_07_lang_go'
  | 'onboarding_08_ready'
  | 'welcome_back'
  | 'bitty_tap'
  | 'bitty_rapid_tap'
  | 'lesson_correct'
  | 'lesson_wrong'
  | 'lesson_combo'
  | 'lesson_hint'
  | 'lesson_low_hearts'
  | 'lesson_part_complete'
  | 'lesson_level_up'
  | 'lesson_unit_victory'
  | 'lesson_hearts_refill';

export type BittyVoiceClipId = BittySharedClipId | BittyPersonalityClipId;

export type BittyDialogueGroup = 'onboarding_shared' | 'onboarding' | 'welcome' | 'lesson';

export interface BittySharedDialogueEntry {
  id: BittySharedClipId;
  filename: `${BittySharedClipId}.mp3`;
  group: 'onboarding_shared';
  trigger: string;
  script: string;
}

export interface BittyPersonalityDialogueEntry {
  id: BittyPersonalityClipId;
  filename: `${BittyPersonalityClipId}.mp3`;
  group: 'onboarding' | 'welcome' | 'lesson';
  trigger: string;
  scripts: Record<BittyPersonality, string>;
}

export type CuteSfxKind = 'correct' | 'wrong' | 'streak' | 'complete' | 'bitty_tap';

export interface BittyVoicePlayOptions {
  locale: AppLocale;
  personality?: BittyPersonality;
  enabled: boolean;
  volumePercent?: number;
  baseUrl?: string;
}

export function isBittyVoiceSupportedForLocale(locale?: AppLocale | null): boolean {
  return locale === 'id';
}

export interface CuteSfxPlayOptions {
  enabled: boolean;
  volumePercent?: number;
  baseUrl?: string;
}

export const ALL_BITTY_LANGUAGE_CLIP_IDS: Record<LanguageKey, BittyPersonalityClipId> = {
  python: 'onboarding_07_lang_python',
  javascript: 'onboarding_07_lang_javascript',
  typescript: 'onboarding_07_lang_typescript',
  cpp: 'onboarding_07_lang_cpp',
  web: 'onboarding_07_lang_web',
  java: 'onboarding_07_lang_java',
  sql: 'onboarding_07_lang_sql',
  go: 'onboarding_07_lang_go',
};

const SHARED_CLIP_SET = new Set<BittyVoiceClipId>([
  'onboarding_01_intro',
  'onboarding_02_avatar',
]);

export const BITTY_SHARED_CATALOG: readonly BittySharedDialogueEntry[] = [
  {
    id: 'onboarding_01_intro',
    filename: 'onboarding_01_intro.mp3',
    group: 'onboarding_shared',
    trigger: 'Onboarding Step 1 (Perkenalan & tanya nama)',
    script:
      'Hai! Aku Bitty, salam kenal. Nanti aku yang bakal menemanimu latihan koding di sini. Omong-omong, siapa namamu?',
  },
  {
    id: 'onboarding_02_avatar',
    filename: 'onboarding_02_avatar.mp3',
    group: 'onboarding_shared',
    trigger: 'Onboarding Step 2 (Pilih gaya avatar)',
    script:
      'Keren! Pilih gaya avatar kamu dulu ya, biar profil dan papan ligamu makin unik.',
  },
];

function buildLanguageScripts(spokenName: string): Record<BittyPersonality, string> {
  return {
    normal: `Oke, kamu mau fokus bahasa ${spokenName}! Gas aja, tapi selain itu kamu juga bisa loh belajar bahasa lain kapan saja kamu mau.`,
    sinis: `[sighs] [deadpan] Oke, pilih ${spokenName} ya. Semoga bukan cuma semangat di awal doang. [scoffs] Nanti kalau mau pindah bahasa lain juga bisa kok, bebas.`,
    menggoda: `[giggles] [playful] Ih, kamu pilih ${spokenName} ya? Cocok banget sama kamu. [softly] Nanti kalau mau coba bahasa lain juga boleh kok, aku temenin.`,
  };
}

export const BITTY_PERSONALITY_CATALOG: readonly BittyPersonalityDialogueEntry[] = [
  // --- Onboarding (Step 3-8) ---
  {
    id: 'onboarding_03_preview',
    filename: 'onboarding_03_preview.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 3 & Pengaturan (Preview kepribadian Bitty)',
    scripts: {
      normal:
        'Halo! Aku Bitty mode Normal, siap menemanimu belajar koding dengan santai dan konsisten.',
      sinis:
        '[sighs] [deadpan] Halo. Aku Bitty mode Sinis. [scoffs] Siap-siap aku komentari jujur ya... kalau kamu salah titik koma.',
      menggoda:
        '[giggles] [playful] Hai manis! Aku Bitty mode Menggoda... [softly] siap menyemangatimu pelan-pelan di setiap baris kode.',
    },
  },
  {
    id: 'onboarding_04_goal',
    filename: 'onboarding_04_goal.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 4 (Tujuan belajar koding)',
    scripts: {
      normal: 'Oke! Kamu belajar koding buat apa nih? Pilih tujuan utamamu ya.',
      sinis:
        '[deadpan] Jadi, kamu belajar koding buat apa nih? [scoffs] Pilih yang serius ya, jangan cuma ikut-ikutan tren.',
      menggoda:
        '[playful] Eh, cerita dong... kamu belajar koding buat apa nih? [softly] Pilih tujuan utamamu biar aku bisa bantu wujudin.',
    },
  },
  {
    id: 'onboarding_05_level',
    filename: 'onboarding_05_level.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 5 (Tingkat pemahaman koding)',
    scripts: {
      normal:
        'Seberapa paham kamu tentang koding saat ini? Jujur saja, nanti jalur belajarmu aku sesuaikan.',
      sinis:
        '[sighs] [deadpan] Seberapa paham kamu soal koding sekarang? Jujur aja... [scoffs] nanti ketahuan juga kok pas masuk soal.',
      menggoda:
        '[softly] Seberapa paham kamu tentang koding sekarang? [giggles] Jujur aja ya, tidak apa-apa kok kalau mulai dari nol bareng aku.',
    },
  },
  {
    id: 'onboarding_06_daily_goal',
    filename: 'onboarding_06_daily_goal.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 6 (Target latihan harian)',
    scripts: {
      normal:
        'Mau latihan berapa menit per hari? Pilih target yang nyaman biar konsisten tiap hari.',
      sinis:
        '[deadpan] Mau latihan berapa menit per hari? [scoffs] Jangan pilih yang tinggi kalau besoknya langsung bolos ya.',
      menggoda:
        '[playful] Mau meluangkan berapa menit tiap hari buat aku? [giggles] Pilih target yang nyaman biar kita ketemu terus ya.',
    },
  },
  {
    id: 'onboarding_07_lang_python',
    filename: 'onboarding_07_lang_python.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 7 (Pilih fokus Python)',
    scripts: buildLanguageScripts('Python'),
  },
  {
    id: 'onboarding_07_lang_javascript',
    filename: 'onboarding_07_lang_javascript.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 7 (Pilih fokus JavaScript)',
    scripts: buildLanguageScripts('JavaScript'),
  },
  {
    id: 'onboarding_07_lang_typescript',
    filename: 'onboarding_07_lang_typescript.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 7 (Pilih fokus TypeScript)',
    scripts: buildLanguageScripts('TypeScript'),
  },
  {
    id: 'onboarding_07_lang_cpp',
    filename: 'onboarding_07_lang_cpp.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 7 (Pilih fokus C++)',
    scripts: buildLanguageScripts('C Plus Plus'),
  },
  {
    id: 'onboarding_07_lang_web',
    filename: 'onboarding_07_lang_web.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 7 (Pilih fokus HTML & CSS)',
    scripts: buildLanguageScripts('HTML dan CSS'),
  },
  {
    id: 'onboarding_07_lang_java',
    filename: 'onboarding_07_lang_java.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 7 (Pilih fokus Java)',
    scripts: buildLanguageScripts('Java'),
  },
  {
    id: 'onboarding_07_lang_sql',
    filename: 'onboarding_07_lang_sql.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 7 (Pilih fokus SQL)',
    scripts: buildLanguageScripts('SQL'),
  },
  {
    id: 'onboarding_07_lang_go',
    filename: 'onboarding_07_lang_go.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 7 (Pilih fokus Go)',
    scripts: buildLanguageScripts('Go'),
  },
  {
    id: 'onboarding_08_ready',
    filename: 'onboarding_08_ready.mp3',
    group: 'onboarding',
    trigger: 'Onboarding Step 8 (Ringkasan selesai & siap mulai)',
    scripts: {
      normal:
        'Semuanya sudah beres! Jalur belajarmu sudah siap, yuk kita mulai pelajaran pertamamu sekarang.',
      sinis:
        '[sighs] [deadpan] Akhirnya beres juga pengaturannya. [scoffs] Ayo buktiin sekarang, jangan cuma pintar pilih avatar.',
      menggoda:
        '[giggles] [excited] Yeay, semuanya sudah siap! [softly] Yuk mulai pelajaran pertamamu sekarang, aku tidak sabar lihat aksimu.',
    },
  },

  // --- Beranda / Welcome ---
  {
    id: 'welcome_back',
    filename: 'welcome_back.mp3',
    group: 'welcome',
    trigger: 'Beranda (Sapaan kembali saat membuka aplikasi, 1x per sesi)',
    scripts: {
      normal:
        'Halo, selamat datang kembali di Bitloop! Yuk lanjut latihan koding singkat hari ini bareng Bitty.',
      sinis:
        '[sighs] [deadpan] Oh, balik lagi ternyata. [scoffs] Bagus deh, ayo latihan dulu, XP kamu tidak bakal naik sendiri.',
      menggoda:
        '[giggles] [softly] Hai, kangen nih! [playful] Akhirnya kamu balik juga, yuk lanjut latihan koding sebentar bareng aku.',
    },
  },
  {
    id: 'bitty_tap',
    filename: 'bitty_tap.mp3',
    group: 'welcome',
    trigger: 'Beranda (Saat pengguna mengetuk Bitty)',
    scripts: {
      normal: 'Hei, aku siap nih! Pilih kursus atau lanjut belajar yuk.',
      sinis:
        '[deadpan] Apaan ketuk-ketuk? [scoffs] Mending ketuk tombol Lanjut Belajar tuh.',
      menggoda:
        '[giggles] [playful] Ih, nyolek-nyolek nih. [softly] Kangen ya? Yuk lanjut belajar bareng aku.',
    },
  },
  {
    id: 'bitty_rapid_tap',
    filename: 'bitty_rapid_tap.mp3',
    group: 'welcome',
    trigger: 'Beranda (Easter egg saat mengetuk Bitty 3x cepat)',
    scripts: {
      normal:
        'Eh, eh, geli tahu! Ketuknya pelan-pelan dong, nanti sirkuitku konslet nih.',
      sinis:
        '[annoyed] [sighs] Heh, berhenti mencet-mencet! [scoffs] Gabut banget sih, sana kerjain satu unit dulu.',
      menggoda:
        '[giggles] [laughing] Eh, eh, geli tahu! [playful] Jangan agresif gitu dong, nanti aku baper loh.',
    },
  },

  // --- Pelajaran, Kuis & Level-Up ---
  {
    id: 'lesson_correct',
    filename: 'lesson_correct.mp3',
    group: 'lesson',
    trigger: 'Pelajaran (Saat jawaban soal benar)',
    scripts: {
      normal: 'Mantap, tepat banget! Logikamu makin tajam nih.',
      sinis:
        '[deadpan] Hmm, bener sih. [scoffs] Lumayan, kirain tadi bakal salah lagi.',
      menggoda:
        '[giggles] [playful] Wah, pintar banget sih kamu! [softly] Makin kagum deh aku.',
    },
  },
  {
    id: 'lesson_wrong',
    filename: 'lesson_wrong.mp3',
    group: 'lesson',
    trigger: 'Pelajaran (Saat jawaban soal salah)',
    scripts: {
      normal: 'Ups, belum pas nih. Tidak apa-apa, cek penjelasannya lalu coba lagi ya.',
      sinis:
        '[sighs] [scoffs] Tuh kan, salah. [deadpan] Baca penjelasannya dulu dong, jangan asal tebak.',
      menggoda:
        '[softly] Eh, belum pas dikit nih sayang. [playful] Tidak apa-apa, lihat penjelasannya pelan-pelan ya, aku temenin.',
    },
  },
  {
    id: 'lesson_combo',
    filename: 'lesson_combo.mp3',
    group: 'lesson',
    trigger: 'Pelajaran (Saat mencapai milestone kombo 3x / 5x)',
    scripts: {
      normal: 'Wah, kombo beruntun! Keren banget, pertahankan fokusmu!',
      sinis:
        '[surprised] [deadpan] Lho, kombo beruntun? [scoffs] Tumben fokus, jangan sampai putus ya.',
      menggoda:
        '[excited] [giggles] Wih, kombo beruntun! [playful] Kamu kalau lagi fokus gini keren banget tahu.',
    },
  },
  {
    id: 'lesson_hint',
    filename: 'lesson_hint.mp3',
    group: 'lesson',
    trigger: 'Pelajaran (Saat membuka Clue / petunjuk soal)',
    scripts: {
      normal:
        'Tenang, ini petunjuk kecil dari Bitty. Coba perhatikan pola kodenya baik-baik ya.',
      sinis:
        '[sighs] [deadpan] Ujung-ujungnya minta Clue juga kan. [scoffs] Nih aku kasih petunjuk, dibaca beneran ya.',
      menggoda:
        '[whispers] [playful] Sini, aku bisikin petunjuknya ya. [giggles] Perhatikan pola kodenya baik-baik, pasti langsung ketemu.',
    },
  },
  {
    id: 'lesson_low_hearts',
    filename: 'lesson_low_hearts.mp3',
    group: 'lesson',
    trigger: 'Pelajaran (Saat sisa hati tinggal 1)',
    scripts: {
      normal: 'Hati-hati, sisa hatimu tinggal satu! Baca soalnya pelan-pelan dulu ya.',
      sinis:
        '[sighs] [deadpan] Hati tinggal satu tuh. [scoffs] Kalau salah sekali lagi, jangan salahkan aku ya.',
      menggoda:
        '[concerned] [softly] Aduh, hatimu tinggal satu nih! [playful] Pelan-pelan ya bacanya, aku tidak mau kamu kalah sekarang.',
    },
  },
  {
    id: 'lesson_part_complete',
    filename: 'lesson_part_complete.mp3',
    group: 'lesson',
    trigger: 'Pelajaran (Saat menyelesaikan 1 bagian level)',
    scripts: {
      normal: 'Bagus! Satu bagian sudah beres, tinggal lanjut ke bagian berikutnya.',
      sinis:
        '[deadpan] Oke, satu bagian kelar. [scoffs] Jangan senang dulu, masih ada bagian selanjutnya.',
      menggoda:
        '[giggles] [playful] Bagus banget! Satu bagian sudah beres... [softly] yuk lanjut dikit lagi biar tuntas.',
    },
  },
  {
    id: 'lesson_level_up',
    filename: 'lesson_level_up.mp3',
    group: 'lesson',
    trigger: 'Pelajaran (Saat menuntaskan level penuh / naik progres)',
    scripts: {
      normal: 'Yeay, level selesai! Kamu makin jago, siap lanjut ke tantangan berikutnya?',
      sinis:
        '[deadpan] Akhirnya tamat juga satu level. [scoffs] Not bad lah, lumayan buat pemanasan.',
      menggoda:
        '[excited] [giggles] Yeay, level selesai! [playful] Kamu hebat banget sih, jadi makin betah nemenin kamu belajar.',
    },
  },
  {
    id: 'lesson_unit_victory',
    filename: 'lesson_unit_victory.mp3',
    group: 'lesson',
    trigger: 'Pelajaran (Saat menaklukkan Checkpoint / Ujian Final unit)',
    scripts: {
      normal: 'Luar biasa! Kamu berhasil menaklukkan ujian unit ini dengan mantap!',
      sinis:
        '[surprised] [scoffs] Wah, beneran lulus ujian unit? [deadpan] Oke deh, kali ini aku akui kamu lumayan jago.',
      menggoda:
        '[excited] [giggles] Luar biasa! Kamu menang ujian unit ini! [softly] Aku bangga banget sama kamu, serius deh.',
    },
  },
  {
    id: 'lesson_hearts_refill',
    filename: 'lesson_hearts_refill.mp3',
    group: 'lesson',
    trigger: 'Pelajaran (Saat menyelesaikan latihan isi ulang hati)',
    scripts: {
      normal: 'Keren! Hatimu sudah terisi lagi, sekarang kamu siap balik ke jalur belajar.',
      sinis:
        '[sighs] [deadpan] Nah, hati sudah keisi lagi tuh. [scoffs] Kali ini lebih teliti ya, jangan boros hati lagi.',
      menggoda:
        '[giggles] [softly] Yeay, hatimu sudah penuh lagi! [playful] Jangan sampai habis lagi ya, nanti aku khawatir.',
    },
  },
];

// Strict single-channel audio element so Bitty voice clips can NEVER overlap or mix
let sharedVoicePlayer: HTMLAudioElement | null = null;
let playbackSeq = 0;
let welcomeVoicePlayedThisSession = false;

const missingAudioUrls = new Set<string>();
const sfxOverrideStatus = new Map<CuteSfxKind, 'ready' | 'missing'>();
const sfxAudioCache = new Map<CuteSfxKind, HTMLAudioElement>();
const MAX_CACHED_SFX_ELEMENTS = 5;

let synthCtx: AudioContext | null = null;
let synthMasterGain: GainNode | null = null;
let synthCompressor: DynamicsCompressorNode | null = null;
let synthVolumePercent = 70;
let synthVolumeScale = computePerceptualSfxGain(70);

/**
 * Perceptual volume curve calibrated for mobile phone speakers:
 * - 0% -> 0.00 (strictly silent)
 * - 70% (default) -> ~0.88 (clear & punchy on phone speakers)
 * - 100% -> 1.15 (loud without crackling, safely tamed by DynamicsCompressorNode limiter)
 */
export function computePerceptualSfxGain(volumePercent: number): number {
  const clamped = clampVolumePercent(volumePercent);
  if (clamped <= 0) return 0;
  return Math.pow(clamped / 100, 0.78) * 1.15;
}

function clampVolumePercent(volumePercent?: number): number {
  if (typeof volumePercent !== 'number' || !Number.isFinite(volumePercent)) {
    return 70;
  }
  return Math.max(0, Math.min(100, Math.round(volumePercent)));
}

function resolveBaseUrl(overrideBase?: string): string {
  const raw =
    overrideBase ??
    (typeof import.meta !== 'undefined' &&
    (import.meta as { env?: { BASE_URL?: string } }).env?.BASE_URL
      ? (import.meta as { env?: { BASE_URL?: string } }).env!.BASE_URL!
      : '/');
  return raw.endsWith('/') ? raw : `${raw}/`;
}

export function isSharedBittyClip(clipId: BittyVoiceClipId): clipId is BittySharedClipId {
  return SHARED_CLIP_SET.has(clipId);
}

export function getOnboardingLanguageClipId(languageKey: LanguageKey): BittyPersonalityClipId {
  return ALL_BITTY_LANGUAGE_CLIP_IDS[languageKey];
}

/**
 * Resolves static `.mp3` candidate URLs under `public/audio/bitty/`:
 * - Shared pre-personality clips (`onboarding_01_intro`, `onboarding_02_avatar`):
 *   `[base + 'audio/bitty/<id>.mp3']`
 * - Personality clips (Step 3-8, Welcome, Lesson):
 *   - For `normal`: `[base + 'audio/bitty/normal/<id>.mp3']`
 *   - For `sinis` / `menggoda`: tries `audio/bitty/<personality>/<id>.mp3` first,
 *     then falls back to `audio/bitty/normal/<id>.mp3` if the personality file isn't added yet.
 */
export function resolveBittyVoiceUrls(
  clipId: BittyVoiceClipId,
  personality: BittyPersonality = 'normal',
  baseUrl?: string
): string[] {
  const base = resolveBaseUrl(baseUrl);
  if (isSharedBittyClip(clipId)) {
    return [`${base}audio/bitty/${clipId}.mp3`];
  }
  const primary = `${base}audio/bitty/${personality}/${clipId}.mp3`;
  if (personality === 'normal') {
    return [primary];
  }
  return [primary, `${base}audio/bitty/normal/${clipId}.mp3`];
}

export function resolveCuteSfxOverrideUrl(kind: CuteSfxKind, baseUrl?: string): string {
  const base = resolveBaseUrl(baseUrl);
  return `${base}audio/bitty/sfx/${kind}.mp3`;
}

export function isAudioUrlMarkedMissing(url: string): boolean {
  return missingAudioUrls.has(url);
}

export function markAudioUrlMissing(url: string): void {
  missingAudioUrls.add(url);
}

export function hasPlayedWelcomeVoiceThisSession(): boolean {
  return welcomeVoicePlayedThisSession;
}

export function markWelcomeVoicePlayedThisSession(): void {
  welcomeVoicePlayedThisSession = true;
}

export function resetBittyVoiceSessionState(): void {
  stopBittyVoice();
  sharedVoicePlayer = null;
  welcomeVoicePlayedThisSession = false;
  missingAudioUrls.clear();
  sfxOverrideStatus.clear();
  sfxAudioCache.forEach((audio) => {
    try {
      audio.pause();
      audio.src = '';
    } catch {
      // Ignore cleanup errors
    }
  });
  sfxAudioCache.clear();
}

function getSharedVoicePlayer(): HTMLAudioElement | null {
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
  if (!sharedVoicePlayer) {
    sharedVoicePlayer = new Audio();
    sharedVoicePlayer.preload = 'none';
  }
  return sharedVoicePlayer;
}

/**
 * Immediately pauses, resets `currentTime = 0`, and cancels any active Bitty voice playback.
 */
export function stopBittyVoice(): void {
  playbackSeq += 1;
  const player = sharedVoicePlayer;
  if (player) {
    try {
      player.onended = null;
      player.onerror = null;
      player.pause();
      try {
        player.currentTime = 0;
      } catch {
        // Ignore seek errors when no media is loaded yet
      }
      player.removeAttribute('src');
      player.load();
    } catch {
      // Ignore audio teardown errors in restricted environments
    }
  }
}

function isAutoplayBlockedError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const name = (err as { name?: string }).name ?? '';
  return name === 'NotAllowedError' || name === 'AbortError';
}

function attemptPlayCandidate(
  urls: string[],
  index: number,
  seq: number,
  audioVolume: number
): void {
  if (seq !== playbackSeq || index >= urls.length) return;
  const url = urls[index];
  if (missingAudioUrls.has(url)) {
    attemptPlayCandidate(urls, index + 1, seq, audioVolume);
    return;
  }

  const player = getSharedVoicePlayer();
  if (!player) return;

  try {
    // Strictly stop and rewind the single shared channel before loading the next clip
    player.onended = null;
    player.onerror = null;
    player.pause();
    try {
      player.currentTime = 0;
    } catch {
      // Ignore seek errors before metadata is loaded
    }

    let handledFailure = false;
    const handleMissing = () => {
      if (handledFailure || seq !== playbackSeq) return;
      handledFailure = true;
      missingAudioUrls.add(url);
      player.onended = null;
      player.onerror = null;
      attemptPlayCandidate(urls, index + 1, seq, audioVolume);
    };

    player.onerror = handleMissing;
    player.onended = () => {
      if (seq !== playbackSeq) return;
      player.onended = null;
      player.onerror = null;
    };

    player.volume = audioVolume;
    player.src = url;
    player.load();

    const playPromise = player.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch((err: unknown) => {
        if (seq !== playbackSeq) return;
        if (isAutoplayBlockedError(err)) {
          player.onended = null;
          player.onerror = null;
          return;
        }
        handleMissing();
      });
    }
  } catch {
    missingAudioUrls.add(url);
    attemptPlayCandidate(urls, index + 1, seq, audioVolume);
  }
}

/**
 * Plays a single-channel static `.mp3` clip for the active Bitty personality.
 * - Strict single channel: cancels & rewinds any active clip before starting a new one.
 * - Indonesian-only guard: completely suppressed whenever resolved locale !== 'id'.
 * - Never falls back to robotic browser/native TTS. Fails silently if a file is missing.
 */
export function playBittyVoice(
  clipId: BittyVoiceClipId,
  options: BittyVoicePlayOptions
): boolean {
  stopBittyVoice();
  if (!options.enabled || !isBittyVoiceSupportedForLocale(options.locale)) return false;
  if (typeof window === 'undefined' || typeof Audio === 'undefined') return false;

  const volPercent = clampVolumePercent(options.volumePercent ?? synthVolumePercent);
  if (volPercent <= 0) return false;

  const personality = options.personality ?? 'normal';
  const candidates = resolveBittyVoiceUrls(clipId, personality, options.baseUrl).filter(
    (u) => !missingAudioUrls.has(u)
  );
  if (candidates.length === 0) return false;

  const seq = playbackSeq;
  const audioVolume = Math.min(1, Math.pow(volPercent / 100, 0.78));
  attemptPlayCandidate(candidates, 0, seq, audioVolume);
  return true;
}

/**
 * Plays `welcome_back.mp3` (for the active personality) at most once per session.
 */
export function playWelcomeBackVoiceOnce(options: BittyVoicePlayOptions): boolean {
  if (
    !options.enabled ||
    !isBittyVoiceSupportedForLocale(options.locale) ||
    welcomeVoicePlayedThisSession
  ) {
    return false;
  }
  welcomeVoicePlayedThisSession = true;
  return playBittyVoice('welcome_back', options);
}

// --- Cute Duolingo-Style Web Audio SFX Engine (0 KB, optional .mp3 override) ---

export function setBittySfxVolume(volumePercent: number): void {
  synthVolumePercent = clampVolumePercent(volumePercent);
  synthVolumeScale = computePerceptualSfxGain(synthVolumePercent);
  if (synthCtx && synthMasterGain) {
    try {
      synthMasterGain.gain.setTargetAtTime(synthVolumeScale, synthCtx.currentTime, 0.01);
    } catch {
      synthMasterGain.gain.value = synthVolumeScale;
    }
  }
}

export function unlockBittyAudioContext(): boolean {
  const nodes = getSynthNodes();
  return Boolean(nodes && nodes.ctx.state === 'running');
}

function getSynthNodes(): { ctx: AudioContext; master: GainNode } | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  if (!synthCtx) {
    synthCtx = new Ctor();
    synthMasterGain = synthCtx.createGain();
    synthMasterGain.gain.setValueAtTime(synthVolumeScale, synthCtx.currentTime);
    if (typeof synthCtx.createDynamicsCompressor === 'function') {
      synthCompressor = synthCtx.createDynamicsCompressor();
      synthCompressor.threshold.setValueAtTime(-10, synthCtx.currentTime);
      synthCompressor.knee.setValueAtTime(12, synthCtx.currentTime);
      synthCompressor.ratio.setValueAtTime(6, synthCtx.currentTime);
      synthCompressor.attack.setValueAtTime(0.003, synthCtx.currentTime);
      synthCompressor.release.setValueAtTime(0.12, synthCtx.currentTime);
      synthMasterGain.connect(synthCompressor);
      synthCompressor.connect(synthCtx.destination);
    } else {
      synthMasterGain.connect(synthCtx.destination);
    }
  }
  if (!synthMasterGain) {
    synthMasterGain = synthCtx.createGain();
    synthMasterGain.gain.setValueAtTime(synthVolumeScale, synthCtx.currentTime);
    if (synthCompressor) {
      synthMasterGain.connect(synthCompressor);
    } else {
      synthMasterGain.connect(synthCtx.destination);
    }
  }
  if (synthCtx.state === 'suspended') {
    void synthCtx.resume().catch(() => {});
  }
  return { ctx: synthCtx, master: synthMasterGain };
}

function scheduleSynthNote(
  startFreq: number,
  durationSec: number,
  type: OscillatorType,
  peakGain: number,
  delaySec = 0,
  endFreq?: number
): void {
  if (synthVolumeScale <= 0) return;
  try {
    const nodes = getSynthNodes();
    if (!nodes) return;
    const { ctx, master } = nodes;
    const startAt = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(startFreq, startAt);
    if (typeof endFreq === 'number' && endFreq > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, startAt + durationSec);
    }

    const attack = Math.min(0.014, durationSec * 0.25);
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(peakGain, startAt + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

    osc.connect(gain);
    gain.connect(master);
    osc.onended = () => {
      try {
        osc.disconnect();
        gain.disconnect();
      } catch {
        // Ignore already-disconnected nodes
      }
    };
    osc.start(startAt);
    osc.stop(startAt + durationSec + 0.02);
  } catch {
    // Graceful no-op when Web Audio is unavailable
  }
}

function playSynthesizedCuteSfx(kind: CuteSfxKind): void {
  switch (kind) {
    case 'correct':
      scheduleSynthNote(659.25, 0.115, 'triangle', 0.34, 0);
      scheduleSynthNote(880.0, 0.17, 'sine', 0.38, 0.072);
      scheduleSynthNote(1108.73, 0.09, 'sine', 0.24, 0.135, 1318.51);
      return;

    case 'wrong':
      scheduleSynthNote(311.13, 0.135, 'sine', 0.32, 0, 246.94);
      scheduleSynthNote(220.0, 0.185, 'triangle', 0.26, 0.095, 174.61);
      return;

    case 'streak':
      scheduleSynthNote(523.25, 0.1, 'triangle', 0.32, 0);
      scheduleSynthNote(659.25, 0.1, 'triangle', 0.34, 0.062);
      scheduleSynthNote(783.99, 0.115, 'triangle', 0.36, 0.124);
      scheduleSynthNote(1046.5, 0.23, 'sine', 0.38, 0.186, 1174.66);
      return;

    case 'complete':
      scheduleSynthNote(523.25, 0.135, 'triangle', 0.32, 0);
      scheduleSynthNote(659.25, 0.135, 'triangle', 0.33, 0.078);
      scheduleSynthNote(783.99, 0.155, 'triangle', 0.35, 0.156);
      scheduleSynthNote(1046.5, 0.35, 'sine', 0.38, 0.234);
      scheduleSynthNote(659.25, 0.33, 'sine', 0.22, 0.234);
      scheduleSynthNote(783.99, 0.33, 'sine', 0.22, 0.234);
      return;

    case 'bitty_tap':
      scheduleSynthNote(783.99, 0.062, 'sine', 0.30, 0, 1046.5);
      scheduleSynthNote(1174.66, 0.078, 'triangle', 0.26, 0.046, 1396.91);
      return;
  }
}

function probeSfxMp3Override(kind: CuteSfxKind, url: string): void {
  if (typeof Audio === 'undefined' || missingAudioUrls.has(url) || sfxOverrideStatus.has(kind)) {
    return;
  }
  try {
    const probe = new Audio();
    probe.preload = 'metadata';
    probe.oncanplaythrough = () => {
      sfxOverrideStatus.set(kind, 'ready');
      probe.oncanplaythrough = null;
      probe.onerror = null;
    };
    probe.onerror = () => {
      missingAudioUrls.add(url);
      sfxOverrideStatus.set(kind, 'missing');
      probe.oncanplaythrough = null;
      probe.onerror = null;
    };
    probe.src = url;
  } catch {
    missingAudioUrls.add(url);
    sfxOverrideStatus.set(kind, 'missing');
  }
}

/**
 * Plays a cute Duolingo-style interaction sound.
 * Uses instant 0 KB Web Audio synthesis by default, and transparently plays
 * `public/audio/bitty/sfx/<kind>.mp3` if an optional override file is present.
 */
export function playCuteSfx(kind: CuteSfxKind, options: CuteSfxPlayOptions): void {
  if (!options.enabled) return;
  if (typeof options.volumePercent === 'number') {
    setBittySfxVolume(options.volumePercent);
  }
  if (synthVolumeScale <= 0) return;

  const overrideUrl = resolveCuteSfxOverrideUrl(kind, options.baseUrl);
  const status = sfxOverrideStatus.get(kind);

  if (status === 'ready' && typeof Audio !== 'undefined') {
    try {
      let audio = sfxAudioCache.get(kind);
      if (!audio) {
        if (sfxAudioCache.size >= MAX_CACHED_SFX_ELEMENTS) {
          const oldestKey = sfxAudioCache.keys().next().value;
          if (oldestKey !== undefined) {
            const oldest = sfxAudioCache.get(oldestKey);
            oldest?.pause();
            sfxAudioCache.delete(oldestKey);
          }
        }
        audio = new Audio(overrideUrl);
        audio.preload = 'auto';
        sfxAudioCache.set(kind, audio);
      }
      audio.volume = Math.min(1, synthVolumePercent / 100);
      audio.currentTime = 0;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          playSynthesizedCuteSfx(kind);
        });
      }
      return;
    } catch {
      playSynthesizedCuteSfx(kind);
      return;
    }
  }

  playSynthesizedCuteSfx(kind);
  if (status === undefined && !missingAudioUrls.has(overrideUrl)) {
    probeSfxMp3Override(kind, overrideUrl);
  }
}
