import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, Clock, Flame, RefreshCw, Trophy, X, Zap } from 'lucide-react';
import { AvatarConfig, RealLeaguePlayer, RemoteLeaguesDataset, UserProgress } from '../models/types';
import { getStrings, pickText } from '../l10n/strings';
import {
  buildRealWeeklyLeaderboard,
  getTierThresholds,
  getWeekCountdown,
  LEAGUE_ORDER,
  LeaderboardEntry,
} from '../utils/leagueEngine';
import { BottomSheet } from '../components/BottomSheet';
import { LeagueEmblem } from '../components/LeagueEmblem';
import { UserAvatar } from '../components/UserAvatar';
import { CrosshairGridBackdrop } from '../components/CrosshairGridBackdrop';
import { triggerFolderPopFeedback, triggerTapFeedback } from '../services/audioHapticService';

interface CompetitionScreenProps {
  progress: UserProgress;
  leaguesDataset: RemoteLeaguesDataset;
  realPlayers: RealLeaguePlayer[];
  myPlayerId: string;
  isSyncingLeagues?: boolean;
  onRefreshLeagues?: () => void;
  onDismissRolloverBanner?: () => void;
  onJoinLeague: () => void;
}

const RankMedalBadge: React.FC<{ rank: number; isCurrentUser: boolean }> = ({
  rank,
  isCurrentUser,
}) => {
  if (rank >= 1 && rank <= 3) {
    const palette =
      rank === 1
        ? { fill: '#F5C451', stroke: '#B8861A', shine: '#FFF1B8', text: '#2B1B05' }
        : rank === 2
        ? { fill: '#D5DEE8', stroke: '#8897A8', shine: '#F4F7FA', text: '#1B232E' }
        : { fill: '#DC956B', stroke: '#9A5A35', shine: '#F6CFB4', text: '#29150A' };

    return (
      <span
        data-testid={`leaderboard-medal-${rank}`}
        className="flex h-8 w-8 shrink-0 items-center justify-center"
        aria-label={`Rank ${rank}`}
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 2.5L23.5 6.2V13.4C23.5 19.3 19.5 23.6 14 25.6C8.5 23.6 4.5 19.3 4.5 13.4V6.2L14 2.5Z"
            fill={palette.fill}
            stroke={palette.stroke}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7.4 8.2L14 5.6L20.6 8.2"
            stroke={palette.shine}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="14"
            y="18.2"
            textAnchor="middle"
            fill={palette.text}
            fontSize="11.5"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {rank}
          </text>
        </svg>
      </span>
    );
  }

  return (
    <span
      className="flex w-8 shrink-0 items-center justify-center text-sm font-extrabold tabular-nums"
      style={{ color: isCurrentUser ? 'var(--app-accent)' : 'var(--app-text-muted)' }}
    >
      {rank}
    </span>
  );
};

const CompetitorAvatar: React.FC<{
  avatar: AvatarConfig;
  avatarUrl?: string;
  size: number;
  label: string;
}> = ({ avatar, avatarUrl, size, label }) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [avatarUrl]);

  if (avatarUrl && !imgFailed) {
    return (
      <img
        src={avatarUrl}
        alt={label}
        width={size}
        height={size}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="shrink-0 rounded-full border object-cover"
        style={{
          width: size,
          height: size,
          borderColor: 'var(--app-border)',
          backgroundColor: 'var(--app-bg)',
        }}
      />
    );
  }

  return <UserAvatar config={avatar} shape="circle" size={size} label={label} />;
};

