import React, { forwardRef, useEffect, useId, useRef, useState } from 'react';

interface FolderIcon3DProps {
  variant: 'courses' | 'syntax';
  size?: number;
  isEjected?: boolean;
  isOpen?: boolean;
  className?: string;
}

type FolderBounceState = 'none' | 'open' | 'close';

/**
 * Layered 3D SVG folder icon whose outer wrapper stays untransformed for
 * accurate FLIP origin measurement while the inner motion group handles
 * tap-launch and close-touchdown spring bounces.
 */
export const FolderIcon3D = React.memo(
  forwardRef<SVGSVGElement, FolderIcon3DProps>(
    ({ variant, size = 54, isEjected, isOpen = false, className = '' }, ref) => {
      const uid = useId().replace(/:/g, '');
      const backGradId = `folder-3d-back-${variant}-${uid}`;
      const frontGradId = `folder-3d-front-${variant}-${uid}`;
      const ejected = isEjected ?? isOpen;

      const prevEjectedRef = useRef(ejected);
      const [bounce, setBounce] = useState<FolderBounceState>('none');

      useEffect(() => {
        if (prevEjectedRef.current === ejected) return;
        prevEjectedRef.current = ejected;
        const nextBounce: FolderBounceState = ejected ? 'open' : 'close';
        setBounce(nextBounce);

        const durationMs = nextBounce === 'open' ? 270 : 250;
        const timer = window.setTimeout(() => {
          setBounce((cur) => (cur === nextBounce ? 'none' : cur));
        }, durationMs);

        return () => window.clearTimeout(timer);
      }, [ejected]);

      const bounceClass =
        bounce === 'open'
          ? 'folder-3d-bounce-open'
          : bounce === 'close'
          ? 'folder-3d-bounce-close'
          : '';

      return (
        <span
          data-folder-ejected={ejected ? 'true' : 'false'}
          data-folder-open={ejected ? 'true' : 'false'}
          data-folder-bounce={bounce}
          className={`folder-3d-wrap inline-flex shrink-0 items-center justify-center ${
            ejected ? 'folder-3d-ejected folder-3d-open' : ''
          } ${className}`}
          style={{ width: size, height: size }}
          aria-hidden="true"
        >
          <span
            onAnimationEnd={() => setBounce('none')}
            className={`folder-3d-motion inline-flex h-full w-full items-center justify-center ${bounceClass}`}
          >
            <svg
              ref={ref}
              width={size}
              height={size}
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="overflow-visible"
            >
              <defs>
                <linearGradient
                  id={backGradId}
                  x1="8"
                  y1="10"
                  x2="54"
                  y2="54"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="var(--app-accent-depth)" />
                  <stop offset="100%" stopColor="var(--app-accent)" stopOpacity="0.72" />
                </linearGradient>
                <linearGradient
                  id={frontGradId}
                  x1="6"
                  y1="22"
                  x2="58"
                  y2="58"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="var(--app-accent)" />
                  <stop offset="100%" stopColor="var(--app-accent-depth)" />
                </linearGradient>
              </defs>

              <ellipse
                cx="32"
                cy="57.5"
                rx="21"
                ry="3.2"
                fill="#000000"
                fillOpacity="0.22"
              />

              <path
                d="M8 17C8 13.7 10.7 11 14 11H24.6C26.5 11 28.3 11.9 29.4 13.5L31.6 16.5H50C53.3 16.5 56 19.2 56 22.5V48C56 51.3 53.3 54 50 54H14C10.7 54 8 51.3 8 48V17Z"
                fill={`url(#${backGradId})`}
                stroke="var(--app-accent-depth)"
                strokeWidth="1.4"
              />

              <g className="folder-3d-sheet">
                <rect
                  x="13"
                  y="17.5"
                  width="38"
                  height="27"
                  rx="4.5"
                  fill="var(--app-paper-bg, #F3EEF0)"
                  stroke="#D8D2D6"
                  strokeWidth="1"
                />
                <line
                  x1="19"
                  y1="23.5"
                  x2="36"
                  y2="23.5"
                  stroke="#C9C1C6"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <line
                  x1="19"
                  y1="28.5"
                  x2="44"
                  y2="28.5"
                  stroke="#DCD5DA"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <line
                  x1="19"
                  y1="33"
                  x2="39"
                  y2="33"
                  stroke="#E4DFE2"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>

              <g className="folder-3d-flap">
                <path
                  d="M6.5 27.5C6.2 24.4 8.6 22 11.7 22H52.3C55.4 22 57.8 24.4 57.5 27.5L55.2 49C54.9 51.9 52.5 54 49.6 54H14.4C11.5 54 9.1 51.9 8.8 49L6.5 27.5Z"
                  fill={`url(#${frontGradId})`}
                  stroke="var(--app-accent-depth)"
                  strokeWidth="1.5"
                />
                <path
                  d="M11.5 24.2H52.5"
                  stroke="#FFFFFF"
                  strokeOpacity="0.34"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {variant === 'courses' ? (
                  <g
                    stroke="var(--app-on-accent)"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M25 34L20.5 38.5L25 43" />
                    <path d="M39 34L43.5 38.5L39 43" />
                    <path d="M34 32.5L30 44.5" />
                  </g>
                ) : (
                  <g
                    stroke="var(--app-on-accent)"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M32 33.5C29.5 32 25.5 31.8 22.5 32.8V44.2C25.5 43.2 29.5 43.4 32 45" />
                    <path d="M32 33.5C34.5 32 38.5 31.8 41.5 32.8V44.2C38.5 43.2 34.5 43.4 32 45" />
                    <line x1="32" y1="33.5" x2="32" y2="45" />
                  </g>
                )}
              </g>
            </svg>
          </span>
        </span>
      );
    }
  )
);

FolderIcon3D.displayName = 'FolderIcon3D';
