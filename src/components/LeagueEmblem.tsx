import React from 'react';
import { LeagueTierId } from '../models/types';

export const LEAGUE_PALETTE: Record<
  LeagueTierId,
  { fill: string; stroke: string; accent: string; inner: string }
> = {
  bronze: {
    fill: '#C87D55',
    stroke: '#8D4E2E',
    accent: '#F1C19E',
    inner: '#61331C',
  },
  silver: {
    fill: '#B6C2CF',
    stroke: '#6D7D8F',
    accent: '#E5ECF4',
    inner: '#3E4B59',
  },
  gold: {
    fill: '#E8B84B',
    stroke: '#9F7416',
    accent: '#FCE49C',
    inner: '#61440A',
  },
  sapphire: {
    fill: '#5CA6F0',
    stroke: '#2560A3',
    accent: '#BFE0FF',
    inner: '#143966',
  },
  diamond: {
    fill: '#6CE0D8',
    stroke: '#1F8786',
    accent: '#CFFAF7',
    inner: '#0F4D4E',
  },
};

interface LeagueEmblemProps {
  tier: LeagueTierId;
  size?: number;
  active?: boolean;
  locked?: boolean;
  label?: string;
}

export const LeagueEmblem: React.FC<LeagueEmblemProps> = React.memo(
  ({ tier, size = 56, active = true, locked = false, label }) => {
    const colors = locked
      ? {
          fill: 'var(--app-surface-elevated)',
          stroke: 'var(--app-border)',
          accent: 'var(--app-border)',
          inner: 'var(--app-text-muted)',
        }
      : LEAGUE_PALETTE[tier];

    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        className="shrink-0"
        style={{ opacity: locked ? 0.52 : active ? 1 : 0.72 }}
      >
        {/* Geometric Crest Shield */}
        <path
          d="M32 5L53 13V30.5C53 44.2 44.2 53.5 32 59C19.8 53.5 11 44.2 11 30.5V13L32 5Z"
          fill={colors.fill}
          stroke={colors.stroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* Crisp inner facet highlight */}
        <path
          d="M32 10.5L47.5 16.5V30.2C47.5 40.8 40.9 48.2 32 52.8V10.5Z"
          fill={colors.accent}
          fillOpacity={locked ? 0.25 : 0.34}
        />

        {/* Tier-specific geometric emblem inside shield */}
        {tier === 'bronze' && (
          <g>
            <polygon
              points="32,20 42,32 32,44 22,32"
              fill={colors.inner}
              fillOpacity="0.82"
            />
            <circle cx="32" cy="32" r="4" fill={colors.accent} />
          </g>
        )}

        {tier === 'silver' && (
          <g>
            <path
              d="M23 36L32 21L41 36H23Z"
              fill={colors.inner}
              fillOpacity="0.82"
              stroke={colors.accent}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect x="27" y="39" width="10" height="3.5" rx="1.75" fill={colors.accent} />
          </g>
        )}

        {tier === 'gold' && (
          <g>
            <path
              d="M21 38L23.5 24L32 30.5L40.5 24L43 38H21Z"
              fill={colors.inner}
              fillOpacity="0.84"
              stroke={colors.accent}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <rect x="23" y="41" width="18" height="3.5" rx="1.75" fill={colors.accent} />
          </g>
        )}

        {tier === 'sapphire' && (
          <g>
            <polygon
              points="32,18 43,27 39,42 25,42 21,27"
              fill={colors.inner}
              fillOpacity="0.84"
              stroke={colors.accent}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <polygon points="32,24 37,31 32,37 27,31" fill={colors.accent} />
          </g>
        )}

        {tier === 'diamond' && (
          <g>
            <polygon
              points="25,21 39,21 45,30 32,45 19,30"
              fill={colors.inner}
              fillOpacity="0.86"
              stroke={colors.accent}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M19 30H45M25 21L29 30L32 45L35 30L39 21"
              stroke={colors.accent}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </g>
        )}
      </svg>
    );
  }
);

LeagueEmblem.displayName = 'LeagueEmblem';
