import React, { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import Svg, { Path, Rect } from 'react-native-svg';
import { AppStrings } from '../l10n/strings';
import { UserProgress } from '../models/types';
import { useTheme } from '../context/ThemeContext';
import { resolveTextFontStyle } from '../theme/typography';
import {
  CLUE_POINT_COST,
  formatCountdownHHMMSS,
  formatCountdownMMSS,
  getRemainingCooldownMs,
  getRemainingHeartRegenMs,
  HEART_POINT_COST,
  RedeemRewardBundle,
} from '../utils/lessonEngine';
import { getMyDeviceCode, redeemCode } from '../services/redeemService';
import { triggerNativeHaptic } from '../services/audioService';
import { AppText } from './AppText';
import { SlideUpSheet } from './SlideUpSheet';
import { TactilePressable } from './TactileButton';
import {
  BulbIcon,
  CheckIcon,
  ClockIcon,
  CloseIcon,
  CoinsIcon,
  HeartIcon,
  RefreshIcon,
} from './Icons';

export type ResourceModalMode = 'shop' | 'hearts_depleted' | 'clues_depleted';

interface ResourceShopSheetProps {
  visible: boolean;
  mode: ResourceModalMode;
  progress: UserProgress;
  strings: AppStrings;
  onExchangeHeart: () => { ok: boolean; reason?: string };
  onExchangeClue: () => { ok: boolean; reason?: string };
  onApplyRedeemReward: (reward: RedeemRewardBundle) => void;
  onStartRefillPractice?: () => void;
  onClose: () => void;
}

const KeyIcon: React.FC<{ size?: number; color: string }> = ({ size = 16, color }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M7.5 15.5a4.5 4.5 0 1 1 3.92-6.7L21 8.8v3.2h-2.5V14H16v-2h-4.58A4.5 4.5 0 0 1 7.5 15.5z"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const CopySmallIcon: React.FC<{ size?: number; color: string }> = ({ size = 14, color }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Rect x="9" y="9" width="13" height="13" rx="2" stroke={color} strokeWidth={2} />
    <Path
      d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
    />
  </Svg>
);

const HeartCountdownBadge: React.FC<{
  active: boolean;
  hearts: number;
  maxHearts: number;
  anchorAt: number | null;
  readyLabel: string;
  color: string;
}> = React.memo(({ active, hearts, maxHearts, anchorAt, readyLabel, color }) => {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!active) return;
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [active]);

  const remainingMs = getRemainingHeartRegenMs(hearts, maxHearts, anchorAt, nowMs);
  return (
    <AppText mono weight="extraBold" tabular style={{ fontSize: 15, color }}>
      {remainingMs > 0 ? formatCountdownMMSS(remainingMs) : readyLabel}
    </AppText>
  );
});

const ClueCountdownBadge: React.FC<{
  active: boolean;
  depletedAt: number | null;
  readyLabel: string;
  color: string;
}> = React.memo(({ active, depletedAt, readyLabel, color }) => {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!active || depletedAt === null) return;
    setNowMs(Date.now());
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [active, depletedAt]);

  const remainingMs = getRemainingCooldownMs(depletedAt, nowMs);
  return (
    <AppText mono weight="extraBold" tabular style={{ fontSize: 14, color }}>
      {remainingMs > 0 ? formatCountdownHHMMSS(remainingMs) : readyLabel}
    </AppText>
  );
});

