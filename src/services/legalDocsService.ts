import { GITHUB_CONFIG } from '../config/githubConfig';
import { AppLocale } from '../models/types';
import { safeFetch } from '../utils/safeFetch';

export type LegalDocKind = 'privacy' | 'terms';

export interface LegalDocResult {
  kind: LegalDocKind;
  markdown: string;
  source: 'github' | 'bundled';
  webUrl: string;
}

export type MarkdownBlock =
  | { type: 'h1' | 'h2' | 'h3'; text: string }
  | { type: 'bullet'; text: string }
  | { type: 'ordered'; number: string; text: string }
  | { type: 'paragraph'; text: string };

const CACHE_KEY_PREFIX = 'bitloop_legal_doc_cache_v1_';

export function getBundledLegalMarkdown(kind: LegalDocKind, locale: AppLocale): string {
  if (kind === 'privacy') {
    if (locale === 'en') {
      return [
        '# Privacy Policy',
        '',
        'Bitloop is built by Awan (github.com/gueawan) with a strict local-first privacy commitment.',
        '',
        '## 1. Data Stored on Your Device',
        '- All learning progress, XP, daily streaks, Points, Hearts, Clues, custom profile name, avatar settings, and league records are stored exclusively in your browser local storage (`localStorage`).',
        '- Bitloop does not require registration, passwords, email addresses, or cloud accounts.',
        '',
        '## 2. Zero Tracking & Zero Ads',
        '- Bitloop uses zero analytics trackers, zero advertising SDKs, zero third-party cookies, and zero API keys.',
        '- Your code answers and personal preferences never leave your device.',
        '',
        '## 3. Optional Public GitHub Checks',
        '- When checking for release notes, curriculum manifests, or legal documents, Bitloop performs read-only HTTPS requests to the public `github.com/gueawan/Bitloop` repository.',
        '- No personal user data is sent in those requests.',
        '',
        '## 4. Full Control & Data Wipe',
        '- You can export your progress as a `.json` backup file anytime from Settings or Profile Edit.',
        '- You can permanently erase all Bitloop data from this device at any time using `Delete App Data`.',
      ].join('\n');
    }

    return [
      '# Kebijakan Privasi',
      '',
      'Bitloop dikembangkan oleh Awan (github.com/gueawan) dengan komitmen privasi lokal yang ketat.',
      '',
      '## 1. Data yang Tersimpan di Perangkatmu',
      '- Seluruh progres belajar, XP, hari beruntun, Poin, Hati, Clue, nama profil, kustomisasi avatar, dan catatan liga disimpan sepenuhnya di penyimpanan lokal perangkat (`localStorage`).',
      '- Bitloop tidak mewajibkan pendaftaran akun, kata sandi, alamat email, atau login cloud.',
      '',
      '## 2. Tanpa Pelacakan & Tanpa Iklan',
      '- Bitloop tidak menggunakan pelacak analitik, tidak memuat SDK iklan, tidak menyimpan cookie pelacakan pihak ketiga, dan tidak memakai API key.',
      '- Jawaban koding serta preferensi pribadimu tidak pernah dikirim ke server mana pun.',
      '',
      '## 3. Sinkronisasi Publik GitHub Opsional',
      '- Saat memeriksa catatan rilis, manifest materi, atau dokumen legal, Bitloop hanya melakukan permintaan baca publik ke repositori `github.com/gueawan/Bitloop`.',
      '- Tidak ada data pribadi pengguna yang disertakan pada permintaan tersebut.',
      '',
      '## 4. Kendali Penuh & Hapus Data',
      '- Kamu dapat mengekspor cadangan progres `.json` kapan saja melalui Pengaturan atau Edit Profil.',
      '- Kamu juga dapat menghapus seluruh data Bitloop secara permanen dari perangkat ini melalui tombol `Hapus Data Aplikasi`.',
    ].join('\n');
  }

  if (locale === 'en') {
    return [
      '# Terms of Service',
      '',
      'By using Bitloop, you agree to these simple, fair terms for personal coding practice.',
      '',
      '## 1. Personal Educational Use',
      '- Bitloop is provided as a free interactive coding studio to practice Python, JavaScript, TypeScript, C++, HTML & CSS, Java, and SQL.',
      '- You may use all lessons, syntax cheat sheets, and drills for personal study, school, or interview preparation.',
      '',
      '## 2. Local Data Responsibility',
      '- Because Bitloop stores all progress locally on your device, clearing browser storage or uninstalling the app may remove unsaved progress.',
      '- Use the built-in `.json` backup export regularly if you want to keep a copy across devices.',
      '',
      '## 3. Open Updates & Availability',
      '- Curriculum improvements, release notes, and bug fixes are published transparently through `github.com/gueawan/Bitloop`.',
      '- Bitloop is provided as-is without commercial warranties, and we continuously refine lessons for accuracy.',
      '',
      '## 4. Contact the Creator',
      '- Questions, bug reports, or curriculum suggestions can be submitted via GitHub at `github.com/gueawan`.',
    ].join('\n');
  }

  return [
    '# Ketentuan Layanan',
    '',
    'Dengan menggunakan Bitloop, kamu menyetujui ketentuan penggunaan berikut untuk latihan koding pribadi.',
    '',
    '## 1. Penggunaan Edukasi Pribadi',
    '- Bitloop disediakan sebagai studio latihan koding gratis untuk mempelajari Python, JavaScript, TypeScript, C++, HTML & CSS, Java, dan SQL.',
    '- Kamu bebas menggunakan seluruh pelajaran, ringkasan sintaks, dan latihan untuk belajar mandiri, tugas sekolah/kuliah, maupun persiapan kerja.',
    '',
    '## 2. Tanggung Jawab Data Lokal',
    '- Karena Bitloop menyimpan seluruh progres secara lokal di perangkatmu, pembersihan penyimpanan browser atau pencopotan aplikasi dapat menghapus progres yang belum dicadangkan.',
    '- Gunakan fitur ekspor cadangan `.json` secara berkala jika ingin memindahkan progres ke perangkat lain.',
    '',
    '## 3. Pembaruan Terbuka & Ketersediaan',
    '- Pembaruan kurikulum, catatan rilis, dan perbaikan bug dibagikan secara transparan melalui `github.com/gueawan/Bitloop`.',
    '- Bitloop disediakan sebagaimana adanya tanpa jaminan komersial, dan materi terus disempurnakan dari waktu ke waktu.',
    '',
    '## 4. Kontak Pengembang',
    '- Pertanyaan, laporan bug, atau saran materi dapat disampaikan melalui GitHub di `github.com/gueawan`.',
  ].join('\n');
}

