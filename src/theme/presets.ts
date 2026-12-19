export interface ThemePreset {
  id: string;
  name: string;
  brightness: 'dark' | 'light';
  bg: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  accent: string;
  onAccent: string;
  accentSoft: string;
  accentDepth: string;
  text: string;
  textMuted: string;
  codeBg: string;
  success: string;
  successBg: string;
  successBorder: string;
  onSuccess: string;
  error: string;
  errorBg: string;
  errorBorder: string;
  onError: string;
  warning: string;
  warningBg: string;
  warningBorder: string;
  scrim: string;
}

export const DARK_PRESETS: ThemePreset[] = [
  {
    id: 'sakura_latte',
    name: 'Sakura Latte',
    brightness: 'dark',
    bg: '#181214',
    surface: '#261D20',
    surfaceElevated: '#302428',
    border: '#3D2E33',
    accent: '#FF8FA3',
    onAccent: '#1F0F13',
    accentSoft: 'rgba(255, 143, 163, 0.16)',
    accentDepth: '#C46276',
    text: '#F7EFF1',
    textMuted: '#C7B5BB',
    codeBg: '#120D0F',
    success: '#7CE089',
    successBg: '#17291B',
    successBorder: '#2D5234',
    onSuccess: '#0C2110',
    error: '#FF9096',
    errorBg: '#2E171A',
    errorBorder: '#602B31',
    onError: '#260A0D',
    warning: '#FFD08A',
    warningBg: '#2B2215',
    warningBorder: '#574423',
    scrim: 'rgba(10, 7, 8, 0.72)',
  },
  {
    id: 'lavender_studio',
    name: 'Lavender Studio',
    brightness: 'dark',
    bg: '#13111C',
    surface: '#1E1B2B',
    surfaceElevated: '#272338',
    border: '#322D45',
    accent: '#C8B6FF',
    onAccent: '#1A142B',
    accentSoft: 'rgba(200, 182, 255, 0.16)',
    accentDepth: '#9580D6',
    text: '#F3F0FA',
    textMuted: '#BDB5D1',
    codeBg: '#0E0C15',
    success: '#82E396',
    successBg: '#15281C',
    successBorder: '#294E36',
    onSuccess: '#0D2114',
    error: '#FF94A1',
    errorBg: '#2C1720',
    errorBorder: '#5A2B3E',
    onError: '#240B14',
    warning: '#FFD28A',
    warningBg: '#2A2116',
    warningBorder: '#554325',
    scrim: 'rgba(8, 7, 13, 0.72)',
  },
  {
    id: 'matcha_dark',
    name: 'Matcha Dark',
    brightness: 'dark',
    bg: '#121814',
    surface: '#1C261F',
    surfaceElevated: '#243128',
    border: '#2E3D33',
    accent: '#A8E6A3',
    onAccent: '#102013',
    accentSoft: 'rgba(168, 230, 163, 0.16)',
    accentDepth: '#75B870',
    text: '#EFF6F0',
    textMuted: '#B3C7B8',
    codeBg: '#0D120F',
    success: '#8FE894',
    successBg: '#162A19',
    successBorder: '#2C5332',
    onSuccess: '#0C200E',
    error: '#FF9494',
    errorBg: '#2C1818',
    errorBorder: '#5D2E2E',
    onError: '#240C0C',
    warning: '#F7D28B',
    warningBg: '#292316',
    warningBorder: '#544626',
    scrim: 'rgba(7, 11, 8, 0.72)',
  },
  {
    id: 'slate_sky',
    name: 'Slate Sky',
    brightness: 'dark',
    bg: '#11161D',
    surface: '#1B232E',
    surfaceElevated: '#232D3B',
    border: '#2D3A4B',
    accent: '#8ECAE6',
    onAccent: '#0E1D26',
    accentSoft: 'rgba(142, 202, 230, 0.16)',
    accentDepth: '#5D9AB8',
    text: '#EFF4F8',
    textMuted: '#B2C1D0',
    codeBg: '#0C1016',
    success: '#7CE09B',
    successBg: '#14291E',
    successBorder: '#27523B',
    onSuccess: '#0A1F13',
    error: '#FF9393',
    errorBg: '#2C181A',
    errorBorder: '#5B2D32',
    onError: '#240B0D',
    warning: '#FFD28C',
    warningBg: '#2A2215',
    warningBorder: '#544323',
    scrim: 'rgba(6, 9, 13, 0.72)',
  },
  {
    id: 'warm_amber',
    name: 'Warm Amber',
    brightness: 'dark',
    bg: '#191511',
    surface: '#27211B',
    surfaceElevated: '#322A22',
    border: '#3E342A',
    accent: '#FFD199',
    onAccent: '#24180B',
    accentSoft: 'rgba(255, 209, 153, 0.16)',
    accentDepth: '#CCA06A',
    text: '#F7F2EC',
    textMuted: '#C9BDB0',
    codeBg: '#120F0C',
    success: '#88E092',
    successBg: '#192919',
    successBorder: '#315232',
    onSuccess: '#0E200F',
    error: '#FF968E',
    errorBg: '#2E1917',
    errorBorder: '#5E302B',
    onError: '#260C0A',
    warning: '#FFD58C',
    warningBg: '#2D2315',
    warningBorder: '#5A4524',
    scrim: 'rgba(11, 9, 7, 0.72)',
  },
];

