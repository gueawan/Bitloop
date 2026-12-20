import { AppLocale, CodeFontSize, UiFontId } from '../models/types';

export interface UiFontOption {
  id: UiFontId;
  label: { id: string; en: string };
  caption: { id: string; en: string };
  sample: string;
}

export const UI_FONT_OPTIONS: readonly UiFontOption[] = [
  {
    id: 'plus-jakarta',
    label: { id: 'Plus Jakarta Sans', en: 'Plus Jakarta Sans' },
    caption: { id: 'Geometris modern', en: 'Modern geometric' },
    sample: 'Aa Bb 123',
  },
  {
    id: 'inter',
    label: { id: 'Inter', en: 'Inter' },
    caption: { id: 'Studio netral tajam', en: 'Crisp studio neutral' },
    sample: 'Aa Bb 123',
  },
  {
    id: 'nunito',
    label: { id: 'Nunito', en: 'Nunito' },
    caption: { id: 'Bulat ramah', en: 'Friendly rounded' },
    sample: 'Aa Bb 123',
  },
  {
    id: 'device',
    label: { id: 'Ikuti Font Perangkat', en: 'Follow Device' },
    caption: { id: 'Font sistem bawaan', en: 'Native system font' },
    sample: 'Aa Bb 123',
  },
] as const;

export const DEFAULT_UI_FONT: UiFontId = 'plus-jakarta';

export function isValidUiFontId(value: unknown): value is UiFontId {
  return (
    value === 'plus-jakarta' ||
    value === 'inter' ||
    value === 'nunito' ||
    value === 'device'
  );
}

export function getUiFontOption(fontId: UiFontId | undefined | null): UiFontOption {
  return UI_FONT_OPTIONS.find((opt) => opt.id === fontId) ?? UI_FONT_OPTIONS[0];
}

export function getUiFontLabel(fontId: UiFontId, locale: AppLocale): string {
  return getUiFontOption(fontId).label[locale];
}

export function isValidCodeFontSize(value: unknown): value is CodeFontSize {
  return (
    value === 'small' ||
    value === 'medium' ||
    value === 'large' ||
    value === 'system'
  );
}

function getSafeSystemFontScale(): number {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const RN = require('react-native') as { PixelRatio?: { getFontScale?: () => number } };
    const scale = RN?.PixelRatio?.getFontScale?.();
    if (typeof scale === 'number' && Number.isFinite(scale) && scale > 0) {
      return scale;
    }
  } catch {
    // Node.js unit test fallback
  }
  return 1;
}

export function resolveCodeFontNumericSize(size: CodeFontSize | undefined | null): number {
  switch (size) {
    case 'small':
      return 13;
    case 'large':
      return 18;
    case 'system': {
      const scaled = Math.round(15 * getSafeSystemFontScale());
      return Math.max(13, Math.min(21, scaled));
    }
    case 'medium':
    default:
      return 15;
  }
}