/**
 * Parses clean Markdown (headings, numbered items, bullet lists, paragraphs) into structured blocks.
 */
export function parseSimpleMarkdown(markdown: string): MarkdownBlock[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: MarkdownBlock[] = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', text: line.slice(4).trim() });
    } else if (line.startsWith('## ')) {
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
    } else if (line.startsWith('# ')) {
      blocks.push({ type: 'h1', text: line.slice(2).trim() });
    } else if (/^[-*+]\s+/.test(line)) {
      blocks.push({ type: 'bullet', text: line.replace(/^[-*+]\s+/, '').trim() });
    } else if (/^\d+\.\s+/.test(line)) {
      const m = line.match(/^(\d+)\.\s+(.+)$/);
      if (m) {
        blocks.push({ type: 'ordered', number: m[1], text: m[2].trim() });
      }
    } else {
      blocks.push({ type: 'paragraph', text: line });
    }
  }

  return blocks;
}

function readCachedLegalDoc(kind: LegalDocKind): string | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const cached = window.localStorage.getItem(`${CACHE_KEY_PREFIX}${kind}`);
    return cached && cached.trim().length > 24 ? cached : null;
  } catch {
    return null;
  }
}

function writeCachedLegalDoc(kind: LegalDocKind, markdown: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(`${CACHE_KEY_PREFIX}${kind}`, markdown);
  } catch {
    // Ignore quota errors
  }
}

export async function fetchLegalDocument(
  kind: LegalDocKind,
  locale: AppLocale,
  fetchImpl?: typeof fetch
): Promise<LegalDocResult> {
  const rawUrl = kind === 'privacy' ? GITHUB_CONFIG.rawPrivacyUrl : GITHUB_CONFIG.rawTermsUrl;
  const webUrl = kind === 'privacy' ? GITHUB_CONFIG.privacyWebUrl : GITHUB_CONFIG.termsWebUrl;

  try {
    const response = await safeFetch(rawUrl, {
      timeoutMs: GITHUB_CONFIG.requestTimeoutMs,
      fetchImpl,
      headers: { Accept: 'text/plain, text/markdown' },
    });

    if (response.ok) {
      const text = (await response.text()).trim();
      if (text.length > 40 && !text.toLowerCase().startsWith('<!doctype html')) {
        writeCachedLegalDoc(kind, text);
        return { kind, markdown: text, source: 'github', webUrl };
      }
    }
  } catch {
    // Fall back cleanly below
  }

  const cached = readCachedLegalDoc(kind);
  if (cached) {
    return { kind, markdown: cached, source: 'github', webUrl };
  }

  return {
    kind,
    markdown: getBundledLegalMarkdown(kind, locale),
    source: 'bundled',
    webUrl,
  };
}