export const LIGHT_PRESETS: ThemePreset[] = [
  {
    id: 'paper_sage',
    name: 'Paper Sage',
    brightness: 'light',
    bg: '#F3F7F4',
    surface: '#FFFFFF',
    surfaceElevated: '#EAF3EE',
    border: '#BDD5C6',
    accent: '#097A4B',
    onAccent: '#FFFFFF',
    accentSoft: 'rgba(9, 122, 75, 0.11)',
    accentDepth: '#065C38',
    text: '#10241A',
    textMuted: '#42594C',
    codeBg: '#E6EFEA',
    success: '#097A4B',
    successBg: '#E6F5EC',
    successBorder: '#9AD4B5',
    onSuccess: '#FFFFFF',
    error: '#C02234',
    errorBg: '#FCE8EB',
    errorBorder: '#EBB0B9',
    onError: '#FFFFFF',
    warning: '#9A5200',
    warningBg: '#FEF3DF',
    warningBorder: '#ECCB8E',
    scrim: 'rgba(15, 28, 22, 0.42)',
  },
  {
    id: 'crisp_mono',
    name: 'Crisp Mono',
    brightness: 'light',
    bg: '#F4F6F9',
    surface: '#FFFFFF',
    surfaceElevated: '#EAEFF5',
    border: '#C5CEDB',
    accent: '#18181B',
    onAccent: '#FFFFFF',
    accentSoft: 'rgba(24, 24, 27, 0.09)',
    accentDepth: '#09090B',
    text: '#111827',
    textMuted: '#475569',
    codeBg: '#E6ECF4',
    success: '#0F7649',
    successBg: '#E6F4ED',
    successBorder: '#A3D4BC',
    onSuccess: '#FFFFFF',
    error: '#BE1E2D',
    errorBg: '#FDE8EA',
    errorBorder: '#EBB2B8',
    onError: '#FFFFFF',
    warning: '#965100',
    warningBg: '#FEF3DE',
    warningBorder: '#E9C98E',
    scrim: 'rgba(15, 23, 36, 0.42)',
  },
  {
    id: 'berry_cream',
    name: 'Berry Cream',
    brightness: 'light',
    bg: '#FDF4F6',
    surface: '#FFFFFF',
    surfaceElevated: '#F9E6EC',
    border: '#E2B9C7',
    accent: '#CC185C',
    onAccent: '#FFFFFF',
    accentSoft: 'rgba(204, 24, 92, 0.10)',
    accentDepth: '#9E1045',
    text: '#241119',
    textMuted: '#5A3D4A',
    codeBg: '#F5E4EB',
    success: '#0F7649',
    successBg: '#E5F4EC',
    successBorder: '#A4D4BB',
    onSuccess: '#FFFFFF',
    error: '#BC1C30',
    errorBg: '#FDE7EA',
    errorBorder: '#EBAEB7',
    onError: '#FFFFFF',
    warning: '#9A5100',
    warningBg: '#FEF2DC',
    warningBorder: '#EAC78B',
    scrim: 'rgba(34, 14, 23, 0.42)',
  },
  {
    id: 'oat_caramel',
    name: 'Oat Caramel',
    brightness: 'light',
    bg: '#FBF6F0',
    surface: '#FFFFFF',
    surfaceElevated: '#F5EBDF',
    border: '#DBC5AE',
    accent: '#B24B07',
    onAccent: '#FFFFFF',
    accentSoft: 'rgba(178, 75, 7, 0.10)',
    accentDepth: '#8A3904',
    text: '#23180F',
    textMuted: '#574535',
    codeBg: '#F2E7DA',
    success: '#0F7649',
    successBg: '#E6F4EC',
    successBorder: '#A5D4BA',
    onSuccess: '#FFFFFF',
    error: '#BE212E',
    errorBg: '#FDE8EA',
    errorBorder: '#EBB1B7',
    onError: '#FFFFFF',
    warning: '#945000',
    warningBg: '#FDF2DC',
    warningBorder: '#E8C68A',
    scrim: 'rgba(32, 21, 13, 0.42)',
  },
];

export const ALL_THEME_PRESETS: ThemePreset[] = [...DARK_PRESETS, ...LIGHT_PRESETS];

export const DEFAULT_THEME_PRESET_ID = 'sakura_latte';

export function getThemePresetById(id: string): ThemePreset {
  return ALL_THEME_PRESETS.find((preset) => preset.id === id) ?? DARK_PRESETS[0];
}

