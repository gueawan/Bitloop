import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Coins,
  Copy,
  Heart,
  KeyRound,
  Lightbulb,
  RotateCcw,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import { UserProgress } from '../models/types';
import { AppStrings } from '../l10n/strings';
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
import {
  hapticError,
  hapticPopMedium,
  triggerIncorrectFeedback,
  triggerRewardRedeemFeedback,
  triggerTapFeedback,
} from '../services/audioHapticService';
import { BottomSheet } from './BottomSheet';

export type ResourceModalMode = 'shop' | 'hearts_depleted' | 'clues_depleted';

interface ResourceShopModalProps {
  isOpen: boolean;
  mode: ResourceModalMode;
  progress: UserProgress;
  strings: AppStrings;
  onExchangeHeart: () => { ok: boolean; reason?: string };
  onExchangeClue: () => { ok: boolean; reason?: string };
  onApplyRedeemReward: (reward: RedeemRewardBundle) => void;
  onStartRefillPractice?: () => void;
  onClose: () => void;
}

const HeartCountdownBadge: React.FC<{
  active: boolean;
  hearts: number;
  maxHearts: number;
  anchorAt: number | null;
  readyLabel: string;
}> = React.memo(({ active, hearts, maxHearts, anchorAt, readyLabel }) => {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!active) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [active]);

  const remainingMs = getRemainingHeartRegenMs(hearts, maxHearts, anchorAt, nowMs);
  return (
    <span
      data-testid="heart-regen-countdown-value"
      className="font-code shrink-0 text-base font-bold tabular-nums"
      style={{ color: 'var(--app-warning)' }}
    >
      {remainingMs > 0 ? formatCountdownMMSS(remainingMs) : readyLabel}
    </span>
  );
});

HeartCountdownBadge.displayName = 'HeartCountdownBadge';

const ClueCountdownBadge: React.FC<{
  active: boolean;
  depletedAt: number | null;
  readyLabel: string;
}> = React.memo(({ active, depletedAt, readyLabel }) => {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (!active || depletedAt === null) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, [active, depletedAt]);

  const remainingMs = getRemainingCooldownMs(depletedAt, nowMs);
  return (
    <span
      data-testid="cooldown-countdown-value"
      className="font-code shrink-0 text-sm font-bold tabular-nums"
      style={{ color: 'var(--app-accent)' }}
    >
      {remainingMs > 0 ? formatCountdownHHMMSS(remainingMs) : readyLabel}
    </span>
  );
});

ClueCountdownBadge.displayName = 'ClueCountdownBadge';

