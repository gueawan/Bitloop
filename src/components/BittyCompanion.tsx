import React from 'react';
import { BittyPersonality } from '../models/types';

export type BittyMood =
  | 'idle'
  | 'welcome'
  | 'thinking'
  | 'happy'
  | 'diagnose'
  | 'easterEgg'
  | 'giggle'
  | 'salty'
  | 'blush';

interface BittyCompanionProps {
  mood: BittyMood;
  personality?: BittyPersonality;
  size?: number;
  className?: string;
  label?: string;
  wiggleTrigger?: number;
}

export const BittyCompanion: React.FC<BittyCompanionProps> = React.memo(
  ({
    mood,
    personality = 'normal',
    size = 44,
    className = '',
    label = 'Bitty',
    wiggleTrigger = 0,
  }) => {
    const isEasterEgg =
      mood === 'easterEgg' || mood === 'giggle' || mood === 'salty' || mood === 'blush';

    const animClass = isEasterEgg
      ? 'bitty-happy'
      : mood === 'happy'
      ? 'bitty-happy'
      : mood === 'diagnose'
      ? 'bitty-diagnose'
      : mood === 'thinking'
      ? 'bitty-thinking'
      : mood === 'welcome'
      ? 'bitty-welcome-bob'
      : '';

    const accentColor =
      mood === 'salty' || (mood === 'easterEgg' && personality === 'sinis')
        ? 'var(--app-error)'
        : mood === 'blush' || (mood === 'easterEgg' && personality === 'menggoda')
        ? '#FB7185'
        : mood === 'giggle' || (mood === 'easterEgg' && personality === 'normal')
        ? 'var(--app-success)'
        : mood === 'happy'
        ? 'var(--app-success)'
        : mood === 'diagnose'
        ? 'var(--app-error)'
        : mood === 'thinking'
        ? 'var(--app-warning)'
        : 'var(--app-accent)';

    const isWelcome = mood === 'welcome';

    const renderFace = () => {
      /* === RAPID-TAP EASTER EGG EXPRESSIONS === */
      if (isEasterEgg) {
        const effectiveEgg =
          mood === 'giggle' || mood === 'salty' || mood === 'blush'
            ? mood
            : personality === 'sinis'
            ? 'salty'
            : personality === 'menggoda'
            ? 'blush'
            : 'giggle';

        if (effectiveEgg === 'salty') {
          /* Extra-salty steaming crossed eyes + zigzag gritted scowl */
          return (
            <g className="transition-opacity duration-200">
              <line x1="20.5" y1="25.5" x2="29.5" y2="29" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
              <line x1="43.5" y1="25.5" x2="34.5" y2="29" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
              <path d="M22 30.5L27.5 33L22 35.5" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M42 30.5L36.5 33L42 35.5" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M25.5 40.5L28.5 38.5L31.5 40.5L34.5 38.5L37.5 40.5" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="18.5" y1="24" x2="20" y2="27" stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" />
              <line x1="45.5" y1="24" x2="44" y2="27" stroke={accentColor} strokeWidth="1.8" strokeLinecap="round" />
            </g>
          );
        }

        if (effectiveEgg === 'blush') {
          /* Intense shy blush + flustered >< eyes + cute wavy shy smile */
          return (
            <g className="transition-opacity duration-200">
              <ellipse cx="21" cy="36.8" rx="4" ry="2.2" fill="#FB7185" fillOpacity="0.72" />
              <ellipse cx="43" cy="36.8" rx="4" ry="2.2" fill="#FB7185" fillOpacity="0.72" />
              <path d="M22.5 29.5L27.5 32L22.5 34.5" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M41.5 29.5L36.5 32L41.5 34.5" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M27.5 39C29 41.2 31 41.2 32 39.4C33 41.2 35 41.2 36.5 39" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          );
        }

        /* Normal giggle: joyful ^ ^ squint eyes + big open laugh mouth + sparkle dots */
        return (
          <g className="transition-opacity duration-200">
            <path d="M21.5 32.5C23.2 29.2 26.8 29.2 28.5 32.5" stroke={accentColor} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M35.5 32.5C37.2 29.2 40.8 29.2 42.5 32.5" stroke={accentColor} strokeWidth="2.8" strokeLinecap="round" />
            <path d="M26 37.5H38C37.4 42.2 26.6 42.2 26 37.5Z" fill={accentColor} />
            <circle cx="19.5" cy="26.5" r="1.4" fill={accentColor} />
            <circle cx="44.5" cy="26.5" r="1.4" fill={accentColor} />
          </g>
        );
      }

      /* === SINIS (SARCASTIC) PERSONALITY FACES === */
      if (personality === 'sinis') {
        if (mood === 'diagnose') {
          /* Sharp furrowed angry eyebrows + annoyed shout mouth */
          return (
            <g className="transition-opacity duration-200">
              <line x1="21" y1="26.5" x2="29" y2="30" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
              <line x1="43" y1="26.5" x2="35" y2="30" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="25.5" cy="33" r="2.3" fill={accentColor} />
              <circle cx="38.5" cy="33" r="2.3" fill={accentColor} />
              <path
                d="M26 41C28.5 38.2 35.5 38.2 38 41"
                stroke={accentColor}
                strokeWidth="2.3"
                strokeLinecap="round"
              />
            </g>
          );
        }

        if (mood === 'happy') {
          /* Smug half-lid eyes + cocky tilted smirk */
          return (
            <g className="transition-opacity duration-200">
              <line x1="21" y1="30" x2="29" y2="30" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" />
              <line x1="35" y1="30" x2="43" y2="30" stroke={accentColor} strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="26.2" cy="32.8" r="2.1" fill={accentColor} />
              <circle cx="40.2" cy="32.8" r="2.1" fill={accentColor} />
              <path
                d="M27 39.8C31.5 41.2 35.5 39.5 39 37.2"
                stroke={accentColor}
                strokeWidth="2.3"
                strokeLinecap="round"
              />
            </g>
          );
        }

        if (mood === 'thinking') {
          /* One raised skeptical eyebrow + flat mouth */
          return (
            <g className="transition-opacity duration-200">
              <path d="M21 28.5Q25 26 29 28.5" stroke={accentColor} strokeWidth="2.1" strokeLinecap="round" />
              <line x1="35" y1="29.5" x2="43" y2="29.5" stroke={accentColor} strokeWidth="2.1" strokeLinecap="round" />
              <circle cx="26.5" cy="33" r="2.2" fill={accentColor} />
              <circle cx="40.5" cy="33" r="2.2" fill={accentColor} />
              <line x1="27" y1="39.5" x2="37" y2="39" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" />
            </g>
          );
        }

        /* Idle / Welcome: Annoyed side-eye + unimpressed smirk */
        return (
          <g className="transition-opacity duration-200">
            <line x1="21" y1="29" x2="29" y2="30" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="35" y1="30" x2="43" y2="29" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" />
            <g className={isWelcome ? 'bitty-eye-blink' : undefined}>
              <rect x="24.5" y="31" width="4" height="4.5" rx="1.6" fill={accentColor} />
              <rect x="39" y="31" width="4" height="4.5" rx="1.6" fill={accentColor} />
            </g>
            <path
              d="M27.5 39.8L37 38.4"
              stroke={accentColor}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        );
      }

      /* === MENGGODA (FLIRTY) PERSONALITY FACES === */
      if (personality === 'menggoda') {
        const blush = (
          <>
            <ellipse cx="21.5" cy="37.8" rx="3.1" ry="1.7" fill="#FB7185" fillOpacity="0.52" />
            <ellipse cx="42.5" cy="37.8" rx="3.1" ry="1.7" fill="#FB7185" fillOpacity="0.52" />
          </>
        );

        if (mood === 'diagnose') {
          /* Soft empathetic eyes + cute pout + blush */
          return (
            <g className="transition-opacity duration-200">
              {blush}
              <circle cx="25.5" cy="31.5" r="2.6" fill={accentColor} />
              <circle cx="26.4" cy="30.6" r="0.9" fill="#FFFFFF" />
              <circle cx="38.5" cy="31.5" r="2.6" fill={accentColor} />
              <circle cx="39.4" cy="30.6" r="0.9" fill="#FFFFFF" />
              <path
                d="M29 40.5C30.8 39 33.2 39 35 40.5"
                stroke={accentColor}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
            </g>
          );
        }

        if (mood === 'happy' || isWelcome) {
          /* Playful wink + sparkling eye + blush + sweet flirty smile */
          return (
            <g className="transition-opacity duration-200">
              {blush}
              {/* Sparkling left eye */}
              <circle cx="25.5" cy="31.5" r="2.9" fill={accentColor} />
              <circle cx="26.6" cy="30.3" r="1.1" fill="#FFFFFF" />
              <circle cx="24.5" cy="32.5" r="0.6" fill="#FFFFFF" />
              {/* Playful winking right eye */}
              <path
                d="M35.5 32C37.2 29.8 40.2 29.8 42 32"
                stroke={accentColor}
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              {/* Sweet flirty smile */}
              <path
                d="M27.5 38.8C30 41.8 34.5 41.8 37 38.8"
                stroke={accentColor}
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </g>
          );
        }

        /* Idle / Thinking: Sparkling eyes + blush + soft sweet smile */
        return (
          <g className="transition-opacity duration-200">
            {blush}
            <circle cx="25.5" cy="31.5" r="2.8" fill={accentColor} />
            <circle cx="26.5" cy="30.4" r="1" fill="#FFFFFF" />
            <circle cx="38.5" cy="31.5" r="2.8" fill={accentColor} />
            <circle cx="39.5" cy="30.4" r="1" fill="#FFFFFF" />
            <path
              d="M28 39.2C30.2 41 33.8 41 36 39.2"
              stroke={accentColor}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        );
      }

      /* === NORMAL PERSONALITY FACES === */
      if (mood === 'happy') {
        return (
          <g className="transition-opacity duration-200">
            <path
              d="M22 33C23.5 30.5 26.5 30.5 28 33"
              stroke={accentColor}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M36 33C37.5 30.5 40.5 30.5 42 33"
              stroke={accentColor}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M27 39C29.5 41.5 34.5 41.5 37 39"
              stroke={accentColor}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        );
      }

      if (mood === 'thinking') {
        return (
          <g className="transition-opacity duration-200">
            <circle cx="25" cy="31" r="2.8" fill={accentColor} />
            <circle cx="39" cy="29.5" r="2.8" fill={accentColor} />
            <line
              x1="28"
              y1="39.5"
              x2="37"
              y2="38.5"
              stroke={accentColor}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </g>
        );
      }

      if (mood === 'diagnose') {
        return (
          <g className="transition-opacity duration-200">
            <rect x="22" y="29" width="6" height="4.5" rx="1.5" fill={accentColor} />
            <circle cx="39" cy="31.5" r="3.4" stroke={accentColor} strokeWidth="2.4" />
            <path
              d="M27 40.5C29.5 38.2 34.5 38.2 37 40.5"
              stroke={accentColor}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        );
      }

      return (
        <g className="transition-opacity duration-200">
          <g className={isWelcome ? 'bitty-eye-blink' : undefined}>
            <rect x="22.5" y="29" width="4.5" height="6" rx="2" fill={accentColor} />
            <rect x="37" y="29" width="4.5" height="6" rx="2" fill={accentColor} />
          </g>
          {isWelcome ? (
            <path
              d="M27.5 39.2C29.8 41.4 34.2 41.4 36.5 39.2"
              stroke={accentColor}
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          ) : (
            <line
              x1="28"
              y1="40"
              x2="36"
              y2="40"
              stroke={accentColor}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          )}
        </g>
      );
    };

    return (
      <span
        data-testid={`bitty-${mood}`}
        data-bitty-personality={personality}
        className={`inline-flex shrink-0 items-center justify-center ${animClass} ${className}`}
        role="img"
        aria-label={label}
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Antenna with wiggle on tap or greeting */}
          <g
            key={wiggleTrigger}
            className={wiggleTrigger > 0 ? 'bitty-antenna-wiggle' : undefined}
          >
            <line
              x1="32"
              y1="8"
              x2="32"
              y2="16"
              stroke="var(--app-text-muted)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="32" cy="7" r="4" fill={accentColor} />
          </g>

          {/* Rounded terminal cube body */}
          <rect
            x="10"
            y="16"
            width="44"
            height="38"
            rx="12"
            fill="var(--app-surface-elevated)"
            stroke={accentColor}
            strokeWidth="2.8"
          />

          {/* Inner visor screen */}
          <rect
            x="16"
            y="22"
            width="32"
            height="24"
            rx="7"
            fill="var(--app-code-bg)"
            stroke="var(--app-border)"
            strokeWidth="1.5"
          />

          {renderFace()}

          {/* Subtle foot pads */}
          <rect x="19" y="54" width="8" height="3.5" rx="1.75" fill="var(--app-text-muted)" />
          <rect x="37" y="54" width="8" height="3.5" rx="1.75" fill="var(--app-text-muted)" />
        </svg>
      </span>
    );
  }
);

BittyCompanion.displayName = 'BittyCompanion';
