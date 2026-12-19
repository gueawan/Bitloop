import React from 'react';
import { Check } from 'lucide-react';
import { DARK_PRESETS, LIGHT_PRESETS, ThemePreset } from '../theme/presets';

export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

interface ThemePickerGridProps {
  activePresetId: string;
  darkLabel: string;
  lightLabel: string;
  onSelectPreset: (presetId: string, origin?: ThemeTransitionOrigin) => void;
}

const ThemePresetTile: React.FC<{
  preset: ThemePreset;
  isActive: boolean;
  onSelect: (presetId: string, origin?: ThemeTransitionOrigin) => void;
}> = React.memo(({ preset, isActive, onSelect }) => {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x =
      event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
    const y =
      event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;
    onSelect(preset.id, { x, y });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      data-testid={`theme-preset-${preset.id}`}
      aria-label={`${preset.name}${isActive ? ' (Active)' : ''}`}
      aria-pressed={isActive}
      className="interactive-card group relative flex min-h-[76px] min-w-0 flex-col items-stretch justify-between rounded-[14px] border p-2.5 text-left cursor-pointer"
      style={{
        backgroundColor: 'var(--app-bg)',
        borderColor: isActive ? 'var(--app-accent)' : 'var(--app-border)',
        boxShadow: isActive ? '0 0 0 1px var(--app-accent)' : 'none',
      }}
    >
      <div className="flex h-8 w-full overflow-hidden rounded-[8px] border" style={{ borderColor: preset.border }}>
        <span className="h-full flex-1" style={{ backgroundColor: preset.bg }} />
        <span className="h-full flex-1" style={{ backgroundColor: preset.surface }} />
        <span className="h-full flex-1" style={{ backgroundColor: preset.accent }} />
      </div>

      <div className="mt-2 flex min-w-0 items-center justify-between gap-1.5">
        <span
          className="truncate text-xs font-semibold"
          style={{ color: 'var(--app-text)' }}
        >
          {preset.name}
        </span>
        {isActive && (
          <span
            className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
            style={{
              backgroundColor: 'var(--app-accent)',
              color: 'var(--app-on-accent)',
            }}
          >
            <Check className="h-2.5 w-2.5 stroke-[3]" aria-hidden="true" />
          </span>
        )}
      </div>
    </button>
  );
});

ThemePresetTile.displayName = 'ThemePresetTile';

export const ThemePickerGrid: React.FC<ThemePickerGridProps> = React.memo(({
  activePresetId,
  darkLabel,
  lightLabel,
  onSelectPreset,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <p
          className="mb-2 text-xs font-medium"
          style={{ color: 'var(--app-text-muted)' }}
        >
          {darkLabel}
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {DARK_PRESETS.map((preset) => (
            <ThemePresetTile
              key={preset.id}
              preset={preset}
              isActive={preset.id === activePresetId}
              onSelect={onSelectPreset}
            />
          ))}
        </div>
      </div>

      <div>
        <p
          className="mb-2 text-xs font-medium"
          style={{ color: 'var(--app-text-muted)' }}
        >
          {lightLabel}
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {LIGHT_PRESETS.map((preset) => (
            <ThemePresetTile
              key={preset.id}
              preset={preset}
              isActive={preset.id === activePresetId}
              onSelect={onSelectPreset}
            />
          ))}
        </div>
      </div>
    </div>
  );
});

ThemePickerGrid.displayName = 'ThemePickerGrid';