export const ResourceShopModal: React.FC<ResourceShopModalProps> = ({
  isOpen,
  mode,
  progress,
  strings,
  onExchangeHeart,
  onExchangeClue,
  onApplyRedeemReward,
  onStartRefillPractice,
  onClose,
}) => {
  const [codeInput, setCodeInput] = useState('');
  const [isRedeeming, setIsRedeeming] = useState(false);
  const [deviceCode, setDeviceCode] = useState<string>(() => getMyDeviceCode());
  const [copiedDeviceId, setCopiedDeviceId] = useState(false);
  const [feedback, setFeedback] = useState<{
    kind: 'success' | 'error';
    message: string;
  } | null>(null);

  const soundOn = progress.settings.soundEnabled;
  const hapticsOn = progress.settings.hapticsEnabled;

  const isRegeneratingHearts = progress.hearts < progress.maxHearts;

  useEffect(() => {
    if (!isOpen) {
      setFeedback(null);
      setCodeInput('');
      setCopiedDeviceId(false);
      return;
    }
    setDeviceCode(getMyDeviceCode());
    if (mode === 'hearts_depleted' || mode === 'clues_depleted') {
      hapticError(hapticsOn);
    } else {
      hapticPopMedium(hapticsOn);
    }
  }, [isOpen, mode, hapticsOn]);

  const handleCopyDeviceId = async () => {
    triggerTapFeedback(soundOn, hapticsOn);
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(deviceCode);
      } else {
        const ta = document.createElement('textarea');
        ta.value = deviceCode;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedDeviceId(true);
      window.setTimeout(() => setCopiedDeviceId(false), 1800);
    } catch {
      // Ignore clipboard permission denials gracefully
    }
  };

  const isDepletedMode = mode === 'hearts_depleted' || mode === 'clues_depleted';

  const canBuyHeart =
    progress.points >= HEART_POINT_COST && progress.hearts < progress.maxHearts;
  const canBuyClue = progress.points >= CLUE_POINT_COST;

  const primaryNeededCost =
    mode === 'hearts_depleted'
      ? HEART_POINT_COST
      : mode === 'clues_depleted'
      ? CLUE_POINT_COST
      : CLUE_POINT_COST;
  const isPointsInsufficient = progress.points < primaryNeededCost;

  const titleText =
    mode === 'hearts_depleted'
      ? strings.cooldownHeartsTitle
      : mode === 'clues_depleted'
      ? strings.cooldownCluesTitle
      : strings.pointShopTitle;

  const handleBuyHeart = () => {
    const res = onExchangeHeart();
    if (res.ok) {
      triggerRewardRedeemFeedback(soundOn, hapticsOn);
      setFeedback({ kind: 'success', message: strings.exchangeHeartSuccess });
    } else {
      triggerIncorrectFeedback(soundOn, hapticsOn);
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
      triggerRewardRedeemFeedback(soundOn, hapticsOn);
      setFeedback({ kind: 'success', message: strings.exchangeClueSuccess });
    } else {
      triggerIncorrectFeedback(soundOn, hapticsOn);
      setFeedback({ kind: 'error', message: strings.exchangeInsufficientPoints });
    }
  };

  const handleRedeemSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (isRedeeming) return;
    if (!codeInput.trim()) {
      triggerIncorrectFeedback(soundOn, hapticsOn);
      setFeedback({ kind: 'error', message: strings.redeemInvalid });
      return;
    }

    setIsRedeeming(true);
    try {
      const outcome = await redeemCode(codeInput, { deviceCode });
      if (outcome.status === 'success' && outcome.reward) {
        onApplyRedeemReward(outcome.reward);
        triggerRewardRedeemFeedback(soundOn, hapticsOn);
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
        triggerIncorrectFeedback(soundOn, hapticsOn);
        setFeedback({ kind: 'error', message: strings.redeemWrongDevice });
      } else if (outcome.status === 'already_claimed') {
        triggerIncorrectFeedback(soundOn, hapticsOn);
        setFeedback({ kind: 'error', message: strings.redeemAlreadyUsed });
      } else if (outcome.status === 'expired') {
        triggerIncorrectFeedback(soundOn, hapticsOn);
        setFeedback({ kind: 'error', message: strings.redeemExpired });
      } else {
        triggerIncorrectFeedback(soundOn, hapticsOn);
        setFeedback({ kind: 'error', message: strings.redeemInvalid });
      }
    } finally {
      setIsRedeeming(false);
    }
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      testId="resource-shop-modal"
      ariaLabelledBy="resource-shop-title"
      maxWidthClass="max-w-[540px]"
      zIndexClass="z-[45]"
    >
      {/* Header */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b px-5 pb-4 pt-2"
        style={{ borderColor: 'var(--app-border)' }}
      >
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px]"
              style={{
                backgroundColor: isDepletedMode
                  ? 'var(--app-warning-bg)'
                  : 'var(--app-accent-soft)',
                color: isDepletedMode ? 'var(--app-warning)' : 'var(--app-accent)',
              }}
            >
              {mode === 'hearts_depleted' ? (
                <Heart className="h-5 w-5" aria-hidden="true" />
              ) : mode === 'clues_depleted' ? (
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Coins className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <h2
              id="resource-shop-title"
              className="truncate text-lg font-bold"
              style={{ color: 'var(--app-text)' }}
            >
              {titleText}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              triggerTapFeedback(soundOn, hapticsOn);
              onClose();
            }}
            aria-label={strings.close}
            className="interactive-card flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border cursor-pointer"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body (clipped cleanly inside rounded sheet shell) */}
        <div className="pb-safe flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-5">
          {/* Current Inventory Bar */}
          <div className="grid grid-cols-3 gap-2">
            <div
              className="min-w-0 rounded-[12px] border px-2.5 py-2.5 text-center sm:px-3"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div
                className="flex items-center justify-center gap-1 text-[11px] font-medium"
                style={{ color: 'var(--app-text-muted)' }}
              >
                <Coins className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
                <span className="truncate">{strings.points}</span>
              </div>
              <p
                data-testid="shop-points-balance"
                className="mt-1 text-base font-extrabold tabular-nums"
                style={{ color: 'var(--app-accent)' }}
              >
                {progress.points}
              </p>
            </div>

            <div
              className="min-w-0 rounded-[12px] border px-2.5 py-2.5 text-center sm:px-3"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div
                className="flex items-center justify-center gap-1 text-[11px] font-medium"
                style={{ color: 'var(--app-text-muted)' }}
              >
                <Heart className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--app-error)' }} aria-hidden="true" />
                <span className="truncate">{strings.hearts}</span>
              </div>
              <p
                data-testid="shop-hearts-balance"
                className="mt-1 text-base font-extrabold tabular-nums"
                style={{ color: 'var(--app-text)' }}
              >
                {progress.hearts}/{progress.maxHearts}
              </p>
            </div>

            <div
              className="min-w-0 rounded-[12px] border px-2.5 py-2.5 text-center sm:px-3"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div
                className="flex items-center justify-center gap-1 text-[11px] font-medium"
                style={{ color: 'var(--app-text-muted)' }}
              >
                <Lightbulb className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--app-warning)' }} aria-hidden="true" />
                <span className="truncate">{strings.clues}</span>
              </div>
              <p
                data-testid="shop-clues-balance"
                className="mt-1 text-base font-extrabold tabular-nums"
                style={{ color: 'var(--app-text)' }}
              >
                {progress.clues}
              </p>
            </div>
          </div>

          {/* Live 30-Minute Heart Regeneration Card (shown whenever hearts < 5) */}
          {isRegeneratingHearts && (
            <div
              data-testid="heart-regen-timer-card"
              className="rounded-[16px] border p-4"
              style={{
                backgroundColor: 'var(--app-warning-bg)',
                borderColor: 'var(--app-warning-border)',
              }}
            >
              <p
                className="text-xs font-medium leading-relaxed sm:text-sm"
                style={{ color: 'var(--app-text)' }}
              >
                {mode === 'hearts_depleted' ? strings.cooldownBody : strings.heartRegenNote}
              </p>

              <div
                className="mt-2.5 flex items-center justify-between gap-3 rounded-[12px] border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                }}
              >
                <div className="flex min-w-0 items-center gap-2 text-xs font-semibold" style={{ color: 'var(--app-text-muted)' }}>
                  <Clock className="h-4 w-4 shrink-0" style={{ color: 'var(--app-warning)' }} aria-hidden="true" />
                  <span className="min-w-0 break-words">{strings.heartRegenLabel}</span>
                </div>
                <HeartCountdownBadge
                  active={isOpen && isRegeneratingHearts}
                  hearts={progress.hearts}
                  maxHearts={progress.maxHearts}
                  anchorAt={progress.lastHeartRegenAt ?? progress.heartsDepletedAt}
                  readyLabel={strings.cooldownAutoReady}
                />
              </div>
            </div>
          )}

          {/* Free Clue Recharge Card (only when clues are completely depleted) */}
          {progress.clues <= 0 && progress.cluesDepletedAt !== null && (
            <div
              data-testid="cooldown-timer-card"
              className="rounded-[16px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2 text-xs font-semibold" style={{ color: 'var(--app-text-muted)' }}>
                  <Clock className="h-4 w-4 shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
                  <span className="min-w-0 break-words">{strings.cooldownTimerLabel}</span>
                </div>
                <ClueCountdownBadge
                  active={isOpen && progress.clues <= 0 && progress.cluesDepletedAt !== null}
                  depletedAt={progress.cluesDepletedAt}
                  readyLabel={strings.cooldownAutoReady}
                />
              </div>
            </div>
          )}

          {!isDepletedMode && (
            <p className="text-xs leading-relaxed" style={{ color: 'var(--app-text-muted)' }}>
              {strings.pointShopSubtitle}
            </p>
          )}

          {/* Exchange Actions */}
          <div className="space-y-2.5">
            {(mode === 'hearts_depleted' || mode === 'shop') && (
              <button
                type="button"
                onClick={handleBuyHeart}
                disabled={!canBuyHeart}
                data-testid="exchange-heart-btn"
                className="tactile-btn flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-bold cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
                style={{
                  backgroundColor:
                    mode === 'hearts_depleted' ? 'var(--app-accent)' : 'var(--app-bg)',
                  color:
                    mode === 'hearts_depleted' ? 'var(--app-on-accent)' : 'var(--app-text)',
                  borderColor:
                    mode === 'hearts_depleted'
                      ? 'var(--app-accent-depth)'
                      : 'var(--app-border)',
                }}
              >
                <Heart
                  className="h-4 w-4 shrink-0"
                  style={{
                    color:
                      mode === 'hearts_depleted'
                        ? 'var(--app-on-accent)'
                        : 'var(--app-error)',
                  }}
                  aria-hidden="true"
                />
                <span>
                  {progress.hearts >= progress.maxHearts
                    ? strings.exchangeHeartFull
                    : strings.exchangeHeartBtn}
                </span>
              </button>
            )}

            {(mode === 'clues_depleted' || mode === 'shop') && (
              <button
                type="button"
                onClick={handleBuyClue}
                disabled={!canBuyClue}
                data-testid="exchange-clue-btn"
                className="tactile-btn flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-bold cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
                style={{
                  backgroundColor:
                    mode === 'clues_depleted' ? 'var(--app-accent)' : 'var(--app-bg)',
                  color:
                    mode === 'clues_depleted' ? 'var(--app-on-accent)' : 'var(--app-text)',
                  borderColor:
                    mode === 'clues_depleted'
                      ? 'var(--app-accent-depth)'
                      : 'var(--app-border)',
                }}
              >
                <Lightbulb
                  className="h-4 w-4 shrink-0"
                  style={{
                    color:
                      mode === 'clues_depleted'
                        ? 'var(--app-on-accent)'
                        : 'var(--app-warning)',
                  }}
                  aria-hidden="true"
                />
                <span>{strings.exchangeClueBtn}</span>
              </button>
            )}

            {mode === 'hearts_depleted' && onStartRefillPractice && (
              <button
                type="button"
                onClick={() => {
                  triggerTapFeedback(soundOn, hapticsOn);
                  onStartRefillPractice();
                }}
                className="interactive-card flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[14px] border px-4 text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{strings.practiceToRefill}</span>
              </button>
            )}
          </div>

          {/* Feedback Banner */}
          {feedback && (
            <div
              data-testid="shop-feedback-banner"
              role="status"
              aria-live="polite"
              className="animate-combo-pop flex items-start gap-2.5 rounded-[12px] border px-3.5 py-2.5 text-xs font-semibold"
              style={{
                backgroundColor:
                  feedback.kind === 'success'
                    ? 'var(--app-success-bg)'
                    : 'var(--app-error-bg)',
                borderColor:
                  feedback.kind === 'success'
                    ? 'var(--app-success-border)'
                    : 'var(--app-error-border)',
                color:
                  feedback.kind === 'success'
                    ? 'var(--app-success)'
                    : 'var(--app-error)',
              }}
            >
              {feedback.kind === 'success' ? (
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span className="min-w-0 flex-1 break-words">{feedback.message}</span>
            </div>
          )}

          {/* Ask Awan One-Time Redeem Token Section */}
          <div
            className="rounded-[16px] border p-4"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: isPointsInsufficient
                ? 'var(--app-accent)'
                : 'var(--app-border)',
            }}
          >
            <div className="flex items-center gap-2">
              <KeyRound
                className="h-4 w-4 shrink-0"
                style={{ color: 'var(--app-accent)' }}
                aria-hidden="true"
              />
              <p
                className="text-xs font-bold"
                style={{ color: 'var(--app-text)' }}
              >
                {strings.redeemSectionTitle}
              </p>
            </div>

            <p
              className="mt-1.5 text-xs leading-relaxed"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {strings.askAwanHint}
            </p>

            {/* 6-char Crockford Base32 Device ID row with 1-tap Copy */}
            <div
              data-testid="redeem-device-id-row"
              className="mt-3 flex items-center justify-between gap-2 rounded-[12px] border px-3 py-2"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="min-w-0">
                <p
                  className="text-[10px] font-bold tracking-wider uppercase"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {strings.redeemDeviceIdLabel}
                </p>
                <p
                  data-testid="redeem-device-id-value"
                  className="font-code text-sm font-extrabold tracking-widest tabular-nums"
                  style={{ color: 'var(--app-accent)' }}
                >
                  {deviceCode}
                </p>
              </div>
              <button
                type="button"
                data-testid="redeem-copy-device-id-btn"
                onClick={() => void handleCopyDeviceId()}
                className="interactive-card inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] border px-3 text-xs font-bold"
                style={{
                  backgroundColor: copiedDeviceId ? 'var(--app-success-bg)' : 'var(--app-bg)',
                  borderColor: copiedDeviceId ? 'var(--app-success-border)' : 'var(--app-border)',
                  color: copiedDeviceId ? 'var(--app-success)' : 'var(--app-text)',
                }}
              >
                {copiedDeviceId ? (
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {copiedDeviceId ? strings.redeemCopiedDeviceId : strings.redeemCopyDeviceId}
                </span>
              </button>
            </div>

            <form
              onSubmit={(e) => void handleRedeemSubmit(e)}
              className="mt-3 flex flex-col gap-2 sm:flex-row"
            >
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder={strings.redeemPlaceholder}
                aria-label={strings.redeemPlaceholder}
                data-testid="redeem-code-input"
                autoComplete="off"
                spellCheck={false}
                className="font-code min-h-[44px] w-full min-w-0 flex-1 rounded-[12px] border px-3.5 text-sm font-medium uppercase tracking-wide"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              />
              <button
                type="submit"
                disabled={isRedeeming}
                data-testid="redeem-code-submit"
                className="tactile-btn inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-[12px] border px-4 text-sm font-bold cursor-pointer whitespace-nowrap disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--app-accent)',
                  color: 'var(--app-on-accent)',
                  borderColor: 'var(--app-accent-depth)',
                }}
              >
                <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isRedeeming ? strings.redeemChecking : strings.redeemButton}</span>
              </button>
            </form>
          </div>
        </div>
      </BottomSheet>
  );
};
