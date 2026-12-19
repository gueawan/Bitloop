import React, { useId } from 'react';

interface BitloopLogoProps {
  size?: 'sm' | 'md' | 'lg' | number;
  variant?: 'tile' | 'glyph';
  className?: string;
}

function resolvePixelSize(size: BitloopLogoProps['size']): number {
  if (typeof size === 'number') return size;
  if (size === 'sm') return 42;
  if (size === 'lg') return 84;
  return 54;
}

/**
 * Tactile 3D layered inline SVG Bitloop app icon ({ >_ }).
 * - Unique gradient IDs via React useId() so multiple instances never collide.
 * - Adapts automatically to every Dark & Light Material 3 theme preset via CSS variables.
 * - Stands cleanly as a standalone 3D tile (zero outer box wrapper) with tactile press physics.
 */
export const BitloopLogo: React.FC<BitloopLogoProps> = React.memo(
  ({ size = 'md', variant = 'tile', className = '' }) => {
    const uid = useId().replace(/:/g, '');
    const faceGradId = `bitloop-3d-face-${uid}`;
    const sheenGradId = `bitloop-3d-sheen-${uid}`;
    const px = resolvePixelSize(size);

    if (variant === 'glyph') {
      const glyphHeight = Math.round(px * 0.72);
      return (
        <span
          data-testid="bitloop-logo-glyph"
          className={`bitloop-logo-3d inline-flex shrink-0 items-center justify-center select-none ${className}`}
          aria-hidden="true"
        >
          <svg
            viewBox="12 17 56 40"
            width={px}
            height={glyphHeight}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <linearGradient
                id={faceGradId}
                x1="16"
                y1="18"
                x2="64"
                y2="54"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="var(--app-accent)" />
                <stop offset="100%" stopColor="var(--app-accent-depth)" />
              </linearGradient>
            </defs>
            <g transform="translate(0, 2)" opacity="0.22">
              <path
                d="M27 23C22 23 22 28 22 33C22 36 18.5 37 18.5 37C18.5 37 22 38 22 41C22 46 22 51 27 51"
                stroke="var(--app-accent-depth)"
                strokeWidth="5.4"
                strokeLinecap="round"
              />
              <path
                d="M53 23C58 23 58 28 58 33C58 36 61.5 37 61.5 37C61.5 37 58 38 58 41C58 46 58 51 53 51"
                stroke="var(--app-accent-depth)"
                strokeWidth="5.4"
                strokeLinecap="round"
              />
              <path
                d="M31 31L37.5 37L31 43"
                stroke="var(--app-accent-depth)"
                strokeWidth="5.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M40.5 43H48.5"
                stroke="var(--app-accent-depth)"
                strokeWidth="5.4"
                strokeLinecap="round"
                className="bitloop-cursor-blink"
              />
            </g>
            <g>
              <path
                d="M27 23C22 23 22 28 22 33C22 36 18.5 37 18.5 37C18.5 37 22 38 22 41C22 46 22 51 27 51"
                stroke={`url(#${faceGradId})`}
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              <path
                d="M53 23C58 23 58 28 58 33C58 36 61.5 37 61.5 37C61.5 37 58 38 58 41C58 46 58 51 53 51"
                stroke={`url(#${faceGradId})`}
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              <path
                d="M31 31L37.5 37L31 43"
                stroke="var(--app-text)"
                strokeWidth="5.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                data-testid="bitloop-logo-cursor"
                d="M40.5 43H48.5"
                stroke="var(--app-accent)"
                strokeWidth="5.2"
                strokeLinecap="round"
                className="bitloop-cursor-blink"
              />
            </g>
          </svg>
        </span>
      );
    }

    return (
      <span
        data-testid="bitloop-logo-3d"
        className={`bitloop-logo-3d inline-flex shrink-0 items-center justify-center select-none ${className}`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 80 80"
          width={px}
          height={px}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={faceGradId}
              x1="12"
              y1="8"
              x2="68"
              y2="68"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="var(--app-accent)" />
              <stop offset="100%" stopColor="var(--app-accent-depth)" />
            </linearGradient>
            <linearGradient
              id={sheenGradId}
              x1="16"
              y1="10"
              x2="54"
              y2="48"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
              <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="40" cy="72" rx="26" ry="4.5" fill="#000000" fillOpacity="0.22" />
          <rect x="8" y="14" width="64" height="58" rx="18" fill="var(--app-accent-depth)" />
          <rect x="8" y="8" width="64" height="58" rx="18" fill={`url(#${faceGradId})`} />
          <rect
            x="9.5"
            y="9.5"
            width="61"
            height="55"
            rx="16.5"
            stroke="#FFFFFF"
            strokeOpacity="0.34"
            strokeWidth="1.5"
          />
          <rect x="8" y="8" width="64" height="58" rx="18" fill={`url(#${sheenGradId})`} />
          <g transform="translate(0, 2.2)" opacity="0.22">
            <path
              d="M27 23C22 23 22 28 22 33C22 36 18.5 37 18.5 37C18.5 37 22 38 22 41C22 46 22 51 27 51"
              stroke="#000000"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <path
              d="M53 23C58 23 58 28 58 33C58 36 61.5 37 61.5 37C61.5 37 58 38 58 41C58 46 58 51 53 51"
              stroke="#000000"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <path
              d="M31 31L37.5 37L31 43"
              stroke="#000000"
              strokeWidth="4.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M40.5 43H48.5"
              stroke="#000000"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
          </g>
          <g>
            <path
              d="M27 23C22 23 22 28 22 33C22 36 18.5 37 18.5 37C18.5 37 22 38 22 41C22 46 22 51 27 51"
              stroke="var(--app-on-accent)"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <path
              d="M53 23C58 23 58 28 58 33C58 36 61.5 37 61.5 37C61.5 37 58 38 58 41C58 46 58 51 53 51"
              stroke="var(--app-on-accent)"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
            <path
              d="M31 31L37.5 37L31 43"
              stroke="var(--app-on-accent)"
              strokeWidth="4.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M40.5 43H48.5"
              stroke="var(--app-on-accent)"
              strokeWidth="4.8"
              strokeLinecap="round"
            />
          </g>
        </svg>
      </span>
    );
  }
);

BitloopLogo.displayName = 'BitloopLogo';
