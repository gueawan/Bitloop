import React from 'react';
import { AvatarConfig } from '../models/types';
import { AppStrings } from '../l10n/strings';
import { triggerTapFeedback } from '../services/audioHapticService';
import { UserAvatar } from './UserAvatar';

export type BottomNavTab = 'home' | 'learn' | 'competition' | 'account';

interface BottomNavBarProps {
  activeTab: BottomNavTab;
  avatar: AvatarConfig;
  displayName: string;
  hasUnjoinedLeague?: boolean;
  strings: AppStrings;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onSelectTab: (tab: BottomNavTab) => void;
}

const HomeIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    {active ? (
      <path
        d="M3.6 10.6L11.15 4.25C11.64 3.84 12.36 3.84 12.85 4.25L20.4 10.6C20.78 10.92 21 11.39 21 11.89V19.2C21 20.19 20.19 21 19.2 21H15.2C14.65 21 14.2 20.55 14.2 20V15.4C14.2 14.63 13.57 14 12.8 14H11.2C10.43 14 9.8 14.63 9.8 15.4V20C9.8 20.55 9.35 21 8.8 21H4.8C3.81 21 3 20.19 3 19.2V11.89C3 11.39 3.22 10.92 3.6 10.6Z"
        fill="currentColor"
      />
    ) : (
      <path
        d="M4 10.8L11.25 4.65C11.68 4.28 12.32 4.28 12.75 4.65L20 10.8V19C20 19.83 19.33 20.5 18.5 20.5H14.75V15.25C14.75 14.42 14.08 13.75 13.25 13.75H10.75C9.92 13.75 9.25 14.42 9.25 15.25V20.5H5.5C4.67 20.5 4 19.83 4 19V10.8Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    )}
  </svg>
);

const LearnIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    {active ? (
      <>
        <path
          d="M3.5 5.6C3.5 4.72 4.22 4 5.1 4H8.6C10.04 4 11.28 4.9 11.75 6.18V19.6C11.12 18.78 10.08 18.25 8.9 18.25H5.1C4.22 18.25 3.5 17.53 3.5 16.65V5.6Z"
          fill="currentColor"
        />
        <path
          d="M20.5 5.6C20.5 4.72 19.78 4 18.9 4H15.4C13.96 4 12.72 4.9 12.25 6.18V19.6C12.88 18.78 13.92 18.25 15.1 18.25H18.9C19.78 18.25 20.5 17.53 20.5 16.65V5.6Z"
          fill="currentColor"
          fillOpacity="0.82"
        />
      </>
    ) : (
      <>
        <path
          d="M12 6.8C12 5.25 10.75 4 9.2 4H4.8C4.08 4 3.5 4.58 3.5 5.3V17.2C3.5 17.92 4.08 18.5 4.8 18.5H9.4C10.84 18.5 12 19.66 12 21.1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 6.8C12 5.25 13.25 4 14.8 4H19.2C19.92 4 20.5 4.58 20.5 5.3V17.2C20.5 17.92 19.92 18.5 19.2 18.5H14.6C13.16 18.5 12 19.66 12 21.1V6.8Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    )}
  </svg>
);

const CompetitionIcon: React.FC<{ active: boolean }> = ({ active }) => (
  <svg
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className="shrink-0"
  >
    {active ? (
      <>
        <path
          d="M7 4.25C7 3.84 7.34 3.5 7.75 3.5H16.25C16.66 3.5 17 3.84 17 4.25V9.5C17 12.26 14.76 14.5 12 14.5C9.24 14.5 7 12.26 7 9.5V4.25Z"
          fill="currentColor"
        />
        <path
          d="M7 5.5H4.8C4.36 5.5 4 5.86 4 6.3V7.6C4 9.35 5.25 10.8 6.95 11.1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M17 5.5H19.2C19.64 5.5 20 5.86 20 6.3V7.6C20 9.35 18.75 10.8 17.05 11.1"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 14.5V18M8.5 20.25H15.5C15.5 18.87 14.38 17.75 13 17.75H11C9.62 17.75 8.5 18.87 8.5 20.25Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ) : (
      <>
        <path
          d="M7.5 4.25H16.5V9.25C16.5 11.74 14.49 13.75 12 13.75C9.51 13.75 7.5 11.74 7.5 9.25V4.25Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 5.75H5C4.45 5.75 4 6.2 4 6.75V7.75C4 9.48 5.28 10.9 6.96 11.15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M16.5 5.75H19C19.55 5.75 20 6.2 20 6.75V7.75C20 9.48 18.72 10.9 17.04 11.15"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 13.75V17.75M8.5 20.25H15.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M9.5 17.75H14.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </>
    )}
  </svg>
);

export const BottomNavBar: React.FC<BottomNavBarProps> = React.memo(
  ({
    activeTab,
    avatar,
    displayName,
    hasUnjoinedLeague = false,
    strings,
    soundEnabled,
    hapticsEnabled,
    onSelectTab,
  }) => {
    const items: { id: BottomNavTab; label: string }[] = [
      { id: 'home', label: strings.navHome },
      { id: 'learn', label: strings.navLearn },
      { id: 'competition', label: strings.navCompetition },
      { id: 'account', label: strings.navAccount },
    ];

    return (
      <nav
        data-testid="bottom-nav-bar"
        aria-label="Primary Navigation"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-4"
        style={{ paddingBottom: 'var(--app-nav-bottom-pad, max(12px, env(safe-area-inset-bottom, 0px)))' }}
      >
        <div
          data-tour-id="tour-bottom-nav"
          data-testid="bottom-nav-pill"
          className="pointer-events-auto flex items-center gap-1.5 rounded-full px-2.5 py-2 sm:gap-2"
          style={{
            backgroundColor: 'var(--app-nav-bg)',
            border: '1.5px solid var(--app-nav-border)',
            boxShadow: 'var(--app-nav-shadow)',
          }}
        >
          {items.map((item) => {
            const isActive = activeTab === item.id;
            const isAccount = item.id === 'account';

            return (
              <button
                key={item.id}
                type="button"
                data-testid={`bottom-nav-${item.id}`}
                data-tour-id={isAccount ? 'tour-nav-account' : undefined}
                aria-label={item.label}
                title={item.label}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => {
                  if (event.detail > 0) {
                    event.currentTarget.blur();
                  }
                  if (!isActive) {
                    triggerTapFeedback(soundEnabled, hapticsEnabled);
                    onSelectTab(item.id);
                  }
                }}
                className="interactive-card relative flex h-[44px] min-w-[52px] cursor-pointer items-center justify-center rounded-full px-3 transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--app-accent)]"
                style={{
                  backgroundColor: isActive ? 'var(--app-nav-active-bg)' : 'transparent',
                  color: isActive ? 'var(--app-nav-active-fg)' : 'var(--app-nav-inactive)',
                }}
              >
                {item.id === 'home' && <HomeIcon active={isActive} />}
                {item.id === 'learn' && <LearnIcon active={isActive} />}
                {item.id === 'competition' && (
                  <span className="relative flex items-center justify-center">
                    <CompetitionIcon active={isActive} />
                    {hasUnjoinedLeague && !isActive && (
                      <span
                        data-testid="bottom-nav-competition-dot"
                        aria-hidden="true"
                        className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: 'var(--app-accent)',
                          boxShadow: '0 0 0 2px var(--app-nav-bg)',
                        }}
                      />
                    )}
                  </span>
                )}
                {isAccount && (
                  <span
                    data-testid="bottom-nav-avatar-badge"
                    className="flex h-[30px] w-[30px] shrink-0 items-center justify-center overflow-hidden rounded-full"
                    style={{
                      boxShadow: isActive
                        ? '0 0 0 2px var(--app-nav-active-fg)'
                        : '0 0 0 1.5px var(--app-nav-border)',
                    }}
                  >
                    <UserAvatar
                      config={avatar}
                      size={30}
                      shape="circle"
                      hideRing
                      label={displayName || strings.navAccount}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    );
  }
);

BottomNavBar.displayName = 'BottomNavBar';
