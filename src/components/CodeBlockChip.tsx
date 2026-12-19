import React, { forwardRef } from 'react';
import { Lock } from 'lucide-react';

interface CodeBlockChipProps {
  label: string;
  fontSizePx: number;
  onClick?: () => void;
  disabled?: boolean;
  selected?: boolean;
  locked?: boolean;
  eliminated?: boolean;
  used?: boolean;
  variant?: 'default' | 'placed';
  ariaLabel?: string;
  testId?: string;
}

export const CodeBlockChip = React.memo(
  forwardRef<HTMLButtonElement, CodeBlockChipProps>(
    (
      {
        label,
        fontSizePx,
        onClick,
        disabled = false,
        selected = false,
        locked = false,
        eliminated = false,
        used = false,
        variant = 'default',
        ariaLabel,
        testId,
      },
      ref
    ) => {
      const isAccent = selected || locked;
      const isMutedSlot = eliminated || used;

      return (
        <button
          ref={ref}
          type="button"
          data-testid={testId}
          data-chip-used={used ? 'true' : 'false'}
          onClick={onClick}
          disabled={disabled || locked || isMutedSlot}
          aria-label={ariaLabel ?? label}
          aria-pressed={selected}
          className="tactile-btn font-code inline-flex min-h-[44px] min-w-[44px] max-w-full items-center justify-center gap-1.5 rounded-[10px] border px-3.5 py-2 text-left font-medium select-none cursor-pointer disabled:cursor-not-allowed"
          style={{
            fontSize: 'var(--code-font-size, 15px)',
            backgroundColor: used
              ? 'var(--app-code-bg)'
              : eliminated
              ? 'var(--app-bg)'
              : isAccent
              ? 'var(--app-accent)'
              : variant === 'placed'
              ? 'var(--app-surface-elevated)'
              : 'var(--app-surface)',
            color: used
              ? 'transparent'
              : eliminated
              ? 'var(--app-text-muted)'
              : isAccent
              ? 'var(--app-on-accent)'
              : 'var(--app-text)',
            borderColor: isMutedSlot
              ? 'var(--app-border)'
              : isAccent
              ? 'var(--app-accent-depth)'
              : 'var(--app-border)',
            borderBottomColor: isMutedSlot
              ? 'var(--app-border)'
              : isAccent
              ? 'var(--app-accent-depth)'
              : 'var(--app-border)',
            borderStyle: used ? 'dashed' : 'solid',
            borderBottomWidth: used ? '1px' : undefined,
            boxShadow: used ? 'inset 0 1px 3px rgba(0, 0, 0, 0.14)' : undefined,
            opacity: eliminated ? 0.38 : used ? 0.65 : 1,
            textDecoration: eliminated ? 'line-through' : 'none',
          }}
        >
          {locked && <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
          <span className="min-w-0 break-words">{label}</span>
        </button>
      );
    }
  )
);

CodeBlockChip.displayName = 'CodeBlockChip';