export const ResourceShopSheet: React.FC<ResourceShopSheetProps> = ({
  visible,
  mode,
  progress,
  strings,
  onExchangeHeart,
  onExchangeClue,
  onApplyRedeemReward,
  onStartRefillPractice,
  onClose,
}) => {
  const { theme, fonts } = useTheme();
  const [codeInput, setCodeInput] = useState('');
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [deviceCode, setDeviceCode] = useState<string>('------');
  const [copiedDeviceId, setCopiedDeviceId] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'error'; message: string } | null>(
    null
  );

  const hapticsOn = progress.settings.hapticsEnabled;
  const isRegeneratingHearts = progress.hearts < progress.maxHearts;
  const isDepletedMode = mode === 'hearts_depleted' || mode === 'clues_depleted';
  const monoInputFont = resolveTextFontStyle(fonts, 'semiBold', true);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!visible) {
      setFeedback(null);
      setCodeInput('');
      setCopiedDeviceId(false);
      return;
    }
    let alive = true;
    void getMyDeviceCode().then((code) => {
      if (alive) setDeviceCode(code);
    });
    if (isDepletedMode) {
      void triggerNativeHaptic('wrong', hapticsOn);
    }
    return () => {
      alive = false;
    };
  }, [visible, isDepletedMode, hapticsOn]);

  const canBuyHeart = progress.points >= HEART_POINT_COST && progress.hearts < progress.maxHearts;
  const canBuyClue = progress.points >= CLUE_POINT_COST;
  const primaryNeededCost = mode === 'hearts_depleted' ? HEART_POINT_COST : CLUE_POINT_COST;
  const isPointsInsufficient = progress.points < primaryNeededCost;

  const titleText =
    mode === 'hearts_depleted'
      ? strings.cooldownHeartsTitle
      : mode === 'clues_depleted'
      ? strings.cooldownCluesTitle
      : strings.pointShopTitle;

  const handleCopyDeviceId = () => {
    // Synchronous 0ms UI update + light haptic + clipboard write (never Share sheet)
    void triggerNativeHaptic('selection', hapticsOn);
    setCopiedDeviceId(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopiedDeviceId(false), 2000);
    void Clipboard.setStringAsync(deviceCode).catch(() => {
      // Ignore clipboard write error gracefully
    });
  };

  const handleBuyHeart = () => {
    const res = onExchangeHeart();
    if (res.ok) {
      void triggerNativeHaptic('levelUp', hapticsOn);
      setFeedback({ kind: 'success', message: strings.exchangeHeartSuccess });
    } else {
      void triggerNativeHaptic('wrong', hapticsOn);
      setFeedback({
        kind: 'error',
        message:
          res.reason === 'already_full'
            ? strings.exchangeHeartFull
            : strings.exchangeInsufficientPoints,
      });
    }
  };

  const handleBuyClue = () => {
    const res = onExchangeClue();
    if (res.ok) {
      void triggerNativeHaptic('levelUp', hapticsOn);
      setFeedback({ kind: 'success', message: strings.exchangeClueSuccess });
    } else {
      void triggerNativeHaptic('wrong', hapticsOn);
      setFeedback({ kind: 'error', message: strings.exchangeInsufficientPoints });
    }
  };

  const handleRedeem = async () => {
    if (isRedeeming) return;
    if (!codeInput.trim()) {
      void triggerNativeHaptic('wrong', hapticsOn);
      setFeedback({ kind: 'error', message: strings.redeemInvalid });
      return;
    }

    setIsRedeeming(true);
    try {
      const outcome = await redeemCode(codeInput, { deviceCode });
      if (outcome.status === 'success' && outcome.reward) {
        onApplyRedeemReward(outcome.reward);
        void triggerNativeHaptic('levelUp', hapticsOn);
        setCodeInput('');
        const rewardParts: string[] = [];
        if (outcome.reward.refillHeartsToMax) {
          rewardParts.push(strings.redeemHeartsFullLabel);
        } else if (outcome.reward.hearts && outcome.reward.hearts > 0) {
          rewardParts.push(`+${outcome.reward.hearts} ${strings.hearts}`);
        }
        if (outcome.reward.clues && outcome.reward.clues > 0) {
          rewardParts.push(`+${outcome.reward.clues} ${strings.clues}`);
        }
        if (outcome.reward.points && outcome.reward.points > 0) {
          rewardParts.push(`+${outcome.reward.points} ${strings.points}`);
        }
        if (outcome.reward.xp && outcome.reward.xp > 0) {
          rewardParts.push(`+${outcome.reward.xp} XP`);
        }
        const summaryText =
          rewardParts.length > 0
            ? strings.redeemSuccessSummary(rewardParts.join(', '), outcome.label)
            : strings.redeemSuccessPoints(0);
        setFeedback({ kind: 'success', message: summaryText });
      } else if (outcome.status === 'wrong_device') {
        void triggerNativeHaptic('wrong', hapticsOn);
        setFeedback({ kind: 'error', message: strings.redeemWrongDevice });
      } else if (outcome.status === 'already_claimed') {
        void triggerNativeHaptic('wrong', hapticsOn);
        setFeedback({ kind: 'error', message: strings.redeemAlreadyUsed });
      } else if (outcome.status === 'expired') {
        void triggerNativeHaptic('wrong', hapticsOn);
        setFeedback({ kind: 'error', message: strings.redeemExpired });
      } else {
        void triggerNativeHaptic('wrong', hapticsOn);
        setFeedback({ kind: 'error', message: strings.redeemInvalid });
      }
    } finally {
      setIsRedeeming(false);
    }
  };

  return (
    <SlideUpSheet
      visible={visible}
      onClose={onClose}
      animationsEnabled={progress.settings.animationsEnabled}
      maxHeightRatio={0.88}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flexShrink: 1 }}
      >
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <View style={styles.headerLeft}>
            <View
              style={[
                styles.headerIconBox,
                { backgroundColor: isDepletedMode ? theme.warningBg : theme.accentSoft },
              ]}
            >
              {mode === 'hearts_depleted' ? (
                <HeartIcon size={20} color={theme.warning} />
              ) : mode === 'clues_depleted' ? (
                <BulbIcon size={20} color={theme.warning} />
              ) : (
                <CoinsIcon size={20} color={theme.accent} />
              )}
            </View>
            <AppText
              weight="extraBold"
              numberOfLines={1}
              style={{ flex: 1, fontSize: 17, color: theme.text }}
            >
              {titleText}
            </AppText>
          </View>

          <Pressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsOn);
              onClose();
            }}
            accessibilityLabel={strings.close}
            style={[
              styles.closeBtn,
              { backgroundColor: theme.bg, borderColor: theme.border },
            ]}
          >
            <CloseIcon size={18} color={theme.text} />
          </Pressable>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollBody}
        >
          {/* 3-Column Current Inventory Bar */}
          <View style={styles.inventoryRow}>
            <View
              style={[
                styles.inventoryCard,
                { backgroundColor: theme.bg, borderColor: theme.border },
              ]}
            >
              <View style={styles.inventoryLabelRow}>
                <CoinsIcon size={13} color={theme.accent} />
                <AppText
                  weight="semiBold"
                  numberOfLines={1}
                  style={{ fontSize: 11, color: theme.textMuted }}
                >
                  {strings.points}
                </AppText>
              </View>
              <AppText
                weight="extraBold"
                tabular
                style={{ fontSize: 17, color: theme.accent, marginTop: 4 }}
              >
                {progress.points}
              </AppText>
            </View>

            <View
              style={[
                styles.inventoryCard,
                { backgroundColor: theme.bg, borderColor: theme.border },
              ]}
            >
              <View style={styles.inventoryLabelRow}>
                <HeartIcon size={13} color={theme.error} filled />
                <AppText
                  weight="semiBold"
                  numberOfLines={1}
                  style={{ fontSize: 11, color: theme.textMuted }}
                >
                  {strings.hearts}
                </AppText>
              </View>
              <AppText
                weight="extraBold"
                tabular
                style={{ fontSize: 17, color: theme.text, marginTop: 4 }}
              >
                {progress.hearts}/{progress.maxHearts}
              </AppText>
            </View>

            <View
              style={[
                styles.inventoryCard,
                { backgroundColor: theme.bg, borderColor: theme.border },
              ]}
            >
              <View style={styles.inventoryLabelRow}>
                <BulbIcon size={13} color={theme.warning} />
                <AppText
                  weight="semiBold"
                  numberOfLines={1}
                  style={{ fontSize: 11, color: theme.textMuted }}
                >
                  {strings.clues}
                </AppText>
              </View>
              <AppText
                weight="extraBold"
                tabular
                style={{ fontSize: 17, color: theme.text, marginTop: 4 }}
              >
                {progress.clues}
              </AppText>
            </View>
          </View>

          {/* Live 30-Minute Heart Regeneration Card */}
          {isRegeneratingHearts && (
            <View
              style={[
                styles.regenCard,
                { backgroundColor: theme.warningBg, borderColor: theme.warningBorder },
              ]}
            >
              <AppText weight="medium" style={{ fontSize: 12.5, lineHeight: 19, color: theme.text }}>
                {mode === 'hearts_depleted' ? strings.cooldownBody : strings.heartRegenNote}
              </AppText>
              <View
                style={[
                  styles.regenTimerRow,
                  { backgroundColor: theme.bg, borderColor: theme.border },
                ]}
              >
                <View style={styles.regenTimerLeft}>
                  <ClockIcon size={15} color={theme.warning} />
                  <AppText
                    weight="semiBold"
                    style={{ flex: 1, fontSize: 12, color: theme.textMuted }}
                  >
                    {strings.heartRegenLabel}
                  </AppText>
                </View>
                <HeartCountdownBadge
                  active={visible && isRegeneratingHearts}
                  hearts={progress.hearts}
                  maxHearts={progress.maxHearts}
                  anchorAt={progress.lastHeartRegenAt ?? progress.heartsDepletedAt}
                  readyLabel={strings.cooldownAutoReady}
                  color={theme.warning}
                />
              </View>
            </View>
          )}

          {/* Free Clue Recharge Card */}
          {progress.clues <= 0 && progress.cluesDepletedAt !== null && (
            <View
              style={[
                styles.regenTimerRow,
                { backgroundColor: theme.bg, borderColor: theme.border, padding: 14 },
              ]}
            >
              <View style={styles.regenTimerLeft}>
                <ClockIcon size={15} color={theme.accent} />
                <AppText weight="semiBold" style={{ flex: 1, fontSize: 12, color: theme.textMuted }}>
                  {strings.cooldownTimerLabel}
                </AppText>
              </View>
              <ClueCountdownBadge
                active={visible && progress.clues <= 0 && progress.cluesDepletedAt !== null}
                depletedAt={progress.cluesDepletedAt}
                readyLabel={strings.cooldownAutoReady}
                color={theme.accent}
              />
            </View>
          )}

          {!isDepletedMode && (
            <AppText style={{ fontSize: 12.5, lineHeight: 18, color: theme.textMuted }}>
              {strings.pointShopSubtitle}
            </AppText>
          )}

          {/* Exchange Actions */}
          <View style={styles.actionsCol}>
            {(mode === 'hearts_depleted' || mode === 'shop') && (
              <TactilePressable
                disabled={!canBuyHeart}
                onPress={handleBuyHeart}
                style={[
                  styles.actionBtn,
                  {
                    backgroundColor: mode === 'hearts_depleted' ? theme.accent : theme.bg,
                    borderColor: mode === 'hearts_depleted' ? theme.accentDepth : theme.border,
                    borderBottomWidth: mode === 'hearts_depleted' ? 3.5 : 2,
                    opacity: canBuyHeart ? 1 : 0.45,
                  },
                ]}
              >
                <HeartIcon
                  size={16}
                  color={mode === 'hearts_depleted' ? theme.onAccent : theme.error}
                  filled
                />
                <AppText
                  weight="extraBold"
                  style={{
                    fontSize: 13.5,
                    color: mode === 'hearts_depleted' ? theme.onAccent : theme.text,
                  }}
                >
                  {progress.hearts >= progress.maxHearts
                    ? strings.exchangeHeartFull
                    : strings.exchangeHeartBtn}
                </AppText>
              </TactilePressable>
            )}

            {(mode === 'clues_depleted' || mode === 'shop') && (
              <TactilePressable
                disabled={!canBuyClue}
                onPress={handleBuyClue}
                style={[
                  styles.actionBtn,
                  {
                    backgroundColor: mode === 'clues_depleted' ? theme.accent : theme.bg,
                    borderColor: mode === 'clues_depleted' ? theme.accentDepth : theme.border,
                    borderBottomWidth: mode === 'clues_depleted' ? 3.5 : 2,
                    opacity: canBuyClue ? 1 : 0.45,
                  },
                ]}
              >
                <BulbIcon
                  size={16}
                  color={mode === 'clues_depleted' ? theme.onAccent : theme.warning}
                />
                <AppText
                  weight="extraBold"
                  style={{
                    fontSize: 13.5,
                    color: mode === 'clues_depleted' ? theme.onAccent : theme.text,
                  }}
                >
                  {strings.exchangeClueBtn}
                </AppText>
              </TactilePressable>
            )}

            {mode === 'hearts_depleted' && onStartRefillPractice && (
              <Pressable
                onPress={() => {
                  void triggerNativeHaptic('tap', hapticsOn);
                  onStartRefillPractice();
                }}
                style={[
                  styles.refillBtn,
                  { backgroundColor: theme.bg, borderColor: theme.border },
                ]}
              >
                <RefreshIcon size={14} color={theme.text} />
                <AppText weight="bold" style={{ fontSize: 12.5, color: theme.text }}>
                  {strings.practiceToRefill}
                </AppText>
              </Pressable>
            )}
          </View>

          {/* Feedback Banner */}
          {feedback && (
            <View
              style={[
                styles.feedbackBanner,
                {
                  backgroundColor:
                    feedback.kind === 'success' ? theme.successBg : theme.errorBg,
                  borderColor:
                    feedback.kind === 'success' ? theme.successBorder : theme.errorBorder,
                },
              ]}
            >
              <AppText
                weight="bold"
                style={{
                  fontSize: 12.5,
                  lineHeight: 18,
                  color: feedback.kind === 'success' ? theme.success : theme.error,
                }}
              >
                {feedback.message}
              </AppText>
            </View>
          )}

          {/* Redeem Code Section */}
          <View
            style={[
              styles.redeemBox,
              {
                backgroundColor: theme.bg,
                borderColor: isPointsInsufficient ? theme.accent : theme.border,
              },
            ]}
          >
            <View style={styles.redeemHeader}>
              <KeyIcon size={16} color={theme.accent} />
              <AppText weight="extraBold" style={{ fontSize: 13, color: theme.text }}>
                {strings.redeemSectionTitle}
              </AppText>
            </View>

            <AppText
              style={{ fontSize: 12, lineHeight: 17, color: theme.textMuted, marginTop: 6 }}
            >
              {strings.askAwanHint}
            </AppText>

            {/* 6-char Device ID row */}
            <View
              style={[
                styles.deviceRow,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <View style={{ flex: 1 }}>
                <AppText
                  weight="bold"
                  style={{
                    fontSize: 10,
                    letterSpacing: 0.7,
                    textTransform: 'uppercase',
                    color: theme.textMuted,
                  }}
                >
                  {strings.redeemDeviceIdLabel}
                </AppText>
                <AppText
                  mono
                  weight="extraBold"
                  selectable
                  style={{ fontSize: 15, letterSpacing: 2, color: theme.accent, marginTop: 2 }}
                >
                  {deviceCode}
                </AppText>
              </View>

              <Pressable
                onPress={handleCopyDeviceId}
                style={[
                  styles.copyBtn,
                  {
                    backgroundColor: copiedDeviceId ? theme.successBg : theme.bg,
                    borderColor: copiedDeviceId ? theme.successBorder : theme.border,
                  },
                ]}
              >
                {copiedDeviceId ? (
                  <CheckIcon size={14} color={theme.success} />
                ) : (
                  <CopySmallIcon size={14} color={theme.text} />
                )}
                <AppText
                  weight="bold"
                  style={{
                    fontSize: 12,
                    color: copiedDeviceId ? theme.success : theme.text,
                  }}
                >
                  {copiedDeviceId ? strings.redeemCopiedDeviceId : strings.redeemCopyDeviceId}
                </AppText>
              </Pressable>
            </View>

            {/* Token Input + Redeem Button */}
            <View style={styles.redeemForm}>
              <TextInput
                value={codeInput}
                onChangeText={setCodeInput}
                placeholder={strings.redeemPlaceholder}
                placeholderTextColor={theme.textMuted}
                autoCapitalize="characters"
                autoCorrect={false}
                maxFontSizeMultiplier={1.15}
                style={[
                  styles.redeemInput,
                  monoInputFont,
                  {
                    backgroundColor: theme.surface,
                    borderColor: theme.border,
                    color: theme.text,
                  },
                ]}
              />
              <TactilePressable
                disabled={isRedeeming}
                onPress={() => void handleRedeem()}
                style={[
                  styles.actionBtn,
                  {
                    backgroundColor: theme.accent,
                    borderColor: theme.accentDepth,
                    borderBottomWidth: 3.5,
                    opacity: isRedeeming ? 0.55 : 1,
                  },
                ]}
              >
                <AppText weight="extraBold" style={{ fontSize: 13.5, color: theme.onAccent }}>
                  {isRedeeming ? strings.redeemChecking : strings.redeemButton}
                </AppText>
              </TactilePressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SlideUpSheet>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerIconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    gap: 14,
  },
  inventoryRow: {
    flexDirection: 'row',
    gap: 8,
  },
  inventoryCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  inventoryLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  regenCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  regenTimerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  regenTimerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionsCol: {
    gap: 10,
  },
  actionBtn: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  refillBtn: {
    minHeight: 44,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  feedbackBanner: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  redeemBox: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
  redeemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  deviceRow: {
    marginTop: 12,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  copyBtn: {
    minHeight: 38,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  redeemForm: {
    marginTop: 12,
    gap: 10,
  },
  redeemInput: {
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 13.5,
    letterSpacing: 1,
  },
});
