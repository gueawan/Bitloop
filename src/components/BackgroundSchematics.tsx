import React, { useMemo } from 'react';
import { AppLocale } from '../models/types';

interface BackgroundSchematicsProps {
  locale?: AppLocale;
}

export const EASTER_EGG_POOL: Record<AppLocale, readonly string[]> = {
  id: [
    'gratis btw',
    'di laptopku aman kok',
    'lupa ctrl+s ya?',
    '0 error, 14 warning',
    'jangan disentuh, lagi jalan',
    'console.log("tes")',
    'git commit -m "fix"',
    'dibikin jam 2 pagi',
    'kodingan kemarin, hari ini lupa',
    'kalo aneh coba refresh',
    'kalau ada bug lapor woy',
    'mecut ai aja dah',
    'mending scroll fesnuk',
  ],
  en: [
    'free btw',
    'works on my machine',
    'forgot to save?',
    '0 errors, 14 warnings',
    "don't touch it, it works",
    'console.log("here")',
    'git commit -m "fix"',
    'built at 2am',
    'wrote it yesterday, forgot today',
    'if weird, try refreshing',
    'found a bug? report it pls',
    'making the ai work overtime',
    'might as well scroll facebook',
  ],
};

/**
 * Generates a non-repeating shuffled list of indices once per session so every reload
 * reveals a fresh subset of easter-egg lines while staying stable across locale switches.
 */
let cachedSessionIndices: number[] | null = null;

