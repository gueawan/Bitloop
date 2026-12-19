import { AppLocale, CodeFontSize, UiFontId } from '../models/types';

export interface UiFontOption {
  id: UiFontId;
  label: { id: string; en: string };
  caption: { id: string; en: string };
  sample: string;
  cssStack: string;
}

export const UI_FONT_OPTIONS: readonly UiFontOption[] = [
  {
    id: 'plus-jakarta',
    label: { id: 'Plus Jakarta Sans', en: 'Plus Jakarta Sans' },
    caption: { id: 'Geometris modern', en: 'Modern geometric' },
    sample: 'Aa Bb 123',
    cssStack: '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  {
    id: 'inter',
    label: { id: 'Inter', en: 'Inter' },
    caption: { id: 'Studio netral tajam', en: 'Crisp studio neutral' },
    sample: 'Aa Bb 123',
    cssStack: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  {
    id: 'nunito',
    label: { id: 'Nunito', en: 'Nunito' },
    caption: { id: 'Bulat ramah', en: 'Friendly rounded' },
    sample: 'Aa Bb 123',
    cssStack: '"Nunito", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  {
    id: 'device',
    label: { id: 'Ikuti Font Perangkat', en: 'Follow Device' },
    caption: { id: 'Font sistem bawaan', en: 'Native system font' },
    sample: 'Aa Bb 123',
    cssStack: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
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
  return (
    UI_FONT_OPTIONS.find((opt) => opt.id === fontId) ?? UI_FONT_OPTIONS[0]
  );
}

export function getUiFontLabel(fontId: UiFontId, locale: AppLocale): string {
  return getUiFontOption(fontId).label[locale];
}

/**
 * Applies the selected UI sans-serif font stack to `--app-font-sans` on `document.documentElement`
 * instantly with zero page reload, leaving monospace code fonts (`font-code`, `font-mono`) untouched.
 */
export function applyUiFontToDocument(fontId: UiFontId | undefined | null): void {
  if (typeof document === 'undefined') return;
  const opt = getUiFontOption(fontId);
  const root = document.documentElement;
  root.style.setProperty('--app-font-sans', opt.cssStack);
  root.setAttribute('data-ui-font', opt.id);
}

export function isValidCodeFontSize(value: unknown): value is CodeFontSize {
  return (
    value === 'small' ||
    value === 'medium' ||
    value === 'large' ||
    value === 'system'
  );
}

/**
 * Resolves the reactive CSS value for `--code-font-size`:
 * - small -> 13px
 * - medium -> 15px
 * - large -> 18px
 * - system -> 0.9375rem (scales natively with browser / OS accessibility font sizing)
 */
export function resolveCodeFontCssValue(size: CodeFontSize | undefined | null): string {
  switch (size) {
    case 'small':
      return '13px';
    case 'large':
      return '18px';
    case 'system':
      return '0.9375rem';
    case 'medium':
    default:
      return '15px';
  }
}

export function applyCodeFontSizeToDocument(size: CodeFontSize | undefined | null): void {
  if (typeof document === 'undefined') return;
  const normalized: CodeFontSize = isValidCodeFontSize(size) ? size : 'medium';
  const root = document.documentElement;
  root.style.setProperty('--code-font-size', resolveCodeFontCssValue(normalized));
  root.setAttribute('data-code-font-size', normalized);
}
