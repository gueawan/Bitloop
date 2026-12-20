import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import Svg, { Path, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { getStrings } from '../l10n/strings';
import { LeagueTierId, RealLeaguePlayer, UserProgress } from '../models/types';
import {
  fetchRealLeaderboard,
  flushPendingLeagueSync,
  getCurrentLeagueWeekId,
  getOrCreatePlayerId,
  loadPendingLeagueSync,
  syncMyLeagueScore,
} from '../services/leagueService';
import {
  getLeagueTierMeta,
  getWeekCountdown,
  LEAGUE_ORDER,
  parseCompactAvatarId,
  PROMOTION_TOP_COUNT,
} from '../utils/leagueEngine';
import { triggerNativeHaptic } from '../services/audioService';
import { AppText } from '../components/AppText';
import { CrosshairGridBackdrop } from '../components/CrosshairGridBackdrop';
import { LeagueEmblem } from '../components/LeagueEmblem';
import { SlideUpSheet } from '../components/SlideUpSheet';
import { TactilePressable } from '../components/TactileButton';
import { UserAvatar } from '../components/UserAvatar';
import { ClockIcon, CloseIcon, FlameIcon, RefreshIcon, TrophyIcon, ZapIcon } from '../components/Icons';

interface LeagueScreenProps {
  progress: UserProgress;
  onJoinLeague?: () => void;
}

const RankMedalBadge: React.FC<{
  rank: number;
  isMe: boolean;
  accent: string;
  textMuted: string;
}> = React.memo(({ rank, isMe, accent, textMuted }) => {
  if (rank >= 1 && rank <= 3) {
    const palette =
      rank === 1
        ? { fill: '#F5C451', stroke: '#B8861A', shine: '#FFF1B8', text: '#2B1B05' }
        : rank === 2
        ? { fill: '#D5DEE8', stroke: '#8897A8', shine: '#F4F7FA', text: '#1B232E' }
        : { fill: '#DC956B', stroke: '#9A5A35', shine: '#F6CFB4', text: '#29150A' };

    return (
      <View style={styles.medalHost}>
        <Svg width={28} height={28} viewBox="0 0 28 28" fill="none">
          <Path
            d="M14 2.5L23.5 6.2V13.4C23.5 19.3 19.5 23.6 14 25.6C8.5 23.6 4.5 19.3 4.5 13.4V6.2L14 2.5Z"
            fill={palette.fill}
            stroke={palette.stroke}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
          <Path
            d="M7.4 8.2L14 5.6L20.6 8.2"
            stroke={palette.shine}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <SvgText
            x="14"
            y="18.2"
            textAnchor="middle"
            fill={palette.text}
            fontSize="11.5"
            fontWeight="800"
          >
            {rank}
          </SvgText>
        </Svg>
      </View>
    );
  }

  return (
    <View style={styles.medalHost}>
      <AppText
        weight="extraBold"
        tabular
        style={{ fontSize: 13.5, color: isMe ? accent : textMuted }}
      >
        {rank}
      </AppText>
    </View>
  );
});

export const LeagueScreen: React.FC<LeagueScreenProps> = React.memo(({ progress, onJoinLeague }) => {
  const { theme } = useTheme();
  const locale = progress.settings.locale;
  const strings = useMemo(() => getStrings(locale), [locale]);
  const hapticsOn = progress.settings.hapticsEnabled;
  const animOn = progress.settings.animationsEnabled;

  const weekId = useMemo(() => getCurrentLeagueWeekId(), []);
  const tierId: LeagueTierId = progress.league.tier;
  const tierMeta = useMemo(() => getLeagueTierMeta(tierId), [tierId]);
  const currentTierIdx = LEAGUE_ORDER.indexOf(tierId);

  const [countdown, setCountdown] = useState(() => getWeekCountdown(new Date()));
  const [myPlayerId, setMyPlayerId] = useState<string>('');
  const [players, setPlayers] = useState<RealLeaguePlayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isCachedFallback, setIsCachedFallback] = useState(false);
  const [hasPendingSync, setHasPendingSync] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState<{
    player: RealLeaguePlayer;
    rank: number;
    isMe: boolean;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const id = setInterval(() => setCountdown(getWeekCountdown(new Date())), 60_000);
    return () => clearInterval(id);
  }, []);

  const loadLeaderboard = useCallback(
    async (force: boolean) => {
      try {
        const pid = await getOrCreatePlayerId();
        setMyPlayerId(pid);

        if (force) {
          await flushPendingLeagueSync();
          if (progress.league.weeklyXp > 0) {
            await syncMyLeagueScore({
              tierId,
              profile: progress.profile,
              xp: progress.league.weeklyXp,
              streak: progress.streak,
              weekId,
            });
          }
        }

        const res = await fetchRealLeaderboard({ tierId, weekId, force });
        setPlayers(res.players);
        setIsCachedFallback(!res.fetchedFromRemote);
        setErrorMsg(res.error ?? null);

        const pending = await loadPendingLeagueSync();
        setHasPendingSync(Boolean(pending));
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [tierId, weekId, progress.league.weeklyXp, progress.profile, progress.streak]
  );

  useEffect(() => {
    if (progress.league.joined) {
      void loadLeaderboard(false);
    }
  }, [progress.league.joined, loadLeaderboard]);

  const handleRefresh = () => {
    void triggerNativeHaptic('selection', hapticsOn);
    setRefreshing(true);
    void loadLeaderboard(true);
  };

  const countdownLabel =
    countdown.days > 0
      ? strings.leagueCountdownDays(countdown.days, countdown.hours)
      : strings.leagueCountdownHours(countdown.hours, countdown.minutes);

  const currentTierName = strings.leagueNames[tierMeta.id];
  const canPromote = tierId !== 'diamond';

  // First-time League Intro Card (exact 1:1 with CompetitionScreen.tsx)
  if (!progress.league.joined && onJoinLeague) {
    return (
      <View style={styles.introRoot}>
        <CrosshairGridBackdrop opacityMultiplier={0.7} />
        <Animated.View
          entering={animOn ? ZoomIn.duration(240) : undefined}
          style={[styles.introCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
        >
          <View style={styles.shieldsRow}>
            {LEAGUE_ORDER.map((t, idx) => {
              const isCur = idx === currentTierIdx;
              return (
                <View
                  key={t}
                  style={[
                    styles.shieldTile,
                    {
                      backgroundColor: isCur ? theme.accentSoft : theme.bg,
                      borderColor: isCur ? theme.accent : theme.border,
                    },
                  ]}
                >
                  <LeagueEmblem
                    tier={t}
                    size={isCur ? 38 : 26}
                    active={isCur}
                    locked={idx > currentTierIdx}
                  />
                </View>
              );
            })}
          </View>

          <View
            style={[
              styles.introHeroEmblem,
              { backgroundColor: theme.bg, borderColor: theme.accent },
            ]}
          >
            <LeagueEmblem tier={tierId} size={68} active />
          </View>

          <AppText weight="extraBold" style={[styles.introTitle, { color: theme.text }]}>
            {strings.leagueIntroTitle(currentTierName)}
          </AppText>
          <AppText weight="regular" style={[styles.introDesc, { color: theme.textMuted }]}>
            {strings.leagueIntroDesc}
          </AppText>

          <View style={styles.introCtaWrap}>
            <TactilePressable
              onPress={() => {
                void triggerNativeHaptic('levelUp', hapticsOn);
                onJoinLeague();
              }}
              style={[
                styles.joinBtn,
                { backgroundColor: theme.accent, borderColor: theme.accentDepth },
              ]}
            >
              <TrophyIcon size={17} color={theme.onAccent} />
              <AppText weight="extraBold" style={[styles.joinBtnText, { color: theme.onAccent }]}>
                {strings.leagueJoinCta}
              </AppText>
            </TactilePressable>
          </View>
        </Animated.View>
      </View>
    );
  }

  const myIndex = players.findIndex((p) => p.playerId === myPlayerId);
  const promotionCutoff = Math.min(PROMOTION_TOP_COUNT, Math.max(1, Math.floor(players.length / 2)));

  return (
    <ScrollView
      contentContainerStyle={styles.scrollBody}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={handleRefresh}
          tintColor={theme.accent}
          colors={[theme.accent]}
        />
      }
    >
      {/* Centered 5-Shield League Header Card (1:1 CompetitionScreen.tsx, ZERO wrapping) */}
      <View
        style={[
          styles.headerCard,
          { backgroundColor: theme.surface, borderColor: theme.border },
        ]}
      >
        <View style={styles.shieldsRow}>
          {LEAGUE_ORDER.map((t, idx) => {
            const isCurrent = idx === currentTierIdx;
            const isLocked = idx > currentTierIdx;
            return (
              <View
                key={t}
                style={[
                  styles.shieldTile,
                  {
                    backgroundColor: isCurrent ? theme.accentSoft : theme.bg,
                    borderColor: isCurrent ? theme.accent : theme.border,
                    transform: [{ scale: isCurrent ? 1.05 : 0.95 }],
                  },
                ]}
              >
                <LeagueEmblem
                  tier={t}
                  size={isCurrent ? 40 : 28}
                  active={isCurrent}
                  locked={isLocked}
                />
              </View>
            );
          })}
        </View>

        <View style={styles.titleBlock}>
          <AppText weight="extraBold" style={[styles.tierTitle, { color: theme.text }]}>
            {currentTierName}
          </AppText>
          <AppText weight="medium" style={[styles.tierSub, { color: theme.textMuted }]}>
            {canPromote
              ? strings.leagueTopNAdvance(PROMOTION_TOP_COUNT)
              : strings.leagueDiamondKeepRank}
          </AppText>

          {/* Single-line Season + Live Countdown Pill + Circular Refresh Button */}
          <View style={styles.syncRow}>
            <View
              style={[
                styles.seasonChip,
                { backgroundColor: theme.bg, borderColor: theme.border },
              ]}
            >
              <AppText mono weight="semiBold" style={[styles.seasonChipText, { color: theme.text }]} numberOfLines={1}>
                {weekId}
              </AppText>
              <AppText weight="bold" style={{ color: theme.textMuted, fontSize: 11 }}>
                •
              </AppText>
              <View style={styles.countdownInline}>
                <ClockIcon size={13} color={theme.accent} />
                <AppText weight="bold" tabular style={[styles.seasonChipText, { color: theme.accent }]} numberOfLines={1}>
                  {countdownLabel}
                </AppText>
              </View>
            </View>

            <TactilePressable
              onPress={handleRefresh}
              disabled={refreshing}
              accessibilityLabel={strings.leagueRefreshAria}
              style={[
                styles.refreshCircle,
                { backgroundColor: theme.bg, borderColor: theme.border, opacity: refreshing ? 0.6 : 1 },
              ]}
            >
              <RefreshIcon size={15} color={theme.textMuted} />
            </TactilePressable>
          </View>
        </View>
      </View>

      {/* Cache / Pending Sync Banners */}
      {isCachedFallback && errorMsg && (
        <View
          style={[
            styles.banner,
            { backgroundColor: theme.warningBg, borderColor: theme.warningBorder },
          ]}
        >
          <AppText weight="semiBold" style={[styles.bannerText, { color: theme.warning }]}>
            {locale === 'id'
              ? `Menampilkan data cache lokal (${errorMsg}). Tarik ke bawah untuk menyegarkan.`
              : `Showing local cached standings (${errorMsg}). Pull down to refresh.`}
          </AppText>
        </View>
      )}

      {hasPendingSync && (
        <View
          style={[
            styles.banner,
            { backgroundColor: theme.accentSoft, borderColor: theme.accent },
          ]}
        >
          <AppText weight="semiBold" style={[styles.bannerText, { color: theme.accent }]}>
            {locale === 'id'
              ? 'Skor XP terbaru menunggu sinkronisasi otomatis.'
              : 'Latest weekly XP is queued for sync.'}
          </AppText>
        </View>
      )}

      {/* Standings List */}
      {loading ? (
        <View style={styles.loaderWrap}>
          <ActivityIndicator size="large" color={theme.accent} />
        </View>
      ) : players.length === 0 ? (
        <View style={styles.emptyStack}>
          {/* User's own real local weekly XP card */}
          <View
            style={[
              styles.localCard,
              { backgroundColor: theme.accentSoft, borderColor: theme.accent },
            ]}
          >
            <UserAvatar config={progress.profile.avatar} shape="circle" size={44} />
            <View style={styles.flexOne}>
              <View style={styles.nameBadgeRow}>
                <AppText weight="extraBold" style={[styles.playerName, { color: theme.text }]} numberOfLines={1}>
                  {progress.profile.displayName || 'Coder'}
                </AppText>
                <View style={[styles.youPill, { backgroundColor: theme.accent }]}>
                  <AppText weight="extraBold" style={[styles.youPillText, { color: theme.onAccent }]}>
                    {strings.leagueYouBadge.toUpperCase()}
                  </AppText>
                </View>
              </View>
              <AppText weight="regular" style={[styles.playerUser, { color: theme.textMuted }]} numberOfLines={1}>
                @{progress.profile.username || 'coder'}
              </AppText>
            </View>
            <View style={styles.xpInline}>
              <ZapIcon size={14} color={theme.accent} />
              <AppText weight="extraBold" tabular style={[styles.playerXp, { color: theme.accent }]}>
                {progress.league.weeklyXp} XP
              </AppText>
            </View>
          </View>

          <View
            style={[
              styles.emptyCard,
              { backgroundColor: theme.surface, borderColor: theme.border },
            ]}
          >
            <LeagueEmblem tier={tierId} size={50} />
            <AppText weight="extraBold" style={[styles.emptyTitle, { color: theme.text }]}>
              {locale === 'id'
                ? 'Belum ada pemain di liga minggu ini'
                : 'No players on this week leaderboard yet'}
            </AppText>
            <AppText weight="regular" style={[styles.emptySub, { color: theme.textMuted }]}>
              {locale === 'id'
                ? 'Selesaikan 1 pelajaran untuk masuk ke papan peringkat Top 15.'
                : 'Finish 1 lesson to claim your spot on the weekly Top 15 leaderboard.'}
            </AppText>
          </View>
        </View>
      ) : (
        <View style={styles.listWrap}>
          {players.map((player, idx) => {
            const rank = idx + 1;
            const isMe = player.playerId === myPlayerId;
            const showPromoDivider = canPromote && players.length >= 2 && rank === promotionCutoff + 1;

            return (
              <React.Fragment key={player.playerId}>
                {showPromoDivider && (
                  <View
                    style={[
                      styles.promoBanner,
                      { backgroundColor: theme.successBg, borderColor: theme.successBorder },
                    ]}
                  >
                    <AppText weight="bold" style={[styles.promoText, { color: theme.success }]}>
                      {strings.leaguePromotionZone} ({strings.leaguePromotionHintN(promotionCutoff)})
                    </AppText>
                  </View>
                )}

                <Animated.View
                  entering={
                    animOn ? FadeInDown.delay(Math.min(idx * 35, 280)).duration(220) : undefined
                  }
                >
                  <Pressable
                    onPress={() => {
                      setSelectedPlayer({ player, rank, isMe });
                      if (hapticsOn) {
                        queueMicrotask(() => void triggerNativeHaptic('selection', true));
                      }
                    }}
                    style={({ pressed }) => [
                      styles.playerRow,
                      {
                        backgroundColor: isMe ? theme.accentSoft : theme.surface,
                        borderColor: isMe ? theme.accent : theme.border,
                        opacity: pressed ? 0.86 : 1,
                      },
                    ]}
                  >
                  <RankMedalBadge
                    rank={rank}
                    isMe={isMe}
                    accent={theme.accent}
                    textMuted={theme.textMuted}
                  />

                  <UserAvatar
                    config={parseCompactAvatarId(player.avatarId, player.playerId)}
                    shape="circle"
                    size={38}
                  />

                  <View style={styles.flexOne}>
                    <View style={styles.nameBadgeRow}>
                      <AppText weight="bold" style={[styles.playerName, { color: theme.text }]} numberOfLines={1}>
                        {player.name}
                      </AppText>
                      {isMe && (
                        <View style={[styles.youPill, { backgroundColor: theme.accent }]}>
                          <AppText weight="extraBold" style={[styles.youPillText, { color: theme.onAccent }]}>
                            {strings.leagueYouBadge.toUpperCase()}
                          </AppText>
                        </View>
                      )}
                    </View>
                    <AppText weight="regular" style={[styles.playerUser, { color: theme.textMuted }]} numberOfLines={1}>
                      @{player.username}
                      {typeof player.streak === 'number' && player.streak > 0
                        ? ` · ${player.streak}d`
                        : ''}
                    </AppText>
                  </View>

                  <View style={styles.xpInline}>
                    <ZapIcon size={13} color={theme.accent} />
                    <AppText
                      weight="extraBold"
                      tabular
                      style={[styles.playerXp, { color: isMe ? theme.accent : theme.text }]}
                    >
                      {player.xp} XP
                    </AppText>
                  </View>
                  </Pressable>
                </Animated.View>
              </React.Fragment>
            );
          })}

          {myIndex === -1 && progress.league.weeklyXp > 0 && (
            <View
              style={[
                styles.playerRow,
                { backgroundColor: theme.accentSoft, borderColor: theme.accent, marginTop: 8 },
              ]}
            >
              <View style={styles.medalHost}>
                <AppText weight="extraBold" tabular style={{ fontSize: 12, color: theme.accent }}>
                  15+
                </AppText>
              </View>
              <UserAvatar config={progress.profile.avatar} shape="circle" size={38} />
              <View style={styles.flexOne}>
                <View style={styles.nameBadgeRow}>
                  <AppText weight="bold" style={[styles.playerName, { color: theme.text }]} numberOfLines={1}>
                    {progress.profile.displayName}
                  </AppText>
                  <View style={[styles.youPill, { backgroundColor: theme.accent }]}>
                    <AppText weight="extraBold" style={[styles.youPillText, { color: theme.onAccent }]}>
                      {strings.leagueYouBadge.toUpperCase()}
                    </AppText>
                  </View>
                </View>
                <AppText weight="regular" style={[styles.playerUser, { color: theme.textMuted }]} numberOfLines={1}>
                  @{progress.profile.username}
                </AppText>
              </View>
              <View style={styles.xpInline}>
                <ZapIcon size={13} color={theme.accent} />
                <AppText weight="extraBold" tabular style={[styles.playerXp, { color: theme.accent }]}>
                  {progress.league.weeklyXp} XP
                </AppText>
              </View>
            </View>
          )}
        </View>
      )}

      {/* Tappable Competitor Profile SlideUpSheet (1:1 CompetitionScreen.tsx) */}
      <SlideUpSheet
        visible={Boolean(selectedPlayer)}
        onClose={() => setSelectedPlayer(null)}
        animationsEnabled={animOn}
        maxHeightRatio={0.55}
      >
        {selectedPlayer ? (
          <View style={styles.playerSheetBody}>
            <View style={styles.playerSheetHeader}>
              <View style={styles.playerSheetIdentity}>
                <UserAvatar
                  config={parseCompactAvatarId(
                    selectedPlayer.player.avatarId,
                    selectedPlayer.player.playerId
                  )}
                  shape="squircle"
                  size={56}
                />
                <View style={styles.flexOne}>
                  <View style={styles.nameBadgeRow}>
                    <AppText weight="extraBold" style={{ fontSize: 17, color: theme.text }} numberOfLines={1}>
                      {selectedPlayer.player.name}
                    </AppText>
                    {selectedPlayer.isMe && (
                      <View style={[styles.youPill, { backgroundColor: theme.accent }]}>
                        <AppText weight="extraBold" style={[styles.youPillText, { color: theme.onAccent }]}>
                          {strings.leagueYouBadge.toUpperCase()}
                        </AppText>
                      </View>
                    )}
                  </View>
                  <AppText weight="medium" style={{ fontSize: 12.5, color: theme.textMuted }}>
                    @{selectedPlayer.player.username}
                  </AppText>
                </View>
              </View>
              <Pressable
                onPress={() => setSelectedPlayer(null)}
                style={[styles.sheetCloseBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
              >
                <CloseIcon size={18} color={theme.text} />
              </Pressable>
            </View>

            <View style={styles.playerStatsRow}>
              <View style={[styles.playerStatTile, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                <LeagueEmblem tier={tierId} size={22} active />
                <AppText weight="extraBold" tabular style={{ fontSize: 15, color: theme.text }}>
                  #{selectedPlayer.rank}
                </AppText>
                <AppText weight="medium" style={{ fontSize: 11, color: theme.textMuted }}>
                  {currentTierName}
                </AppText>
              </View>

              <View style={[styles.playerStatTile, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                <ZapIcon size={20} color={theme.accent} />
                <AppText weight="extraBold" tabular style={{ fontSize: 15, color: theme.accent }}>
                  {selectedPlayer.player.xp}
                </AppText>
                <AppText weight="medium" style={{ fontSize: 11, color: theme.textMuted }}>
                  {locale === 'id' ? 'XP Minggu Ini' : 'Weekly XP'}
                </AppText>
              </View>

              <View style={[styles.playerStatTile, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                <FlameIcon size={20} color={theme.warning} />
                <AppText weight="extraBold" tabular style={{ fontSize: 15, color: theme.text }}>
                  {selectedPlayer.player.streak ?? 0}d
                </AppText>
                <AppText weight="medium" style={{ fontSize: 11, color: theme.textMuted }}>
                  {strings.streak}
                </AppText>
              </View>
            </View>
          </View>
        ) : null}
      </SlideUpSheet>
    </ScrollView>
  );
});

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  introRoot: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingBottom: 132,
  },
  introCard: {
    borderRadius: 28,
    borderWidth: 1,
    padding: 24,
    alignItems: 'center',
    gap: 14,
  },
  introHeroEmblem: {
    width: 92,
    height: 92,
    borderRadius: 24,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 6,
  },
  introTitle: { fontSize: 22, textAlign: 'center' },
  introDesc: { fontSize: 13.5, lineHeight: 20, textAlign: 'center' },
  introCtaWrap: { width: '100%', marginTop: 6 },
  joinBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderBottomWidth: 3.5,
  },
  joinBtnText: { fontSize: 14.5 },
  scrollBody: { padding: 16, gap: 12, paddingBottom: 132 },
  headerCard: {
    borderRadius: 24,
    borderWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 18,
    gap: 16,
    alignItems: 'center',
  },
  shieldsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  shieldTile: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: { alignItems: 'center', gap: 4, width: '100%' },
  tierTitle: { fontSize: 21, textAlign: 'center' },
  tierSub: { fontSize: 12, textAlign: 'center' },
  syncRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  seasonChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 36,
    paddingHorizontal: 13,
    borderRadius: 999,
    borderWidth: 1,
  },
  seasonChipText: { fontSize: 11.5 },
  countdownInline: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  refreshCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  banner: { borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10 },
  bannerText: { fontSize: 12, lineHeight: 17 },
  loaderWrap: { paddingVertical: 48, alignItems: 'center' },
  emptyStack: { gap: 12 },
  localCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    borderRadius: 18,
    borderWidth: 1,
    padding: 13,
  },
  emptyCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 26,
    alignItems: 'center',
    gap: 10,
  },
  emptyTitle: { fontSize: 15.5, textAlign: 'center' },
  emptySub: { fontSize: 13, lineHeight: 19, textAlign: 'center' },
  listWrap: { gap: 8 },
  promoBanner: {
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'center',
    marginVertical: 4,
  },
  promoText: { fontSize: 12 },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  medalHost: {
    width: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  playerName: { fontSize: 13.5, flexShrink: 1 },
  youPill: {
    borderRadius: 999,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  youPillText: { fontSize: 9.5, letterSpacing: 0.4 },
  playerUser: { fontSize: 11.5, marginTop: 1 },
  xpInline: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  playerXp: { fontSize: 13 },
  playerSheetBody: {
    paddingHorizontal: 20,
    paddingTop: 6,
    paddingBottom: 22,
    gap: 16,
  },
  playerSheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  playerSheetIdentity: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sheetCloseBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playerStatsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  playerStatTile: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    gap: 4,
  },
});