export function getSessionEasterEggIndices(): number[] {
  if (cachedSessionIndices) return cachedSessionIndices;
  const count = EASTER_EGG_POOL.id.length;
  const indices = Array.from({ length: count }, (_, i) => i);
  for (let i = indices.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  cachedSessionIndices = indices;
  return cachedSessionIndices;
}

export function getSessionEasterEggs(locale: AppLocale, count: number): string[] {
  const pool = EASTER_EGG_POOL[locale] ?? EASTER_EGG_POOL.id;
  const order = getSessionEasterEggIndices();
  return order.slice(0, Math.min(count, pool.length)).map((idx) => pool[idx]);
}

export const InlineEasterEggPill: React.FC<{
  text: string;
  className?: string;
  testId?: string;
}> = ({ text, className = '', testId }) => (
  <span
    data-testid={testId}
    aria-hidden="true"
    className={`pointer-events-none inline-flex max-w-full items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[10.5px] font-medium leading-none tracking-tight select-none sm:text-[11px] ${className}`}
    style={{
      color: 'color-mix(in srgb, var(--app-text) 84%, var(--app-accent) 16%)',
      borderColor: 'color-mix(in srgb, var(--app-text) 34%, var(--app-accent) 22%)',
      opacity: 'var(--app-easter-note-opacity, 0.44)',
    }}
  >
    <span aria-hidden="true" className="shrink-0">&bull;</span>
    <span className="truncate">{text}</span>
  </span>
);

const EasterEggPill: React.FC<{
  text: string;
  className: string;
  testId?: string;
}> = ({ text, className, testId }) => (
  <span
    data-testid={testId}
    className={`pointer-events-none absolute inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-medium leading-none tracking-tight whitespace-nowrap select-none ${className}`}
    style={{
      borderColor: 'currentColor',
    }}
  >
    <span aria-hidden="true">&bull;</span>
    <span>{text}</span>
  </span>
);

/**
 * Responsive Coding Studio Background Schematics.
 * - Mobile & Tablet (< 1024px): Dedicated subtle dot & crosshair technical grid and
 *   monochrome computer/code SVG line-art in breathing spaces (4 visible inline pills
 *   are rendered in WelcomeScreen's open canvas slots so they never hide behind cards).
 * - Desktop (>= 1024px): Outer-gutter technical schematics + 5 well-spaced edge easter-egg pills.
 * - Strictly pointer-events-none, z-0, contain: paint, zero heavy GPU blur.
 */
export const BackgroundSchematics: React.FC<BackgroundSchematicsProps> = React.memo(
  ({ locale = 'id' }) => {
    const desktopNotes = useMemo(() => getSessionEasterEggs(locale, 5), [locale]);

    return (
      <div
        data-testid="background-schematics"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
        style={{
          contain: 'paint',
          color: 'color-mix(in srgb, var(--app-text) 78%, var(--app-accent) 22%)',
        }}
        aria-hidden="true"
      >
        {/* ==================== MOBILE STUDIO LAYER (< 768px) ==================== */}
        <div
          data-testid="mobile-studio-schematics"
          className="absolute inset-0 md:hidden"
        >
          {/* Continuous technical dot & '+' crosshair grid masked softly for WCAG AA contrast */}
          <svg
            className="absolute inset-0 h-full w-full"
            style={{ opacity: 'var(--app-mobile-grid-opacity, 0.14)' }}
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="bitloop-mobile-tech-grid"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="12" cy="12" r="1.15" fill="currentColor" opacity="0.6" />
                <circle cx="36" cy="36" r="1.15" fill="currentColor" opacity="0.45" />
                <path
                  d="M36 9V15M33 12H39"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                  opacity="0.72"
                />
                <path
                  d="M12 33V39M9 36H15"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  opacity="0.45"
                />
              </pattern>
              <linearGradient id="bitloop-mobile-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="white" stopOpacity="0.95" />
                <stop offset="28%" stopColor="white" stopOpacity="0.65" />
                <stop offset="56%" stopColor="white" stopOpacity="0.48" />
                <stop offset="85%" stopColor="white" stopOpacity="0.82" />
                <stop offset="100%" stopColor="white" stopOpacity="0.95" />
              </linearGradient>
              <mask id="bitloop-mobile-grid-mask">
                <rect width="100%" height="100%" fill="url(#bitloop-mobile-fade)" />
              </mask>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill="url(#bitloop-mobile-tech-grid)"
              mask="url(#bitloop-mobile-grid-mask)"
            />
          </svg>

          {/* Mobile easter-egg pills are rendered inline in WelcomeScreen open canvas slots so they stay cleanly visible */}

          {/* Compact monochrome coding & computer line-art motifs in mobile breathing spaces */}
          <div
            className="absolute inset-0"
            style={{ opacity: 'var(--app-mobile-motif-opacity, 0.16)' }}
          >
            {/* M1. Mid-left breathing space: mini desktop monitor with >_ */}
            <svg
              className="absolute left-2.5 top-[47%] h-12 w-14"
              viewBox="0 0 64 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="6" y="6" width="52" height="34" rx="5" stroke="currentColor" strokeWidth="1.25" />
              <line x1="26" y1="40" x2="24" y2="48" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              <line x1="38" y1="40" x2="40" y2="48" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              <line x1="18" y1="48" x2="46" y2="48" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
              <path d="M18 18L25 23L18 28" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="29" y1="28" x2="39" y2="28" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>

            {/* M2. Lower-right margin: mini CPU / microchip outline */}
            <svg
              className="absolute right-2 bottom-[16%] h-12 w-12"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="18" y="18" width="28" height="28" rx="4" stroke="currentColor" strokeWidth="1.25" />
              <rect x="25" y="25" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.25" />
              <path d="M24 10V18M32 10V18M40 10V18M24 46V54M32 46V54M40 46V54M10 24H18M10 32H18M10 40H18M46 24H54M46 32H54M46 40H54" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            </svg>

            {/* M3. Mid-right breathing space: mini laptop / keyboard outline */}
            <svg
              className="absolute right-2 top-[51%] h-14 w-16"
              viewBox="0 0 72 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="14" y="8" width="44" height="28" rx="4" stroke="currentColor" strokeWidth="1.25" />
              <path d="M8 38H64L60 46H12L8 38Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
              <path d="M26 18L22 22L26 26M46 18L50 22L46 26M38 17L34 27" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            {/* M4. Lower-left breathing margin: compact curly braces { } */}
            <svg
              className="absolute bottom-[22%] left-2 h-12 w-12"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22 14C17 14 16 18 16 23V27C16 30 13 32 10 32C13 32 16 34 16 37V41C16 46 17 50 22 50"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M42 14C47 14 48 18 48 23V27C48 30 51 32 54 32C51 32 48 34 48 37V41C48 46 47 50 42 50"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="27" cy="32" r="1.8" fill="currentColor" />
              <circle cx="37" cy="32" r="1.8" fill="currentColor" />
            </svg>

            {/* M5. Lower backdrop: indexed array cells [0][1][2] */}
            <svg
              className="absolute bottom-4 left-1/2 h-12 w-36 -translate-x-1/2"
              viewBox="0 0 144 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="8" y="8" width="42" height="28" rx="6" stroke="currentColor" strokeWidth="1.25" />
              <rect x="51" y="8" width="42" height="28" rx="6" stroke="currentColor" strokeWidth="1.25" />
              <rect x="94" y="8" width="42" height="28" rx="6" stroke="currentColor" strokeWidth="1.25" />
              <text x="29" y="26" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="monospace" fontWeight="600">
                [0]
              </text>
              <text x="72" y="26" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="monospace" fontWeight="600">
                [1]
              </text>
              <text x="115" y="26" textAnchor="middle" fill="currentColor" fontSize="11" fontFamily="monospace" fontWeight="600">
                [2]
              </text>
            </svg>
          </div>
        </div>

        {/* ==================== DESKTOP LAYER (>= 1024px) ==================== */}
        {/* 5 Well-Spaced Faint Easter-Egg Blueprint Notes across Open Desktop Grid */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{ opacity: 'var(--app-easter-note-opacity, 0.42)' }}
        >
          <EasterEggPill
            testId="easter-egg-desktop-1"
            text={desktopNotes[0]}
            className="left-6 top-6"
          />
          <EasterEggPill
            testId="easter-egg-desktop-2"
            text={desktopNotes[1]}
            className="left-1/2 top-6 -translate-x-1/2"
          />
          <EasterEggPill
            testId="easter-egg-desktop-3"
            text={desktopNotes[2]}
            className="bottom-[22%] left-7"
          />
          <EasterEggPill
            testId="easter-egg-desktop-4"
            text={desktopNotes[3]}
            className="bottom-6 left-[22%] -translate-x-1/2"
          />
          <EasterEggPill
            testId="easter-egg-desktop-5"
            text={desktopNotes[4]}
            className="bottom-6 right-[22%] translate-x-1/2"
          />
        </div>

        {/* Minimalist Monochrome Coding & Computer SVG Line-Art Motifs (strokeWidth=1.25) */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{ opacity: 'var(--app-motif-opacity, 0.11)' }}
        >
          {/* 1. Top-left: Desktop computer monitor showing >_ */}
          <svg
            className="absolute left-6 top-16 h-28 w-32"
            viewBox="0 0 128 104"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="10" y="10" width="108" height="68" rx="8" stroke="currentColor" strokeWidth="1.25" />
            <line x1="10" y1="24" x2="118" y2="24" stroke="currentColor" strokeWidth="1.25" />
            <circle cx="20" cy="17" r="2" fill="currentColor" />
            <circle cx="28" cy="17" r="2" fill="currentColor" />
            <circle cx="36" cy="17" r="2" fill="currentColor" />
            <path d="M28 40L42 50L28 60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="48" y1="60" x2="72" y2="60" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="54" y1="78" x2="50" y2="92" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            <line x1="74" y1="78" x2="78" y2="92" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            <line x1="36" y1="92" x2="92" y2="92" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          </svg>

          {/* 2. Top-right: Clean git branch / commit node diagram */}
          <svg
            className="absolute right-8 top-20 hidden h-32 w-28 lg:block"
            viewBox="0 0 112 128"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <line x1="28" y1="16" x2="28" y2="112" stroke="currentColor" strokeWidth="1.25" />
            <path
              d="M28 40C28 56 76 48 76 64V84C76 96 28 92 28 104"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
            <circle cx="28" cy="24" r="5.5" fill="var(--app-bg)" stroke="currentColor" strokeWidth="1.25" />
            <circle cx="28" cy="64" r="5.5" fill="var(--app-bg)" stroke="currentColor" strokeWidth="1.25" />
            <circle cx="76" cy="64" r="5.5" fill="var(--app-bg)" stroke="currentColor" strokeWidth="1.25" />
            <circle cx="28" cy="104" r="5.5" fill="var(--app-bg)" stroke="currentColor" strokeWidth="1.25" />
          </svg>

          {/* 3. Mid-left edge: Tiny CPU / microchip outline with pins */}
          <svg
            className="absolute left-5 top-[44%] hidden h-24 w-24 xl:block"
            viewBox="0 0 96 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="24" y="24" width="48" height="48" rx="6" stroke="currentColor" strokeWidth="1.25" />
            <rect x="34" y="34" width="28" height="28" rx="3" stroke="currentColor" strokeWidth="1.25" />
            <circle cx="48" cy="48" r="4" stroke="currentColor" strokeWidth="1.25" />
            <path
              d="M34 12V24M44 12V24M52 12V24M62 12V24M34 72V84M44 72V84M52 72V84M62 72V84M12 34H24M12 44H24M12 52H24M12 62H24M72 34H84M72 44H84M72 52H84M72 62H84"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>

          {/* 4. Mid-right edge: Mini laptop / keyboard outline */}
          <svg
            className="absolute right-6 top-[56%] hidden h-24 w-28 xl:block"
            viewBox="0 0 112 88"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="18" y="10" width="76" height="46" rx="6" stroke="currentColor" strokeWidth="1.25" />
            <path d="M8 60H104L96 74H16L8 60Z" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round" />
            <line x1="28" y1="67" x2="84" y2="67" stroke="currentColor" strokeWidth="1.25" strokeDasharray="6 4" strokeLinecap="round" />
            <line x1="30" y1="24" x2="62" y2="24" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            <line x1="36" y1="34" x2="78" y2="34" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
            <line x1="36" y1="44" x2="68" y2="44" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
          </svg>

          {/* 5. Bottom-left: Indexed array box [0][1][2] */}
          <svg
            className="absolute bottom-14 left-8 h-24 w-44"
            viewBox="0 0 180 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="12" y="16" width="52" height="40" rx="6" stroke="currentColor" strokeWidth="1.25" />
            <rect x="64" y="16" width="52" height="40" rx="6" stroke="currentColor" strokeWidth="1.25" />
            <rect x="116" y="16" width="52" height="40" rx="6" stroke="currentColor" strokeWidth="1.25" />
            <text x="38" y="41" textAnchor="middle" fill="currentColor" fontSize="14" fontFamily="monospace" fontWeight="600">
              [0]
            </text>
            <text x="90" y="41" textAnchor="middle" fill="currentColor" fontSize="14" fontFamily="monospace" fontWeight="600">
              [1]
            </text>
            <text x="142" y="41" textAnchor="middle" fill="currentColor" fontSize="14" fontFamily="monospace" fontWeight="600">
              [2]
            </text>
            <line x1="38" y1="68" x2="142" y2="68" stroke="currentColor" strokeWidth="1.25" strokeDasharray="4 4" />
            <circle cx="38" cy="68" r="2.2" fill="currentColor" />
            <circle cx="90" cy="68" r="2.2" fill="currentColor" />
            <circle cx="142" cy="68" r="2.2" fill="currentColor" />
          </svg>

          {/* 6. Bottom-right: Minimalist code editor window with < /> & indented code lines */}
          <svg
            className="absolute bottom-14 right-10 h-28 w-40"
            viewBox="0 0 160 112"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="8" y="8" width="144" height="96" rx="10" stroke="currentColor" strokeWidth="1.25" />
            <line x1="8" y1="28" x2="152" y2="28" stroke="currentColor" strokeWidth="1.25" />
            <circle cx="22" cy="18" r="2.2" fill="currentColor" />
            <circle cx="31" cy="18" r="2.2" fill="currentColor" />
            <circle cx="40" cy="18" r="2.2" fill="currentColor" />
            {/* < /> glyph inside editor */}
            <path d="M116 14L112 18L116 22M132 14L136 18L132 22M126 13L122 23" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            <line x1="22" y1="44" x2="88" y2="44" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="34" y1="58" x2="124" y2="58" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="34" y1="72" x2="104" y2="72" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="22" y1="86" x2="62" y2="86" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    );
  }
);

BackgroundSchematics.displayName = 'BackgroundSchematics';