export const CompetitionScreen: React.FC<CompetitionScreenProps> = React.memo(({
  progress,
  leaguesDataset,
  realPlayers,
  myPlayerId,
  isSyncingLeagues = false,
  onRefreshLeagues,
  onDismissRolloverBanner,
  onJoinLeague,
}) => {
  const locale = progress.settings.locale;
  const strings = getStrings(locale);
  const soundOn = progress.settings.soundEnabled;
  const hapticsOn = progress.settings.hapticsEnabled;

  const [selectedEntry, setSelectedEntry] = useState<LeaderboardEntry | null>(null);
  const [countdown, setCountdown] = useState(() =>
    getWeekCountdown(new Date(), leaguesDataset.endsAt)
  );

  useEffect(() => {
    setCountdown(getWeekCountdown(new Date(), leaguesDataset.endsAt));
    const id = window.setInterval(() => {
      setCountdown(getWeekCountdown(new Date(), leaguesDataset.endsAt));
    }, 60_000);
    return () => window.clearInterval(id);
  }, [leaguesDataset.endsAt]);

  const currentTier = progress.league.tier;
  const currentTierIndex = LEAGUE_ORDER.indexOf(currentTier);
  const currentTierName = strings.leagueNames[currentTier];

  const { promotionTop, demotionBottom } = useMemo(
    () => getTierThresholds(currentTier, leaguesDataset),
    [currentTier, leaguesDataset]
  );

  const leaderboard = useMemo(
    () =>
      buildRealWeeklyLeaderboard(
        realPlayers,
        myPlayerId,
        currentTier,
        leaguesDataset
      ),
    [realPlayers, myPlayerId, currentTier, leaguesDataset]
  );

  const hasOfficialStandings = leaderboard.length > 0;
  const userInTop15 = useMemo(
    () => leaderboard.some((entry) => entry.isCurrentUser),
    [leaderboard]
  );
  const showOutsideTop15Card =
    hasOfficialStandings && !userInTop15 && progress.league.weeklyXp > 0;

  const formatStreakDays = (days: number): string =>
    typeof strings.leagueProfileStreakDays === 'function'
      ? strings.leagueProfileStreakDays(days)
      : `${days} ${strings.days}`;

  const getRowTapLabel = (name: string): string =>
    typeof strings.leagueRowTapHint === 'function'
      ? strings.leagueRowTapHint(name)
      : name;

  const countdownLabel =
    countdown.days > 0
      ? strings.leagueCountdownDays(countdown.days, countdown.hours)
      : strings.leagueCountdownHours(countdown.hours, countdown.minutes);

  const seasonLabel = pickText(leaguesDataset.seasonTitle, locale);
  const canPromote = currentTier !== 'diamond' && promotionTop > 0;
  const canDemote = currentTier !== 'bronze' && demotionBottom > 0;
  const rolloverBanner = progress.league.pendingRolloverBanner ?? null;

  const formatXp = (xp: number) =>
    xp.toLocaleString(locale === 'id' ? 'id-ID' : 'en-US');

  // First-time League Intro / Join Card
  if (!progress.league.joined) {
    return (
      <div
        data-testid="competition-intro-screen"
        className="relative mx-auto flex min-h-screen w-full max-w-2xl flex-col items-center justify-center px-4 pb-28 pt-8 sm:px-6 sm:pb-32"
      >
        <div className="pointer-events-none fixed inset-0 overflow-hidden opacity-65">
          <CrosshairGridBackdrop showRadialTint />
        </div>

        <div
          className="animate-modal-pop relative z-10 flex w-full flex-col items-center rounded-[28px] border p-7 text-center sm:p-9"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: 'var(--app-border)',
          }}
        >
          {/* Tier Shield Row Preview */}
          <div className="flex max-w-full flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
            {LEAGUE_ORDER.map((tierId, idx) => (
              <div
                key={tierId}
                className="flex items-center justify-center rounded-[14px] border p-1 sm:p-1.5"
                style={{
                  backgroundColor:
                    idx === currentTierIndex ? 'var(--app-accent-soft)' : 'var(--app-bg)',
                  borderColor:
                    idx === currentTierIndex ? 'var(--app-accent)' : 'var(--app-border)',
                }}
              >
                <LeagueEmblem
                  tier={tierId}
                  size={idx === currentTierIndex ? 38 : 26}
                  active={idx === currentTierIndex}
                  locked={idx > currentTierIndex}
                />
              </div>
            ))}
          </div>

          <div
            className="mt-6 flex h-24 w-24 items-center justify-center rounded-[24px] border"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-accent)',
            }}
          >
            <LeagueEmblem tier={currentTier} size={72} label={currentTierName} />
          </div>

          <h1
            className="mt-5 text-2xl font-extrabold tracking-tight"
            style={{ color: 'var(--app-text)', textWrap: 'balance' }}
          >
            {strings.leagueIntroTitle(currentTierName)}
          </h1>

          <p
            className="mt-2.5 max-w-md text-sm leading-relaxed"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {strings.leagueIntroDesc}
          </p>

          <button
            type="button"
            data-testid="competition-join-btn"
            onClick={() => {
              triggerFolderPopFeedback(soundOn, hapticsOn);
              onJoinLeague();
            }}
            className="tactile-btn mt-7 flex min-h-[52px] w-full max-w-xs cursor-pointer items-center justify-center gap-2 rounded-[16px] border px-6 text-sm font-extrabold"
            style={{
              backgroundColor: 'var(--app-accent)',
              borderColor: 'var(--app-accent-depth)',
              color: 'var(--app-on-accent)',
            }}
          >
            <Trophy className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{strings.leagueJoinCta}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      data-testid="competition-leaderboard-screen"
      className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-5 sm:px-6 sm:pb-32 lg:pt-7"
    >
      {/* One-time Weekly Rollover Result Banner */}
      {rolloverBanner && (
        <div
          data-testid="league-rollover-banner"
          className="animate-modal-pop mb-4 flex items-start justify-between gap-3 rounded-[20px] border p-4"
          style={{
            backgroundColor:
              rolloverBanner.outcome === 'promoted'
                ? 'var(--app-success-bg)'
                : rolloverBanner.outcome === 'demoted'
                ? 'var(--app-error-bg)'
                : 'var(--app-surface)',
            borderColor:
              rolloverBanner.outcome === 'promoted'
                ? 'var(--app-success-border)'
                : rolloverBanner.outcome === 'demoted'
                ? 'var(--app-error-border)'
                : 'var(--app-accent)',
            color: 'var(--app-text)',
          }}
        >
          <div className="flex min-w-0 items-start gap-3">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
                color:
                  rolloverBanner.outcome === 'promoted'
                    ? 'var(--app-success)'
                    : rolloverBanner.outcome === 'demoted'
                    ? 'var(--app-error)'
                    : 'var(--app-accent)',
              }}
            >
              {rolloverBanner.outcome === 'promoted' ? (
                <ArrowUp className="h-5 w-5" aria-hidden="true" />
              ) : rolloverBanner.outcome === 'demoted' ? (
                <ArrowDown className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Trophy className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <div className="min-w-0">
              <div className="text-sm font-extrabold leading-snug">
                {rolloverBanner.outcome === 'promoted'
                  ? strings.leagueRolloverPromotedTitle(strings.leagueNames[rolloverBanner.nextTier])
                  : rolloverBanner.outcome === 'demoted'
                  ? strings.leagueRolloverDemotedTitle(strings.leagueNames[rolloverBanner.nextTier])
                  : strings.leagueRolloverStayedTitle(strings.leagueNames[rolloverBanner.nextTier])}
              </div>
              <p
                className="mt-0.5 text-xs leading-relaxed"
                style={{ color: 'var(--app-text-muted)' }}
              >
                {strings.leagueRolloverSummary(
                  rolloverBanner.fromWeekId,
                  rolloverBanner.finalRank,
                  rolloverBanner.previousWeeklyXp
                )}
              </p>
            </div>
          </div>

          {onDismissRolloverBanner && (
            <button
              type="button"
              data-testid="league-rollover-dismiss-btn"
              onClick={() => {
                triggerTapFeedback(soundOn, hapticsOn);
                onDismissRolloverBanner();
              }}
              aria-label={strings.close}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-text)',
              }}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      {/* League Header Card */}
      <header
        className="rounded-[24px] border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--app-surface)',
          borderColor: 'var(--app-border)',
        }}
      >
        {/* 5 League Shields Horizontal Strip */}
        <div
          className="flex max-w-full flex-wrap items-center justify-center gap-1.5 sm:gap-3.5"
          aria-label={strings.leagueScreenTitle}
        >
          {LEAGUE_ORDER.map((tierId, idx) => {
            const isCurrent = idx === currentTierIndex;
            const isLocked = idx > currentTierIndex;
            return (
              <div
                key={tierId}
                title={strings.leagueNames[tierId]}
                className="flex flex-col items-center justify-center rounded-[14px] border p-1.5 transition-transform sm:rounded-[16px] sm:p-2"
                style={{
                  backgroundColor: isCurrent ? 'var(--app-accent-soft)' : 'var(--app-bg)',
                  borderColor: isCurrent ? 'var(--app-accent)' : 'var(--app-border)',
                  transform: isCurrent ? 'scale(1.04)' : 'scale(0.95)',
                }}
              >
                <LeagueEmblem
                  tier={tierId}
                  size={isCurrent ? 40 : 28}
                  active={isCurrent}
                  locked={isLocked}
                  label={strings.leagueNames[tierId]}
                />
              </div>
            );
          })}
        </div>

        {/* Active League Title & Weekly Season Sync Chip */}
        <div className="mt-5 flex flex-col items-center text-center">
          <h1
            className="text-xl font-extrabold tracking-tight sm:text-2xl"
            style={{ color: 'var(--app-text)' }}
          >
            {currentTierName}
          </h1>
          <p
            className="mt-1 text-xs font-medium"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {canPromote
              ? strings.leagueTopNAdvance(promotionTop)
              : strings.leagueDiamondKeepRank}
          </p>

          {/* Subtle Season + Live Countdown + Manual Refresh Chip */}
          <div className="mt-3 flex max-w-full items-center justify-center gap-1.5 sm:gap-2">
            <div
              data-testid="league-sync-chip"
              className="inline-flex min-h-[34px] max-w-full min-w-0 flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 rounded-full border px-2.5 py-1 text-[11px] font-bold tabular-nums sm:gap-2 sm:px-3.5 sm:text-xs"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-text)',
              }}
            >
              <span className="whitespace-nowrap">{seasonLabel}</span>
              <span aria-hidden="true" className="shrink-0" style={{ color: 'var(--app-text-muted)' }}>
                &bull;
              </span>
              <span
                data-testid="league-countdown"
                className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap"
                style={{ color: 'var(--app-accent)' }}
              >
                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{countdownLabel}</span>
              </span>
            </div>

            {onRefreshLeagues && (
              <button
                type="button"
                data-testid="league-refresh-btn"
                disabled={isSyncingLeagues}
                onClick={() => {
                  triggerTapFeedback(soundOn, hapticsOn);
                  onRefreshLeagues();
                }}
                aria-label={strings.leagueRefreshAria}
                title={strings.leagueRefreshAria}
                className="interactive-card flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border disabled:cursor-not-allowed disabled:opacity-60"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text-muted)',
                }}
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isSyncingLeagues ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Weekly Leaderboard (Real Firebase Top 15 Players Only — Zero Bots) */}
      <main className="animate-question-in mt-5 space-y-3" aria-label={currentTierName}>
        {hasOfficialStandings ? (
          <div className="space-y-2">
            {leaderboard.map((entry) => {
              const showPromotionDividerAfter =
                canPromote && entry.rank === promotionTop && leaderboard.length > promotionTop;
              const demotionStartRank = leaderboard.length - demotionBottom + 1;
              const showDemotionDividerBefore =
                canDemote &&
                leaderboard.length > (canPromote ? promotionTop : 0) + demotionBottom &&
                entry.rank === demotionStartRank;

              return (
                <React.Fragment key={entry.id}>
                  {showDemotionDividerBefore && (
                    <div
                      data-testid="league-demotion-divider"
                      className="my-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-[14px] border px-3.5 py-2 text-center text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--app-error-bg)',
                        borderColor: 'var(--app-error-border)',
                        color: 'var(--app-error)',
                      }}
                    >
                      <ArrowDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{strings.leagueDemotionZone}</span>
                      <span className="font-medium opacity-85">
                        ({strings.leagueDemotionHintN(demotionBottom)})
                      </span>
                    </div>
                  )}

                  <button
                    type="button"
                    data-testid={
                      entry.isCurrentUser ? 'leaderboard-user-row' : `leaderboard-row-${entry.rank}`
                    }
                    aria-label={getRowTapLabel(entry.name)}
                    onClick={() => {
                      triggerFolderPopFeedback(soundOn, hapticsOn);
                      setSelectedEntry(entry);
                    }}
                    className="perf-list-item interactive-card flex w-full cursor-pointer items-center justify-between gap-3 rounded-[16px] border px-3 py-2.5 text-left sm:px-4"
                    style={{
                      backgroundColor: entry.isCurrentUser
                        ? 'var(--app-accent-soft)'
                        : 'var(--app-surface)',
                      borderColor: entry.isCurrentUser ? 'var(--app-accent)' : 'var(--app-border)',
                    }}
                  >
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <RankMedalBadge rank={entry.rank} isCurrentUser={entry.isCurrentUser} />

                      <CompetitorAvatar
                        avatar={entry.avatar}
                        avatarUrl={entry.avatarUrl}
                        size={40}
                        label={`${entry.name} avatar`}
                      />

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span
                            className="truncate text-sm font-bold"
                            style={{ color: 'var(--app-text)' }}
                          >
                            {entry.name}
                          </span>
                          {entry.isCurrentUser && (
                            <span
                              className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase"
                              style={{
                                backgroundColor: 'var(--app-accent)',
                                color: 'var(--app-on-accent)',
                              }}
                            >
                              {strings.leagueYouBadge}
                            </span>
                          )}
                        </div>
                        <p
                          className="truncate text-xs"
                          style={{ color: 'var(--app-text-muted)' }}
                        >
                          @{entry.username}
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex shrink-0 items-center gap-1 text-sm font-extrabold tabular-nums whitespace-nowrap"
                      style={{
                        color: entry.isCurrentUser ? 'var(--app-accent)' : 'var(--app-text)',
                      }}
                    >
                      <Zap
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: 'var(--app-accent)' }}
                        aria-hidden="true"
                      />
                      <span>
                        {formatXp(entry.weeklyXp)} {strings.leagueWeeklyXpUnit}
                      </span>
                    </div>
                  </button>

                  {showPromotionDividerAfter && (
                    <div
                      data-testid="league-promotion-divider"
                      className="my-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-[14px] border px-3.5 py-2 text-center text-xs font-bold"
                      style={{
                        backgroundColor: 'var(--app-success-bg)',
                        borderColor: 'var(--app-success-border)',
                        color: 'var(--app-success)',
                      }}
                    >
                      <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{strings.leaguePromotionZone}</span>
                      <span className="font-medium opacity-85">
                        ({strings.leaguePromotionHintN(promotionTop)})
                      </span>
                    </div>
                  )}
                </React.Fragment>
              );
            })}

            {/* Dynamic Promotion Zone footer when fewer than promotionTop real players exist */}
            {canPromote && leaderboard.length <= promotionTop && (
              <div
                data-testid="league-promotion-divider"
                className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-[14px] border px-3.5 py-2 text-center text-xs font-bold"
                style={{
                  backgroundColor: 'var(--app-success-bg)',
                  borderColor: 'var(--app-success-border)',
                  color: 'var(--app-success)',
                }}
              >
                <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{strings.leaguePromotionZone}</span>
                <span className="font-medium opacity-85">
                  ({strings.leaguePromotionHintN(promotionTop)})
                </span>
              </div>
            )}

            {/* Personal Rank Card below Top 15 when user has weekly XP > 0 but ranks outside Top 15 */}
            {showOutsideTop15Card && (
              <div className="pt-2">
                <div
                  className="mb-2.5 flex items-center justify-center gap-2 text-xs font-bold"
                  style={{ color: 'var(--app-text-muted)' }}
                  aria-hidden="true"
                >
                  <span>&bull; &bull; &bull;</span>
                </div>
                <button
                  type="button"
                  data-testid="leaderboard-outside-top15-card"
                  aria-label={getRowTapLabel(progress.profile.displayName.trim() || 'Coder')}
                  onClick={() => {
                    triggerFolderPopFeedback(soundOn, hapticsOn);
                    setSelectedEntry({
                      id: myPlayerId,
                      rank: leaderboard.length + 1,
                      name: progress.profile.displayName.trim() || 'Coder',
                      username: progress.profile.username.trim() || 'coder',
                      avatar: progress.profile.avatar,
                      weeklyXp: progress.league.weeklyXp,
                      streak: progress.streak,
                      isCurrentUser: true,
                      zone: 'safe',
                    });
                  }}
                  className="interactive-card flex w-full cursor-pointer items-center justify-between gap-3 rounded-[16px] border px-3 py-2.5 text-left sm:px-4"
                  style={{
                    backgroundColor: 'var(--app-accent-soft)',
                    borderColor: 'var(--app-accent)',
                  }}
                >
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <span
                      className="flex w-8 shrink-0 items-center justify-center text-xs font-extrabold tabular-nums"
                      style={{ color: 'var(--app-accent)' }}
                    >
                      15+
                    </span>
                    <UserAvatar
                      config={progress.profile.avatar}
                      shape="circle"
                      size={40}
                      label={`${progress.profile.displayName || 'Coder'} avatar`}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <span
                          className="truncate text-sm font-bold"
                          style={{ color: 'var(--app-text)' }}
                        >
                          {progress.profile.displayName.trim() || 'Coder'}
                        </span>
                        <span
                          className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase"
                          style={{
                            backgroundColor: 'var(--app-accent)',
                            color: 'var(--app-on-accent)',
                          }}
                        >
                          {strings.leagueYouBadge}
                        </span>
                      </div>
                      <p
                        className="truncate text-xs"
                        style={{ color: 'var(--app-text-muted)' }}
                      >
                        @{progress.profile.username.trim() || 'coder'}
                      </p>
                    </div>
                  </div>
                  <div
                    className="flex shrink-0 items-center gap-1 text-sm font-extrabold tabular-nums whitespace-nowrap"
                    style={{ color: 'var(--app-accent)' }}
                  >
                    <Zap
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: 'var(--app-accent)' }}
                      aria-hidden="true"
                    />
                    <span>
                      {formatXp(progress.league.weeklyXp)} {strings.leagueWeeklyXpUnit}
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {/* User's Own Real Local Weekly XP Card (Interactive -> Opens Mini Profile Sheet) */}
            <button
              type="button"
              data-testid="league-user-local-card"
              aria-label={getRowTapLabel(progress.profile.displayName.trim() || 'Coder')}
              onClick={() => {
                triggerFolderPopFeedback(soundOn, hapticsOn);
                setSelectedEntry({
                  id: 'current-user-local',
                  rank: 0,
                  name: progress.profile.displayName.trim() || 'Coder',
                  username: progress.profile.username.trim() || 'coder',
                  avatar: progress.profile.avatar,
                  weeklyXp: progress.league.weeklyXp,
                  streak: progress.streak,
                  isCurrentUser: true,
                  zone: 'safe',
                });
              }}
              className="interactive-card flex w-full cursor-pointer items-center justify-between gap-3 rounded-[20px] border p-4 text-left"
              style={{
                backgroundColor: 'var(--app-accent-soft)',
                borderColor: 'var(--app-accent)',
              }}
            >
              <div className="flex min-w-0 items-center gap-3">
                <UserAvatar
                  config={progress.profile.avatar}
                  shape="circle"
                  size={46}
                  label={`${progress.profile.displayName || 'Coder'} avatar`}
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className="truncate text-sm font-extrabold"
                      style={{ color: 'var(--app-text)' }}
                    >
                      {progress.profile.displayName.trim() || 'Coder'}
                    </span>
                    <span
                      className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase"
                      style={{
                        backgroundColor: 'var(--app-accent)',
                        color: 'var(--app-on-accent)',
                      }}
                    >
                      {strings.leagueYouBadge}
                    </span>
                  </div>
                  <p className="truncate text-xs" style={{ color: 'var(--app-text-muted)' }}>
                    @{progress.profile.username.trim() || 'coder'} &bull;{' '}
                    {formatStreakDays(progress.streak)}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <p
                  className="text-[10px] font-bold tracking-wide uppercase"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {strings.leagueProfileWeeklyXp}
                </p>
                <p
                  className="mt-0.5 flex items-center justify-end gap-1 text-base font-extrabold tabular-nums"
                  style={{ color: 'var(--app-accent)' }}
                >
                  <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {formatXp(progress.league.weeklyXp)} {strings.leagueWeeklyXpUnit}
                  </span>
                </p>
              </div>
            </button>

            {/* Honest Official GitHub Standings Empty Status Card */}
            <div
              data-testid="league-empty-github-card"
              className="flex flex-col items-center rounded-[22px] border px-5 py-7 text-center sm:px-7"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div
                className="flex h-12 w-12 items-center justify-center rounded-[16px] border"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-accent)',
                }}
              >
                <Trophy className="h-6 w-6" aria-hidden="true" />
              </div>

              <h2
                className="mt-3.5 text-base font-extrabold"
                style={{ color: 'var(--app-text)' }}
              >
                {strings.leagueOfficialEmptyTitle}
              </h2>

              <p
                className="mt-2 max-w-md text-xs leading-relaxed sm:text-sm"
                style={{ color: 'var(--app-text-muted)' }}
              >
                {strings.leagueOfficialEmptyDesc}
              </p>

              {onRefreshLeagues && (
                <button
                  type="button"
                  data-testid="league-refresh-github-btn"
                  disabled={isSyncingLeagues}
                  onClick={() => {
                    triggerTapFeedback(soundOn, hapticsOn);
                    onRefreshLeagues();
                  }}
                  className="tactile-btn mt-5 inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-5 text-xs font-extrabold disabled:opacity-60 sm:text-sm"
                  style={{
                    backgroundColor: 'var(--app-accent)',
                    borderColor: 'var(--app-accent-depth)',
                    color: 'var(--app-on-accent)',
                  }}
                >
                  <RefreshCw
                    className={`h-4 w-4 shrink-0 ${isSyncingLeagues ? 'animate-spin' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{strings.leagueRefreshFromGitHub}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Lightweight Portaled Competitor Mini Profile Sheet */}
      <BottomSheet
        isOpen={selectedEntry !== null}
        onClose={() => setSelectedEntry(null)}
        closeOnEscape
        testId="league-profile-popover"
        ariaLabelledBy="league-profile-name"
        maxWidthClass="max-w-[440px]"
        zIndexClass="z-40"
      >
        {selectedEntry && (
          <div className="pb-safe px-5 pb-6 pt-2">
            <div className="flex items-center justify-between gap-2 pb-3">
              <span
                className="min-w-0 truncate text-xs font-extrabold tracking-wider uppercase"
                style={{ color: 'var(--app-text-muted)' }}
              >
                {selectedEntry.rank > 0
                  ? `${strings.leagueProfileSheetTitle} • #${selectedEntry.rank}`
                  : strings.leagueProfileSheetTitle}
              </span>
              <button
                type="button"
                data-testid="league-profile-close-btn"
                onClick={() => setSelectedEntry(null)}
                aria-label={strings.close}
                className="interactive-card flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col items-center text-center">
              <CompetitorAvatar
                avatar={selectedEntry.avatar}
                avatarUrl={selectedEntry.avatarUrl}
                size={76}
                label={`${selectedEntry.name} avatar`}
              />

              <div className="mt-3 flex w-full max-w-full min-w-0 items-center justify-center gap-2">
                <h2
                  id="league-profile-name"
                  className="min-w-0 truncate text-lg font-extrabold"
                  style={{ color: 'var(--app-text)' }}
                >
                  {selectedEntry.name}
                </h2>
                {selectedEntry.isCurrentUser && (
                  <span
                    className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase"
                    style={{
                      backgroundColor: 'var(--app-accent)',
                      color: 'var(--app-on-accent)',
                    }}
                  >
                    {strings.leagueYouBadge}
                  </span>
                )}
              </div>

              <p className="mt-0.5 max-w-full truncate text-xs font-semibold" style={{ color: 'var(--app-accent)' }}>
                @{selectedEntry.username}
              </p>

              {/* 3-Column Stats Summary */}
              <div className="mt-5 grid w-full grid-cols-3 gap-2.5">
                <div
                  className="flex min-w-0 flex-col items-center rounded-[16px] border px-2 py-3 sm:px-2.5"
                  style={{
                    backgroundColor: 'var(--app-bg)',
                    borderColor: 'var(--app-border)',
                  }}
                >
                  <LeagueEmblem tier={currentTier} size={22} />
                  <span
                    className="mt-1.5 max-w-full truncate text-[10px] font-bold uppercase"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {strings.leagueProfileLeague}
                  </span>
                  <span className="mt-0.5 max-w-full truncate text-[11px] leading-tight font-extrabold sm:text-xs">
                    {currentTierName}
                  </span>
                </div>

                <div
                  className="flex min-w-0 flex-col items-center rounded-[16px] border px-2 py-3 sm:px-2.5"
                  style={{
                    backgroundColor: 'var(--app-bg)',
                    borderColor: 'var(--app-border)',
                  }}
                >
                  <Zap
                    className="h-5 w-5"
                    style={{ color: 'var(--app-accent)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="mt-1.5 max-w-full truncate text-[10px] font-bold uppercase"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {strings.leagueProfileWeeklyXp}
                  </span>
                  <span className="mt-0.5 max-w-full truncate text-xs font-extrabold tabular-nums">
                    {formatXp(selectedEntry.weeklyXp)} {strings.leagueWeeklyXpUnit}
                  </span>
                </div>

                <div
                  className="flex min-w-0 flex-col items-center rounded-[16px] border px-2 py-3 sm:px-2.5"
                  style={{
                    backgroundColor: 'var(--app-bg)',
                    borderColor: 'var(--app-border)',
                  }}
                >
                  <Flame
                    className="h-5 w-5"
                    style={{ color: 'var(--app-warning)' }}
                    aria-hidden="true"
                  />
                  <span
                    className="mt-1.5 text-[10px] font-bold uppercase"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {strings.leagueProfileStreak}
                  </span>
                  <span className="mt-0.5 text-center text-[11px] leading-tight font-extrabold tabular-nums sm:text-xs">
                    {formatStreakDays(selectedEntry.streak)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  );
});

CompetitionScreen.displayName = 'CompetitionScreen';

export default CompetitionScreen;
