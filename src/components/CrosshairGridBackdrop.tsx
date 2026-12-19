import React, { useId } from 'react';

interface CrosshairGridBackdropProps {
  className?: string;
  showRadialTint?: boolean;
}

export const CrosshairGridBackdrop: React.FC<CrosshairGridBackdropProps> = React.memo(
  ({ className = '', showRadialTint = false }) => {
    const patternId = useId().replace(/:/g, '');

    return (
      <div
        data-testid="crosshair-grid-backdrop"
        className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
        style={{
          maskImage: 'radial-gradient(circle, black 44%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(circle, black 44%, transparent 82%)',
          contain: 'paint',
        }}
        aria-hidden="true"
      >
        {/* Subtle sculpted accent radial tint in Light Mode behind focal emblem */}
        {showRadialTint && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, var(--app-emblem-radial, transparent) 0%, transparent 70%)',
            }}
          />
        )}

        {/* Fine grid lines + center dots */}
        <svg
          className="absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            color: 'var(--app-text)',
            opacity: 'var(--app-grid-opacity, 0.15)',
          }}
        >
          <defs>
            <pattern
              id={`grid-lines-${patternId}`}
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
              <circle cx="20" cy="20" r="1.25" fill="currentColor" fillOpacity="0.85" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-lines-${patternId})`} />
        </svg>

        {/* Crisp + crosshairs at major intersections with dedicated higher adaptive opacity */}
        <svg
          className="absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            color: 'color-mix(in srgb, var(--app-text) 78%, var(--app-accent) 22%)',
            opacity: 'var(--app-crosshair-opacity, 0.28)',
          }}
        >
          <defs>
            <pattern
              id={`grid-cross-${patternId}`}
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 -4.5 V 4.5 M -4.5 0 H 4.5 M 40 -4.5 V 4.5 M 35.5 0 H 44.5 M 0 35.5 V 44.5 M -4.5 40 H 4.5 M 40 35.5 V 44.5 M 35.5 40 H 44.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#grid-cross-${patternId})`} />
        </svg>
      </div>
    );
  }
);

CrosshairGridBackdrop.displayName = 'CrosshairGridBackdrop';