export function applyThemePresetToDocument(preset: ThemePreset): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--app-bg', preset.bg);
  root.style.setProperty('--app-surface', preset.surface);
  root.style.setProperty('--app-surface-elevated', preset.surfaceElevated);
  root.style.setProperty('--app-border', preset.border);
  root.style.setProperty('--app-accent', preset.accent);
  root.style.setProperty('--app-on-accent', preset.onAccent);
  root.style.setProperty('--app-accent-soft', preset.accentSoft);
  root.style.setProperty('--app-accent-depth', preset.accentDepth);
  root.style.setProperty('--app-text', preset.text);
  root.style.setProperty('--app-text-muted', preset.textMuted);
  root.style.setProperty('--app-code-bg', preset.codeBg);
  root.style.setProperty('--app-success', preset.success);
  root.style.setProperty('--app-success-bg', preset.successBg);
  root.style.setProperty('--app-success-border', preset.successBorder);
  root.style.setProperty('--app-on-success', preset.onSuccess);
  root.style.setProperty('--app-error', preset.error);
  root.style.setProperty('--app-error-bg', preset.errorBg);
  root.style.setProperty('--app-error-border', preset.errorBorder);
  root.style.setProperty('--app-on-error', preset.onError);
  root.style.setProperty('--app-warning', preset.warning);
  root.style.setProperty('--app-warning-bg', preset.warningBg);
  root.style.setProperty('--app-warning-border', preset.warningBorder);
  root.style.setProperty(
    '--app-scrim',
    preset.brightness === 'light' ? 'rgba(0, 0, 0, 0.45)' : 'rgba(0, 0, 0, 0.52)'
  );
  root.style.setProperty(
    '--app-folder-scrim',
    preset.brightness === 'light' ? 'rgba(15, 23, 30, 0.28)' : 'rgba(10, 12, 14, 0.40)'
  );
  root.style.setProperty(
    '--app-folder-shadow',
    preset.brightness === 'light'
      ? '0 18px 42px rgba(15, 23, 42, 0.16), 0 2px 8px rgba(15, 23, 42, 0.08)'
      : '0 20px 48px rgba(0, 0, 0, 0.34), 0 2px 8px rgba(0, 0, 0, 0.22)'
  );
  root.style.setProperty(
    '--app-grid-opacity',
    preset.brightness === 'light' ? '0.22' : '0.15'
  );
  root.style.setProperty(
    '--app-crosshair-opacity',
    preset.brightness === 'light' ? '0.38' : '0.28'
  );
  root.style.setProperty(
    '--app-motif-opacity',
    preset.brightness === 'light' ? '0.15' : '0.11'
  );
  root.style.setProperty(
    '--app-mobile-motif-opacity',
    preset.brightness === 'light' ? '0.23' : '0.16'
  );
  root.style.setProperty(
    '--app-mobile-grid-opacity',
    preset.brightness === 'light' ? '0.22' : '0.14'
  );
  root.style.setProperty(
    '--app-emblem-radial',
    preset.brightness === 'light'
      ? 'color-mix(in srgb, var(--app-accent) 7%, transparent)'
      : 'transparent'
  );
  root.style.setProperty(
    '--app-paper-bg',
    preset.brightness === 'light' ? '#FFFFFF' : '#F7EFF1'
  );
  // Subtle elevation shadow for pure white Light Mode cards against airy tinted canvases
  const isLight = preset.brightness === 'light';
  root.style.setProperty(
    '--app-card-shadow',
    isLight
      ? '0 2px 10px rgba(15, 23, 42, 0.05), 0 1px 2px rgba(15, 23, 42, 0.04)'
      : 'none'
  );
  root.style.setProperty(
    '--app-nav-bg',
    isLight ? '#FFFFFF' : preset.surfaceElevated
  );
  root.style.setProperty(
    '--app-nav-border',
    isLight
      ? `color-mix(in srgb, ${preset.accent} 32%, ${preset.border} 68%)`
      : preset.border
  );
  root.style.setProperty(
    '--app-nav-shadow',
    isLight
      ? '0 8px 24px rgba(15, 23, 42, 0.12), 0 2px 6px rgba(15, 23, 42, 0.06)'
      : '0 10px 28px rgba(0, 0, 0, 0.34), 0 2px 6px rgba(0, 0, 0, 0.18)'
  );
  root.style.setProperty('--app-nav-inactive', preset.textMuted);
  root.style.setProperty(
    '--app-nav-active-bg',
    isLight ? preset.accent : preset.accentSoft
  );
  root.style.setProperty(
    '--app-nav-active-fg',
    isLight ? preset.onAccent : preset.accent
  );
  root.style.setProperty(
    '--app-easter-note-opacity',
    isLight ? '0.58' : '0.42'
  );
  root.style.setProperty(
    '--app-accent-badge-bg',
    isLight ? 'rgba(255, 255, 255, 0.18)' : 'rgba(0, 0, 0, 0.14)'
  );
  root.dataset.brightness = preset.brightness;
}
