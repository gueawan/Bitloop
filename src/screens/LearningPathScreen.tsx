import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Coins,
  Crown,
  Heart,
  HeartCrack,
  Layers,
  Lock,
  Play,
  RotateCcw,
  Star,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import {
  AppLocale,
  BittyPersonality,
  CheatSheet,
  Course,
  Lesson,
  Unit,
  UserProgress,
} from '../models/types';
import { AppStrings, getStrings, pickText } from '../l10n/strings';
import {
  BONUS_CHEST_POINTS,
  getLessonBasePointReward,
  getLessonCompletedParts,
  getLessonNodeStatus,
  getLessonTotalParts,
  getNextLessonPartNumber,
  getUnitProgress,
  isUnitChestUnlocked,
  LessonNodeStatus,
} from '../utils/lessonEngine';
import { pickNextBittyLine } from '../utils/bittyDialogue';
import {
  triggerBittyEasterEggFeedback,
  triggerBittyPokeFeedback,
  triggerComboMilestoneFeedback,
  triggerFolderPopFeedback,
  triggerRingFillFeedback,
  triggerTapFeedback,
} from '../services/audioHapticService';
import { BittyCompanion } from '../components/BittyCompanion';
import { CrosshairGridBackdrop } from '../components/CrosshairGridBackdrop';
import { acquireBodyScrollLock } from '../utils/scrollLock';

interface LearningPathScreenProps {
  course: Course;
  progress: UserProgress;
  justAdvancedLessonId?: string | null;
  onBack: () => void;
  onOpenCheatSheet: (cheatSheet: CheatSheet) => void;
  onOpenPointShop: () => void;
  onOpenHeartsDepleted: (unit: Unit, lesson: Lesson) => void;
  onClaimUnitChest: (unitId: string) => boolean;
  onStartLesson: (unit: Unit, lesson: Lesson, partNumber: number) => void;
  onStartRefillPractice: (unit: Unit, lesson: Lesson) => void;
}

// 6 items per unit: Lesson 1, Lesson 2, Bonus Chest, Lesson 3, Lesson 4 (Code Lab), Lesson 5 (Checkpoint/Boss)
// Smooth S-curve X offsets (px from horizontal center), safe even on 360px mobile viewports
const S_CURVE_EVEN = [0, -48, -58, -14, 46, 0];
const S_CURVE_ODD = [0, 48, 58, 14, -46, 0];

interface UnitBannerProps {
  unit: Unit;
  unitIdx: number;
  completedCount: number;
  totalCount: number;
  locale: AppLocale;
  strings: AppStrings;
  onOpenCheatSheet: (cheatSheet: CheatSheet) => void;
}

const UnitBanner: React.FC<UnitBannerProps> = React.memo(
  ({ unit, unitIdx, completedCount, totalCount, locale, strings, onOpenCheatSheet }) => {
    const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    return (
      <div
        data-testid={`unit-banner-${unit.id}`}
        className="overflow-hidden rounded-[20px] border border-b-4"
        style={{
          backgroundColor: 'var(--app-accent)',
          borderColor: 'var(--app-accent-depth)',
          color: 'var(--app-on-accent)',
        }}
      >
        <div className="flex items-stretch justify-between gap-2 p-4 sm:p-5">
          {/* Left: Unit Eyebrow, Title & Compact Progress */}
          <div className="min-w-0 flex-1 pr-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold tracking-widest uppercase opacity-80">
                {strings.unitLabel(unitIdx + 1)}
              </span>
              <span
                className="rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums"
                style={{ backgroundColor: 'var(--app-accent-badge-bg)' }}
              >
                {completedCount}/{totalCount}
              </span>
            </div>
            <h2
              id={`unit-${unit.id}`}
              className="mt-1 text-lg font-extrabold leading-snug tracking-tight sm:text-xl"
            >
              {pickText(unit.title, locale)}
            </h2>
            <p className="mt-0.5 line-clamp-1 text-xs font-medium opacity-85">
              {pickText(unit.description, locale)}
            </p>
          </div>

          {/* Crisp Vertical Divider */}
          <div
            aria-hidden="true"
            className="my-1 w-px shrink-0 self-stretch opacity-25"
            style={{ backgroundColor: 'currentColor' }}
          />

          {/* Right: Dedicated Cheat Sheet Book Icon Button */}
          <div className="flex shrink-0 items-center pl-1">
            <button
              type="button"
              onClick={() => onOpenCheatSheet(unit.cheatSheet)}
              data-testid={`unit-cheatsheet-btn-${unit.id}`}
              aria-label={`${strings.openCheatSheet} - ${strings.unitLabel(unitIdx + 1)}`}
              className="interactive-card group flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-3 text-xs font-bold whitespace-nowrap"
              style={{
                backgroundColor: 'var(--app-accent-badge-bg)',
                borderColor: 'var(--app-accent-badge-bg)',
                color: 'var(--app-on-accent)',
              }}
            >
              <BookOpen className="icon-book-tilt h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{strings.cheatSheet}</span>
            </button>
          </div>
        </div>

        {/* Sleek integrated progress bar strip along bottom of banner */}
        <div
          className="h-1.5 w-full"
          style={{ backgroundColor: 'var(--app-accent-badge-bg)' }}
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${percent}%`,
              backgroundColor: 'var(--app-on-accent)',
              opacity: 0.72,
            }}
          />
        </div>
      </div>
    );
  }
);

UnitBanner.displayName = 'UnitBanner';

interface PathConnectorProps {
  prevOffset: number;
  currOffset: number;
  active: boolean;
  dashed: boolean;
}

const PathConnector: React.FC<PathConnectorProps> = React.memo(
  ({ prevOffset, currOffset, active, dashed }) => {
    const prevX = 120 + prevOffset;
    const currX = 120 + currOffset;

    return (
      <svg
        viewBox="0 0 240 34"
        className="h-[34px] w-[240px] shrink-0 overflow-visible"
        aria-hidden="true"
      >
        <path
          d={`M ${prevX} 0 C ${prevX} 17, ${currX} 17, ${currX} 34`}
          fill="none"
          stroke={active ? 'var(--app-accent)' : 'var(--app-border)'}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray={dashed ? '6 6' : undefined}
          opacity={active ? 0.85 : 0.8}
        />
      </svg>
    );
  }
);

PathConnector.displayName = 'PathConnector';

interface LearningPathNodeProps {
  unit: Unit;
  lesson: Lesson;
  lessonIdx: number;
  totalLessonsInUnit: number;
  offsetPx: number;
  status: LessonNodeStatus;
  completedParts: number;
  totalParts: number;
  nextPartNumber: number;
  justAdvanced: boolean;
  earnedStars: number;
  isPopoverOpen: boolean;
  outOfHearts: boolean;
  locale: AppLocale;
  strings: AppStrings;
  onTogglePopover: (lessonId: string) => void;
  onStartLesson: (unit: Unit, lesson: Lesson, partNumber: number) => void;
  onOpenHeartsDepleted: (unit: Unit, lesson: Lesson) => void;
}

const LearningPathNode: React.FC<LearningPathNodeProps> = React.memo(
  ({
    unit,
    lesson,
    lessonIdx,
    totalLessonsInUnit,
    offsetPx,
    status,
    completedParts,
    totalParts,
    nextPartNumber,
    justAdvanced,
    earnedStars,
    isPopoverOpen,
    outOfHearts,
    locale,
    strings,
    onTogglePopover,
    onStartLesson,
    onOpenHeartsDepleted,
  }) => {
    const isLocked = status === 'locked';
    const isCompleted = status === 'completed';
    const isActive = status === 'active';
    const isFinalBoss = Boolean(lesson.isFinalBoss);
    const isMilestone = Boolean(lesson.isCheckpoint || isFinalBoss);

    const targetRatio = totalParts > 0 ? Math.max(0, Math.min(1, completedParts / totalParts)) : 0;
    const prevRatio =
      justAdvanced && completedParts > 0 && totalParts > 0
        ? Math.max(0, (completedParts - 1) / totalParts)
        : targetRatio;

    const [animatedRatio, setAnimatedRatio] = useState<number>(prevRatio);

    useEffect(() => {
      if (justAdvanced && prevRatio !== targetRatio) {
        setAnimatedRatio(prevRatio);
        let raf2 = 0;
        const raf1 = window.requestAnimationFrame(() => {
          raf2 = window.requestAnimationFrame(() => {
            setAnimatedRatio(targetRatio);
          });
        });
        return () => {
          window.cancelAnimationFrame(raf1);
          window.cancelAnimationFrame(raf2);
        };
      }
      setAnimatedRatio(targetRatio);
      return undefined;
    }, [justAdvanced, prevRatio, targetRatio]);

    const statusText = isCompleted
      ? strings.lessonStatusCompleted
      : isActive
      ? strings.lessonStatusActive
      : strings.lessonStatusLocked;

    const displayedStars = isCompleted ? Math.max(1, Math.min(3, earnedStars)) : 0;
    const basePoints = getLessonBasePointReward(lesson);
    const displayXp = isCompleted
      ? Math.max(10, Math.round(lesson.xpReward / 2))
      : lesson.xpReward;

    const diameterClass = isMilestone ? 'h-[76px] w-[76px]' : 'h-[68px] w-[68px]';
    const ringWrapSize = isMilestone ? 98 : 90;
    const ringRadius = isMilestone ? 45 : 41;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const showProgressRing = isActive || isCompleted;

    const circleBg = isLocked
      ? 'var(--app-surface)'
      : isFinalBoss
      ? isActive
        ? 'var(--app-warning)'
        : 'var(--app-warning-bg)'
      : isActive
      ? 'var(--app-accent)'
      : 'var(--app-surface-elevated)';

    const circleBorder = isLocked
      ? 'var(--app-border)'
      : isFinalBoss
      ? 'var(--app-warning)'
      : 'var(--app-accent)';

    const circleLip = isLocked
      ? 'var(--app-border)'
      : isFinalBoss
      ? 'var(--app-warning-border)'
      : 'var(--app-accent-depth)';

    const circleColor = isLocked
      ? 'var(--app-text-muted)'
      : isFinalBoss
      ? isActive
        ? 'var(--app-on-accent)'
        : 'var(--app-warning)'
      : isActive
      ? 'var(--app-on-accent)'
      : 'var(--app-accent)';

    const ringStrokeColor = isFinalBoss ? 'var(--app-warning)' : 'var(--app-accent)';
    const partStageTitle = strings.partStageLabels[nextPartNumber as 1 | 2 | 3] ?? '';

    const handleLaunch = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (outOfHearts) {
        onOpenHeartsDepleted(unit, lesson);
        return;
      }
      onStartLesson(unit, lesson, nextPartNumber);
    };

    return (
      <div className="relative flex w-full flex-col items-center overflow-visible">
        {/* Positioned Circular Node along the S-Curve */}
        <div
          className="relative flex flex-col items-center overflow-visible"
          style={{ transform: `translate3d(${offsetPx}px, 0, 0)` }}
        >
          {/* Floating "MULAI" / "START" Pill Callout above Active Node (generous mb-3 clearance above SVG ring) */}
          {isActive && !isPopoverOpen && (
            <div
              data-testid="active-node-start-pill"
              className="animate-start-callout pointer-events-none relative mb-3 flex flex-col items-center"
            >
              <span
                className="whitespace-nowrap rounded-full border-2 px-3 py-1 text-[11px] font-extrabold tracking-widest uppercase shadow-sm"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: ringStrokeColor,
                  color: ringStrokeColor,
                }}
              >
                {completedParts > 0
                  ? `${strings.startNodeCallout} ${completedParts}/${totalParts}`
                  : strings.startNodeCallout}
              </span>
              <span
                aria-hidden="true"
                className="-mt-1.5 h-2.5 w-2.5 rotate-45 border-b-2 border-r-2"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: ringStrokeColor,
                }}
              />
            </div>
          )}

          {/* Circular Progress Ring + Tactile 3D Button */}
          <div
            className="relative flex items-center justify-center overflow-visible"
            style={{
              width: `${ringWrapSize}px`,
              height: `${ringWrapSize}px`,
            }}
          >
            {showProgressRing && (
              <svg
                width={ringWrapSize}
                height={ringWrapSize}
                viewBox={`0 0 ${ringWrapSize} ${ringWrapSize}`}
                className="pointer-events-none absolute inset-0 overflow-visible"
                data-testid={`lesson-progress-ring-${lesson.id}`}
                data-ring-parts={`${completedParts}/${totalParts}`}
                aria-hidden="true"
              >
                {/* Tonal outer track */}
                <circle
                  cx={ringWrapSize / 2}
                  cy={ringWrapSize / 2}
                  r={ringRadius}
                  fill="none"
                  stroke="var(--app-border)"
                  strokeWidth="5"
                  strokeOpacity={isActive ? 0.58 : 0.34}
                />
                {/* Animated multi-part arc */}
                <circle
                  cx={ringWrapSize / 2}
                  cy={ringWrapSize / 2}
                  r={ringRadius}
                  fill="none"
                  stroke={ringStrokeColor}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringCircumference * (1 - animatedRatio)}
                  strokeOpacity={isCompleted ? 0.65 : 1}
                  transform={`rotate(-90 ${ringWrapSize / 2} ${ringWrapSize / 2})`}
                  className="progress-ring-arc"
                />
              </svg>
            )}

            <button
              type="button"
              disabled={isLocked}
              onClick={(e) => {
                e.stopPropagation();
                if (!isLocked) onTogglePopover(lesson.id);
              }}
              data-testid={
                isFinalBoss
                  ? `final-boss-node-${lesson.id}`
                  : isActive
                  ? 'active-lesson-node'
                  : `lesson-node-${lesson.id}`
              }
              aria-expanded={isPopoverOpen}
              aria-label={`${pickText(lesson.title, locale)} (${statusText}, ${strings.partRingProgressAria(
                completedParts,
                totalParts
              )}${isCompleted ? `, ${displayedStars}/3 ${strings.starsLabel}` : ''})`}
              className={`path-node-3d relative z-10 flex ${diameterClass} items-center justify-center rounded-full border-2 cursor-pointer disabled:cursor-not-allowed`}
              style={{
                backgroundColor: circleBg,
                borderColor: circleBorder,
                borderBottomColor: circleLip,
                color: circleColor,
                opacity: isLocked ? 0.62 : 1,
                boxShadow: isPopoverOpen ? '0 0 0 5px var(--app-accent-soft)' : 'none',
              }}
            >
              {isCompleted && (
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5.5 12.5L10 17L18.5 7.5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="animate-check-draw"
                  />
                </svg>
              )}
              {isActive &&
                (isFinalBoss ? (
                  <Crown className="h-8 w-8" aria-hidden="true" />
                ) : lesson.isCheckpoint ? (
                  <Trophy className="h-7 w-7" aria-hidden="true" />
                ) : (
                  <Play className="h-7 w-7 translate-x-0.5 fill-current" aria-hidden="true" />
                ))}
              {isLocked &&
                (isFinalBoss ? (
                  <Crown className="h-6 w-6" aria-hidden="true" />
                ) : lesson.isCheckpoint ? (
                  <Trophy className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Lock className="h-5 w-5" aria-hidden="true" />
                ))}
            </button>
          </div>

          {/* 3 Compact Star Icons neatly beneath Completed Nodes */}
          {isCompleted && (
            <div
              data-testid={`lesson-stars-${lesson.id}`}
              className="mt-1 inline-flex items-center gap-0.5 rounded-full border px-2 py-0.5"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
              aria-hidden="true"
            >
              {[1, 2, 3].map((idx) => (
                <Star
                  key={idx}
                  size={12}
                  className={idx <= displayedStars ? 'fill-current' : ''}
                  style={{
                    color:
                      idx <= displayedStars ? 'var(--app-warning)' : 'var(--app-border)',
                  }}
                />
              ))}
            </div>
          )}

          {/* Compact part counter pill beneath active in-progress node */}
          {isActive && !isMilestone && (
            <span
              data-testid={`active-part-badge-${lesson.id}`}
              className="mt-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-bold tabular-nums"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-text-muted)',
              }}
            >
              {strings.partProgressBadge(completedParts, totalParts)}
            </span>
          )}

          {/* Subtle Milestone Pill below locked/active Checkpoint or Final Boss */}
          {isMilestone && !isCompleted && (
            <span
              className="mt-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: isFinalBoss && !isLocked ? 'var(--app-warning)' : 'var(--app-border)',
                color: isFinalBoss && !isLocked ? 'var(--app-warning)' : 'var(--app-text-muted)',
              }}
            >
              {isFinalBoss ? strings.finalBossLabel : strings.unitCheckpointLabel}
            </span>
          )}
        </div>

        {/* Interactive Spring-Bounce Popover Bubble (centered safely within container for 360px mobile) */}
        {isPopoverOpen && !isLocked && (
          <div
            data-testid={`node-popover-${lesson.id}`}
            role="dialog"
            aria-label={pickText(lesson.title, locale)}
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative z-30 mt-3 w-[286px] max-w-[calc(100vw-48px)] rounded-[18px] border-2 p-4 text-left"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: ringStrokeColor,
              color: 'var(--app-text)',
              boxShadow: '0 14px 32px rgba(0, 0, 0, 0.28)',
            }}
          >
            {/* Upward Caret pointing cleanly toward the tapped circle */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[7px] h-3 w-3 rotate-45 border-l-2 border-t-2"
              style={{
                left: `calc(50% + ${Math.max(-92, Math.min(92, offsetPx))}px - 6px)`,
                backgroundColor: 'var(--app-surface)',
                borderColor: ringStrokeColor,
              }}
            />

            <div className="flex items-center justify-between gap-2">
              <span
                className="text-[11px] font-extrabold tracking-wide uppercase"
                style={{ color: ringStrokeColor }}
              >
                {isFinalBoss
                  ? strings.finalBossLabel
                  : lesson.isCheckpoint
                  ? strings.unitCheckpointLabel
                  : strings.lessonOfTotal(lessonIdx + 1, totalLessonsInUnit)}
              </span>

              <div className="flex items-center gap-1.5 text-[11px] font-bold tabular-nums">
                <span
                  className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5"
                  style={{
                    backgroundColor: 'var(--app-accent-soft)',
                    color: 'var(--app-accent)',
                  }}
                >
                  <Zap size={11} aria-hidden="true" />
                  +{displayXp}
                </span>
                <span
                  className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5"
                  style={{
                    backgroundColor: 'var(--app-surface-elevated)',
                    color: 'var(--app-text)',
                  }}
                >
                  <Coins size={11} style={{ color: 'var(--app-warning)' }} aria-hidden="true" />
                  +{isCompleted ? Math.max(10, Math.round(basePoints / 2)) : basePoints}
                </span>
              </div>
            </div>

            <h3 className="mt-1.5 text-base font-extrabold leading-snug">
              {pickText(lesson.title, locale)}
            </h3>
            <p
              className="mt-1 text-xs leading-relaxed"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {pickText(lesson.subtitle, locale)}
            </p>

            {/* Multi-part segmented bar */}
            <div
              className="mt-3 rounded-[12px] border px-3 py-2.5"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                <span style={{ color: 'var(--app-text)' }}>
                  {isCompleted
                    ? strings.partProgressBadge(totalParts, totalParts)
                    : strings.partOfTotal(nextPartNumber, totalParts)}
                </span>
                {!isCompleted && partStageTitle && (
                  <span style={{ color: 'var(--app-text-muted)' }}>{partStageTitle}</span>
                )}
              </div>
              <div
                className="mt-2 grid gap-1.5"
                style={{ gridTemplateColumns: `repeat(${totalParts}, minmax(0, 1fr))` }}
                aria-hidden="true"
              >
                {Array.from({ length: totalParts }, (_, idx) => {
                  const isDoneSeg = idx < completedParts;
                  const isCurrentSeg = !isCompleted && idx === nextPartNumber - 1;
                  return (
                    <span
                      key={idx}
                      className="h-2 rounded-full transition-colors duration-200"
                      style={{
                        backgroundColor: isDoneSeg
                          ? ringStrokeColor
                          : isCurrentSeg
                          ? 'var(--app-accent-soft)'
                          : 'var(--app-border)',
                        border: isCurrentSeg ? `1px solid ${ringStrokeColor}` : 'none',
                      }}
                    />
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={handleLaunch}
              data-testid={`popover-start-btn-${lesson.id}`}
              className="tactile-btn mt-3.5 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-extrabold"
              style={{
                backgroundColor: ringStrokeColor,
                borderColor: isFinalBoss
                  ? 'var(--app-warning-border)'
                  : 'var(--app-accent-depth)',
                color: 'var(--app-on-accent)',
              }}
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>
                {isCompleted
                  ? strings.replayLessonWithXp(displayXp)
                  : strings.startPartWithXp(nextPartNumber, displayXp)}
              </span>
            </button>
          </div>
        )}
      </div>
    );
  }
);

LearningPathNode.displayName = 'LearningPathNode';

interface BonusChestNodeProps {
  unitId: string;
  offsetPx: number;
  unlocked: boolean;
  claimed: boolean;
  isInfoOpen: boolean;
  justClaimed: boolean;
  strings: AppStrings;
  onPress: () => void;
}

const TreasureChestSvg: React.FC<{ open: boolean; unlocked: boolean }> = ({
  open,
  unlocked,
}) => {
  const strokeColor = unlocked || open ? 'var(--app-warning)' : 'var(--app-text-muted)';
  const bodyFill = open
    ? 'var(--app-surface-elevated)'
    : unlocked
    ? 'var(--app-warning-bg)'
    : 'var(--app-bg)';

  return (
    <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
      {/* Open lid raised behind chest when claimed */}
      {open ? (
        <path
          d="M6 15L9 7.5C9.5 6.3 10.6 5.5 12 5.5H24C25.4 5.5 26.5 6.3 27 7.5L30 15"
          fill={bodyFill}
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M5.5 16.5V12.5C5.5 9.8 7.7 7.5 10.5 7.5H25.5C28.3 7.5 30.5 9.8 30.5 12.5V16.5H5.5Z"
          fill={bodyFill}
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      )}

      {/* Chest base */}
      <rect
        x="5.5"
        y="16.5"
        width="25"
        height="13.5"
        rx="3.5"
        fill={bodyFill}
        stroke={strokeColor}
        strokeWidth="2.4"
      />

      {/* Horizontal band */}
      <line
        x1="6.5"
        y1="20.5"
        x2="29.5"
        y2="20.5"
        stroke={strokeColor}
        strokeWidth="2"
        opacity="0.7"
      />

      {/* Center latch or sparkle */}
      {open ? (
        <circle cx="18" cy="12" r="2.6" fill="var(--app-accent)" />
      ) : (
        <rect
          x="15.2"
          y="14.5"
          width="5.6"
          height="6.2"
          rx="1.6"
          fill={unlocked ? 'var(--app-warning)' : 'var(--app-surface)'}
          stroke={strokeColor}
          strokeWidth="1.8"
        />
      )}
    </svg>
  );
};

const BonusChestNode: React.FC<BonusChestNodeProps> = React.memo(
  ({ unitId, offsetPx, unlocked, claimed, isInfoOpen, justClaimed, strings, onPress }) => {
    const isReady = unlocked && !claimed;

    return (
      <div className="relative flex w-full flex-col items-center">
        <div
          className="relative flex flex-col items-center"
          style={{ transform: `translate3d(${offsetPx}px, 0, 0)` }}
        >
          {/* Celebratory +30 Poin Floating Pop */}
          {justClaimed && (
            <span
              data-testid={`chest-reward-toast-${unitId}`}
              className="animate-reward-float pointer-events-none absolute -top-9 z-20 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-extrabold tabular-nums"
              style={{
                backgroundColor: 'var(--app-warning-bg)',
                borderColor: 'var(--app-warning)',
                color: 'var(--app-warning)',
              }}
            >
              {strings.bonusChestRewardToast}
            </span>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onPress();
            }}
            data-testid={`bonus-chest-${unitId}`}
            data-chest-state={claimed ? 'claimed' : unlocked ? 'ready' : 'locked'}
            aria-label={
              claimed
                ? `${strings.bonusChestTitle} (${strings.bonusChestClaimed})`
                : unlocked
                ? `${strings.bonusChestTitle} (${strings.bonusChestClaimBtn})`
                : `${strings.bonusChestTitle} (${strings.lessonStatusLocked})`
            }
            className="path-node-3d relative flex h-[60px] w-[60px] cursor-pointer items-center justify-center rounded-[18px] border-2"
            style={{
              backgroundColor: isReady
                ? 'var(--app-warning-bg)'
                : claimed
                ? 'var(--app-surface-elevated)'
                : 'var(--app-surface)',
              borderColor: isReady
                ? 'var(--app-warning)'
                : claimed
                ? 'var(--app-accent)'
                : 'var(--app-border)',
              borderBottomColor: isReady
                ? 'var(--app-warning-border)'
                : claimed
                ? 'var(--app-accent-depth)'
                : 'var(--app-border)',
              opacity: !unlocked && !claimed ? 0.65 : claimed ? 0.86 : 1,
              boxShadow: isReady ? '0 0 0 5px var(--app-accent-soft)' : 'none',
            }}
          >
            <TreasureChestSvg open={claimed} unlocked={unlocked} />

            {/* Crisp status badge on corner */}
            {claimed && (
              <span
                className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border"
                style={{
                  backgroundColor: 'var(--app-accent)',
                  borderColor: 'var(--app-surface)',
                  color: 'var(--app-on-accent)',
                }}
              >
                <Check size={11} strokeWidth={3} aria-hidden="true" />
              </span>
            )}
            {isReady && (
              <span
                className="absolute -top-2 -right-2 rounded-full border px-1.5 py-0.5 text-[10px] font-extrabold tabular-nums"
                style={{
                  backgroundColor: 'var(--app-warning)',
                  borderColor: 'var(--app-surface)',
                  color: 'var(--app-on-accent)',
                }}
              >
                +{BONUS_CHEST_POINTS}
              </span>
            )}
          </button>
        </div>

        {/* Inline hint popover when tapping a locked or already-claimed chest */}
        {isInfoOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-modal-pop relative z-30 mt-2.5 w-[248px] max-w-[calc(100vw-48px)] rounded-[14px] border px-3.5 py-2.5 text-center text-xs font-medium"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
              boxShadow: '0 10px 24px rgba(0, 0, 0, 0.24)',
            }}
          >
            <div className="font-bold" style={{ color: 'var(--app-warning)' }}>
              {strings.bonusChestTitle}
            </div>
            <p className="mt-1 leading-snug" style={{ color: 'var(--app-text-muted)' }}>
              {claimed ? strings.bonusChestClaimed : strings.bonusChestLocked}
            </p>
          </div>
        )}
      </div>
    );
  }
);

BonusChestNode.displayName = 'BonusChestNode';

interface UnitBittyMascotProps {
  side: 'left' | 'right';
  unitIdx: number;
  personality: BittyPersonality;
  locale: AppLocale;
  learnerName: string;
  celebratingChest: boolean;
  strings: AppStrings;
  soundOn: boolean;
  hapticsOn: boolean;
}

const UnitBittyMascot: React.FC<UnitBittyMascotProps> = React.memo(
  ({
    side,
    unitIdx,
    personality,
    locale,
    learnerName,
    celebratingChest,
    strings,
    soundOn,
    hapticsOn,
  }) => {
    const [wiggle, setWiggle] = useState(0);
    const [mood, setMood] = useState<'welcome' | 'happy' | 'easterEgg'>('welcome');
    const [tipText, setTipText] = useState('');
    const [tipVisible, setTipVisible] = useState(false);
    const tapTimestampsRef = useRef<number[]>([]);
    const moodTimerRef = useRef<number | null>(null);
    const tipTimerRef = useRef<number | null>(null);

    useEffect(() => {
      if (!celebratingChest) return;
      setWiggle((n) => n + 1);
      setMood('happy');
      setTipText(pickNextBittyLine(personality, 'bonusChest', locale, learnerName));
      setTipVisible(true);
      if (moodTimerRef.current !== null) window.clearTimeout(moodTimerRef.current);
      if (tipTimerRef.current !== null) window.clearTimeout(tipTimerRef.current);
      moodTimerRef.current = window.setTimeout(() => setMood('welcome'), 1400);
      tipTimerRef.current = window.setTimeout(() => setTipVisible(false), 3600);
    }, [celebratingChest, personality, locale, learnerName]);

    useEffect(() => {
      return () => {
        if (moodTimerRef.current !== null) window.clearTimeout(moodTimerRef.current);
        if (tipTimerRef.current !== null) window.clearTimeout(tipTimerRef.current);
      };
    }, []);

    const handleTap = (e: React.MouseEvent) => {
      e.stopPropagation();
      const now = Date.now();
      const recent = tapTimestampsRef.current.filter((t) => now - t <= 1200);
      recent.push(now);
      tapTimestampsRef.current = recent;

      const isRapidEasterEgg = recent.length >= 3;
      setWiggle((n) => n + 1);
      setTipVisible(true);

      if (isRapidEasterEgg) {
        tapTimestampsRef.current = [];
        triggerBittyEasterEggFeedback(soundOn, hapticsOn);
        setMood('easterEgg');
        setTipText(pickNextBittyLine(personality, 'rapidTap', locale, learnerName));
      } else {
        triggerBittyPokeFeedback(soundOn, hapticsOn);
        setMood('happy');
        setTipText(pickNextBittyLine(personality, 'welcomeTip', locale, learnerName));
      }

      if (moodTimerRef.current !== null) window.clearTimeout(moodTimerRef.current);
      if (tipTimerRef.current !== null) window.clearTimeout(tipTimerRef.current);
      moodTimerRef.current = window.setTimeout(
        () => setMood('welcome'),
        isRapidEasterEgg ? 1600 : 1000
      );
      tipTimerRef.current = window.setTimeout(() => setTipVisible(false), 3600);
    };

    const sidePosClass =
      side === 'right'
        ? 'right-2 items-end sm:right-8'
        : 'left-2 items-start sm:left-8';

    return (
      <div
        className={`absolute top-[46%] z-10 flex -translate-y-1/2 flex-col ${sidePosClass}`}
      >
        {tipVisible && tipText && (
          <div
            data-testid={`path-bitty-bubble-${unitIdx}`}
            className="animate-modal-pop mb-2 max-w-[160px] rounded-[12px] border px-2.5 py-1.5 text-center text-[11px] font-medium leading-snug shadow-sm"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: mood === 'easterEgg' ? 'var(--app-accent)' : 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            {tipText}
          </div>
        )}
        <button
          type="button"
          onClick={handleTap}
          data-testid={`path-bitty-${unitIdx}`}
          aria-label={strings.bittyTapAria}
          className="interactive-card flex h-14 w-14 cursor-pointer items-center justify-center rounded-[18px] border sm:h-16 sm:w-16"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: mood === 'easterEgg' ? 'var(--app-accent)' : 'var(--app-border)',
          }}
        >
          <BittyCompanion
            mood={mood}
            personality={personality}
            size={48}
            wiggleTrigger={wiggle}
            label={strings.bittyTapAria}
          />
        </button>
      </div>
    );
  }
);

UnitBittyMascot.displayName = 'UnitBittyMascot';

const UNITS_PER_SECTION = 4;

interface PathSectionSummary {
  index: number;
  startUnitIndex: number;
  endUnitIndex: number;
  units: Unit[];
  title: string;
  description: string;
  completedLessons: number;
  totalLessons: number;
  percent: number;
  earnedStars: number;
  maxStars: number;
  isCompleted: boolean;
  hasActiveLesson: boolean;
}

function findActiveSectionIndex(course: Course, completedLessonIds: string[]): number {
  const completedSet = new Set(completedLessonIds);
  for (let uIdx = 0; uIdx < course.units.length; uIdx += 1) {
    const unit = course.units[uIdx];
    if (unit.lessons.some((lesson) => !completedSet.has(lesson.id))) {
      return Math.floor(uIdx / UNITS_PER_SECTION);
    }
  }
  return Math.max(0, Math.ceil(course.units.length / UNITS_PER_SECTION) - 1);
}

export const LearningPathScreen: React.FC<LearningPathScreenProps> = React.memo(({
  course,
  progress,
  justAdvancedLessonId = null,
  onBack,
  onOpenCheatSheet,
  onOpenPointShop,
  onOpenHeartsDepleted,
  onClaimUnitChest,
  onStartLesson,
  onStartRefillPractice,
}) => {
  const locale = progress.settings.locale;
  const strings = getStrings(locale);
  const soundOn = progress.settings.soundEnabled;
  const hapticsOn = progress.settings.hapticsEnabled;
  const bittyPersonality = progress.settings.bittyPersonality ?? 'normal';
  const learnerName =
    progress.profile?.displayName?.trim() || strings.motivationalFallbackName;
  const outOfHearts = progress.hearts <= 0;

  const [openPopoverLessonId, setOpenPopoverLessonId] = useState<string | null>(null);
  const [openChestInfoUnitId, setOpenChestInfoUnitId] = useState<string | null>(null);
  const [justClaimedUnitId, setJustClaimedUnitId] = useState<string | null>(null);
  const [activeSectionIndex, setActiveSectionIndex] = useState<number>(() =>
    findActiveSectionIndex(course, progress.completedLessonIds)
  );
  const [isSectionPickerOpen, setIsSectionPickerOpen] = useState<boolean>(false);

  // Sync default active section whenever user switches to a different language course
  const prevCourseIdRef = useRef<string>(course.id);
  useEffect(() => {
    if (prevCourseIdRef.current !== course.id) {
      prevCourseIdRef.current = course.id;
      setActiveSectionIndex(findActiveSectionIndex(course, progress.completedLessonIds));
      setIsSectionPickerOpen(false);
      setOpenPopoverLessonId(null);
      setOpenChestInfoUnitId(null);
    }
  }, [course, progress.completedLessonIds]);

  const sections = useMemo<PathSectionSummary[]>(() => {
    const completedSet = new Set(progress.completedLessonIds);
    const activeSecIdx = findActiveSectionIndex(course, progress.completedLessonIds);
    const sectionCount = Math.max(1, Math.ceil(course.units.length / UNITS_PER_SECTION));

    return Array.from({ length: sectionCount }, (_, idx) => {
      const startUnitIndex = idx * UNITS_PER_SECTION;
      const units = course.units.slice(startUnitIndex, startUnitIndex + UNITS_PER_SECTION);
      const endUnitIndex = startUnitIndex + units.length - 1;

      let completedLessons = 0;
      let totalLessons = 0;
      let earnedStars = 0;

      for (const unit of units) {
        for (const lesson of unit.lessons) {
          totalLessons += 1;
          if (completedSet.has(lesson.id)) {
            completedLessons += 1;
          }
          earnedStars += progress.lessonStars?.[lesson.id] ?? 0;
        }
      }

      const maxStars = totalLessons * 3;
      const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

      return {
        index: idx,
        startUnitIndex,
        endUnitIndex,
        units,
        title: strings.sectionTitles[idx] ?? strings.sectionLabel(idx + 1),
        description: strings.sectionDescriptions[idx] ?? '',
        completedLessons,
        totalLessons,
        percent,
        earnedStars,
        maxStars,
        isCompleted: totalLessons > 0 && completedLessons >= totalLessons,
        hasActiveLesson: idx === activeSecIdx,
      };
    });
  }, [course, progress.completedLessonIds, progress.lessonStars, strings]);

  const safeSectionIndex = Math.min(activeSectionIndex, Math.max(0, sections.length - 1));
  const currentSection = sections[safeSectionIndex] ?? sections[0];
  const nextSection =
    safeSectionIndex + 1 < sections.length ? sections[safeSectionIndex + 1] : null;

  useEffect(() => {
    if (!isSectionPickerOpen) return;
    return acquireBodyScrollLock();
  }, [isSectionPickerOpen]);

  const handleSelectSection = useCallback(
    (nextIndex: number) => {
      triggerFolderPopFeedback(soundOn, hapticsOn);
      setActiveSectionIndex(nextIndex);
      setIsSectionPickerOpen(false);
      setOpenPopoverLessonId(null);
      setOpenChestInfoUnitId(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [soundOn, hapticsOn]
  );

  const firstUnit = course.units[0];
  const firstLesson = firstUnit?.lessons[0];

  // Play crisp ring-fill sound & haptic when returning to path after advancing a multi-part level
  useEffect(() => {
    if (!justAdvancedLessonId) return;
    const timer = window.setTimeout(() => {
      triggerRingFillFeedback(soundOn, hapticsOn);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [justAdvancedLessonId, soundOn, hapticsOn]);

  const claimResetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (claimResetTimerRef.current !== null) {
        window.clearTimeout(claimResetTimerRef.current);
      }
    };
  }, []);

  // Dismiss section picker or any open node popover on Escape key (only if no higher sheet is open)
  useEffect(() => {
    if (!openPopoverLessonId && !openChestInfoUnitId && !isSectionPickerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (document.querySelector('[data-sheet-state="open"], [data-testid="legal-doc-modal"], [data-testid="spotlight-tour"]')) {
        return;
      }
      if (isSectionPickerOpen) {
        e.stopImmediatePropagation();
        setIsSectionPickerOpen(false);
        return;
      }
      setOpenPopoverLessonId(null);
      setOpenChestInfoUnitId(null);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [openPopoverLessonId, openChestInfoUnitId, isSectionPickerOpen]);

  const handleToggleNodePopover = useCallback(
    (lessonId: string) => {
      triggerFolderPopFeedback(soundOn, hapticsOn);
      setOpenChestInfoUnitId(null);
      setOpenPopoverLessonId((prev) => (prev === lessonId ? null : lessonId));
    },
    [soundOn, hapticsOn]
  );

  const handleChestPress = useCallback(
    (unit: Unit, unlocked: boolean, claimed: boolean) => {
      setOpenPopoverLessonId(null);
      if (unlocked && !claimed) {
        const awarded = onClaimUnitChest(unit.id);
        if (awarded) {
          triggerComboMilestoneFeedback(soundOn, hapticsOn);
          setOpenChestInfoUnitId(null);
          setJustClaimedUnitId(unit.id);
          if (claimResetTimerRef.current !== null) {
            window.clearTimeout(claimResetTimerRef.current);
          }
          claimResetTimerRef.current = window.setTimeout(() => {
            setJustClaimedUnitId((prev) => (prev === unit.id ? null : prev));
          }, 1600);
          return;
        }
      }
      triggerTapFeedback(soundOn, hapticsOn);
      setOpenChestInfoUnitId((prev) => (prev === unit.id ? null : unit.id));
    },
    [onClaimUnitChest, soundOn, hapticsOn]
  );

  const dismissPopovers = () => {
    if (openPopoverLessonId !== null) setOpenPopoverLessonId(null);
    if (openChestInfoUnitId !== null) setOpenChestInfoUnitId(null);
  };

  const claimedChestSet = new Set(progress.claimedChestUnitIds ?? []);

  return (
    <div
      className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-0 sm:px-6 sm:pb-32"
      onClick={dismissPopovers}
    >
      {/* Flush Top Bar (zero gap above sticky header so nothing peeks behind/underneath) */}
      <header
        data-testid="learning-path-header"
        className="sticky top-0 z-20 -mx-4 flex items-center justify-between gap-3 border-b px-4 py-3.5 sm:-mx-6 sm:px-6"
        style={{
          backgroundColor: 'var(--app-bg)',
          borderColor: 'var(--app-border)',
        }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onBack();
            }}
            aria-label={strings.back}
            className="interactive-card flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <h1
              className="truncate text-base font-bold sm:text-lg"
              style={{ color: 'var(--app-text)' }}
            >
              {pickText(course.title, locale)}
            </h1>
            <p className="truncate text-xs" style={{ color: 'var(--app-text-muted)' }}>
              {pickText(course.subtitle, locale)}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenPointShop();
            }}
            data-testid="path-points-btn"
            aria-label={`${strings.pointShopTitle} (${progress.points} ${strings.points})`}
            className="interactive-card flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[12px] border px-3 text-sm font-bold tabular-nums"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            <Coins
              className="h-4 w-4"
              style={{ color: 'var(--app-accent)' }}
              aria-hidden="true"
            />
            <span>{progress.points}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (outOfHearts && firstUnit && firstLesson) {
                onOpenHeartsDepleted(firstUnit, firstLesson);
              } else {
                onOpenPointShop();
              }
            }}
            data-testid="path-hearts-btn"
            className="interactive-card flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[12px] border px-3 text-sm font-bold tabular-nums"
            style={{
              backgroundColor: outOfHearts ? 'var(--app-error-bg)' : 'var(--app-surface)',
              borderColor: outOfHearts ? 'var(--app-error-border)' : 'var(--app-border)',
              color: outOfHearts ? 'var(--app-error)' : 'var(--app-text)',
            }}
            aria-label={`${strings.hearts}: ${progress.hearts}/${progress.maxHearts}`}
          >
            <Heart
              className="h-4 w-4"
              style={{ color: 'var(--app-error)' }}
              aria-hidden="true"
            />
            <span>
              {progress.hearts}/{progress.maxHearts}
            </span>
          </button>
        </div>
      </header>

      {/* Out of Hearts Cooldown & Refill Banner */}
      {outOfHearts && firstUnit && firstLesson && (
        <section
          aria-labelledby="out-of-hearts-title"
          className="animate-modal-pop mt-5 rounded-[16px] border p-5"
          style={{
            backgroundColor: 'var(--app-error-bg)',
            borderColor: 'var(--app-error-border)',
          }}
        >
          <div className="flex items-start gap-3">
            <HeartCrack
              className="mt-0.5 h-6 w-6 shrink-0"
              style={{ color: 'var(--app-error)' }}
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h2
                id="out-of-hearts-title"
                className="text-base font-bold"
                style={{ color: 'var(--app-error)' }}
              >
                {strings.outOfHeartsTitle}
              </h2>
              <p
                className="mt-1 text-sm leading-relaxed"
                style={{ color: 'var(--app-text)' }}
              >
                {strings.outOfHeartsBody}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenHeartsDepleted(firstUnit, firstLesson);
                  }}
                  className="tactile-btn inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[14px] border px-4 text-sm font-bold"
                  style={{
                    backgroundColor: 'var(--app-accent)',
                    color: 'var(--app-on-accent)',
                    borderColor: 'var(--app-accent-depth)',
                  }}
                >
                  <Coins className="h-4 w-4" aria-hidden="true" />
                  <span>{strings.pointShopTitle}</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onStartRefillPractice(firstUnit, firstLesson);
                  }}
                  className="interactive-card inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[14px] border px-4 text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--app-bg)',
                    color: 'var(--app-text)',
                    borderColor: 'var(--app-border)',
                  }}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{strings.practiceToRefill}</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Compact Material 3 Tonal Section Switcher Header (mounts only 4 active units below) */}
      {currentSection && (
        <section
          data-testid="learning-path-section-switcher"
          aria-label={strings.sectionPickerTitle}
          className="mt-4 rounded-[20px] border p-3.5 sm:p-4"
          style={{
            backgroundColor: 'var(--app-surface)',
            borderColor: 'var(--app-border)',
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className="inline-flex items-center gap-1 rounded-[7px] px-2 py-0.5 text-[11px] font-extrabold tracking-wide uppercase"
                  style={{
                    backgroundColor: 'var(--app-accent-soft)',
                    color: 'var(--app-accent)',
                  }}
                >
                  <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>{strings.sectionLabel(currentSection.index + 1)}</span>
                </span>
                <span
                  className="text-xs font-semibold tabular-nums"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  &bull;{' '}
                  {strings.sectionUnitRange(
                    currentSection.startUnitIndex + 1,
                    currentSection.endUnitIndex + 1
                  )}
                </span>
              </div>
              <h2
                className="mt-1 truncate text-base font-extrabold tracking-tight"
                style={{ color: 'var(--app-text)' }}
              >
                {currentSection.title}
              </h2>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerFolderPopFeedback(soundOn, hapticsOn);
                setOpenPopoverLessonId(null);
                setOpenChestInfoUnitId(null);
                setIsSectionPickerOpen(true);
              }}
              data-testid="section-switch-btn"
              aria-expanded={isSectionPickerOpen}
              className="interactive-card inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[12px] border px-3 text-xs font-bold whitespace-nowrap"
              style={{
                backgroundColor: 'var(--app-surface-elevated)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-text)',
              }}
            >
              <span>{strings.sectionSwitchBtn}</span>
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-3 flex items-center gap-3">
            <div
              className="h-2 flex-1 overflow-hidden rounded-full"
              style={{ backgroundColor: 'var(--app-bg)' }}
              role="progressbar"
              aria-valuenow={currentSection.percent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${currentSection.percent}%`,
                  backgroundColor: 'var(--app-accent)',
                }}
              />
            </div>
            <span
              className="shrink-0 text-xs font-bold tabular-nums"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {currentSection.completedLessons}/{currentSection.totalLessons}
            </span>
            <span
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold tabular-nums"
              style={{ color: 'var(--app-warning)' }}
            >
              <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>
                {currentSection.earnedStars}/{currentSection.maxStars}
              </span>
            </span>
          </div>
        </section>
      )}

      {/* Duolingo-Style Active Section Units (only 4 units mounted in DOM for locked 60fps scroll) */}
      <main
        key={`section-${course.id}-${safeSectionIndex}`}
        data-testid="learning-path-units-container"
        data-active-section={safeSectionIndex + 1}
        className="animate-tab-switch relative z-10 mt-6 space-y-10"
      >
        {(currentSection?.units ?? []).map((unit, localIdx) => {
          const unitIdx = (currentSection?.startUnitIndex ?? 0) + localIdx;
          const unitProg = getUnitProgress(unit, progress.completedLessonIds);
          const offsets = unitIdx % 2 === 0 ? S_CURVE_EVEN : S_CURVE_ODD;
          const bittySide: 'left' | 'right' = unitIdx % 2 === 0 ? 'right' : 'left';
          const chestUnlocked = isUnitChestUnlocked(unit, progress.completedLessonIds);
          const chestClaimed = claimedChestSet.has(unit.id);

          // Build the 5-item sequence: Lesson 0, Lesson 1, Bonus Chest, Lesson 2, Lesson 3
          type PathItem =
            | { kind: 'lesson'; lesson: Lesson; lessonIdx: number }
            | { kind: 'chest' };

          const pathItems: PathItem[] = [];
          unit.lessons.forEach((lesson, idx) => {
            if (idx === 2) {
              pathItems.push({ kind: 'chest' });
            }
            pathItems.push({ kind: 'lesson', lesson, lessonIdx: idx });
          });
          if (unit.lessons.length <= 2) {
            pathItems.push({ kind: 'chest' });
          }

          return (
            <section key={unit.id} aria-labelledby={`unit-${unit.id}`} className="perf-unit-section">
              {/* Solid Accent Unit Banner */}
              <UnitBanner
                unit={unit}
                unitIdx={unitIdx}
                completedCount={unitProg.completed}
                totalCount={unitProg.total}
                locale={locale}
                strings={strings}
                onOpenCheatSheet={onOpenCheatSheet}
              />

              {/* Flowing S-Curve Stage with Crosshair Blueprint & Bitty Companion */}
              <div className="relative mt-4 flex flex-col items-center rounded-[24px] py-8">
                <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px]">
                  <CrosshairGridBackdrop />
                </div>

                {/* Playful Bitty Mascot resting in the open negative space beside the curve */}
                <UnitBittyMascot
                  side={bittySide}
                  unitIdx={unitIdx}
                  personality={bittyPersonality}
                  locale={locale}
                  learnerName={learnerName}
                  celebratingChest={justClaimedUnitId === unit.id}
                  strings={strings}
                  soundOn={soundOn}
                  hapticsOn={hapticsOn}
                />

                {/* Vertical S-Curve Nodes */}
                <div className="relative z-10 flex w-full flex-col items-center overflow-visible">
                  {pathItems.map((item, itemIdx) => {
                    const offsetPx = offsets[itemIdx % offsets.length];
                    const prevOffsetPx =
                      itemIdx > 0 ? offsets[(itemIdx - 1) % offsets.length] : 0;

                    if (item.kind === 'chest') {
                      return (
                        <React.Fragment key={`chest-${unit.id}`}>
                          {itemIdx > 0 && (
                            <PathConnector
                              prevOffset={prevOffsetPx}
                              currOffset={offsetPx}
                              active={chestUnlocked || chestClaimed}
                              dashed={!chestUnlocked && !chestClaimed}
                            />
                          )}
                          <BonusChestNode
                            unitId={unit.id}
                            offsetPx={offsetPx}
                            unlocked={chestUnlocked}
                            claimed={chestClaimed}
                            isInfoOpen={openChestInfoUnitId === unit.id}
                            justClaimed={justClaimedUnitId === unit.id}
                            strings={strings}
                            onPress={() => handleChestPress(unit, chestUnlocked, chestClaimed)}
                          />
                        </React.Fragment>
                      );
                    }

                    const status = getLessonNodeStatus(
                      course,
                      item.lesson.id,
                      progress.completedLessonIds
                    );
                    const totalParts = getLessonTotalParts(item.lesson);
                    const completedParts = getLessonCompletedParts(
                      item.lesson,
                      progress.completedLessonIds,
                      progress.lessonPartsCompleted
                    );
                    const nextPartNumber = getNextLessonPartNumber(
                      item.lesson,
                      progress.completedLessonIds,
                      progress.lessonPartsCompleted
                    );
                    const earnedStars = progress.lessonStars?.[item.lesson.id] ?? 0;

                    return (
                      <React.Fragment key={item.lesson.id}>
                        {itemIdx > 0 && (
                          <PathConnector
                            prevOffset={prevOffsetPx}
                            currOffset={offsetPx}
                            active={status === 'completed' || status === 'active'}
                            dashed={status === 'locked'}
                          />
                        )}
                        <LearningPathNode
                          unit={unit}
                          lesson={item.lesson}
                          lessonIdx={item.lessonIdx}
                          totalLessonsInUnit={unit.lessons.length}
                          offsetPx={offsetPx}
                          status={status}
                          completedParts={completedParts}
                          totalParts={totalParts}
                          nextPartNumber={nextPartNumber}
                          justAdvanced={justAdvancedLessonId === item.lesson.id}
                          earnedStars={earnedStars}
                          isPopoverOpen={openPopoverLessonId === item.lesson.id}
                          outOfHearts={outOfHearts}
                          locale={locale}
                          strings={strings}
                          onTogglePopover={handleToggleNodePopover}
                          onStartLesson={onStartLesson}
                          onOpenHeartsDepleted={onOpenHeartsDepleted}
                        />
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}

        {/* Continue to Next Section Card at bottom of Sections 1 to 3 */}
        {nextSection && (
          <div
            data-testid="section-continue-next-card"
            className="rounded-[20px] border p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
            }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div
                  className="text-[11px] font-extrabold tracking-wider uppercase"
                  style={{ color: 'var(--app-accent)' }}
                >
                  {strings.sectionLabel(nextSection.index + 1)} &bull;{' '}
                  {strings.sectionUnitRange(
                    nextSection.startUnitIndex + 1,
                    nextSection.endUnitIndex + 1
                  )}
                </div>
                <div
                  className="mt-0.5 text-sm font-bold"
                  style={{ color: 'var(--app-text)' }}
                >
                  {nextSection.title}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectSection(nextSection.index);
                }}
                data-testid="section-continue-next-btn"
                className="tactile-btn inline-flex min-h-[46px] w-full max-w-full min-w-0 cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-4 text-xs font-bold sm:w-auto sm:shrink-0 sm:text-sm"
                style={{
                  backgroundColor: 'var(--app-accent)',
                  borderColor: 'var(--app-accent-depth)',
                  color: 'var(--app-on-accent)',
                }}
              >
                <span className="truncate">
                  {strings.sectionContinueNextBtn(nextSection.index + 1, nextSection.title)}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Portaled Section Picker Modal (z-40, strictly above z-30 Floating Pill Bottom Nav, zero blur) */}
      {isSectionPickerOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            data-testid="section-picker-modal"
            className="fixed inset-0 z-40 flex items-end justify-center p-3 sm:items-center sm:p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="section-picker-title"
          >
            <div
              aria-hidden="true"
              className="animate-fade-in absolute inset-0"
              style={{ backgroundColor: 'var(--app-scrim)' }}
              onClick={() => setIsSectionPickerOpen(false)}
            />

            <div
              className="animate-sheet-up relative z-10 flex max-h-[85dvh] w-full max-w-[540px] flex-col overflow-hidden rounded-[24px] border"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-text)',
                boxShadow: 'var(--app-folder-shadow)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="flex shrink-0 items-center justify-between gap-3 border-b px-5 py-4"
                style={{ borderColor: 'var(--app-border)' }}
              >
                <div className="min-w-0">
                  <h2
                    id="section-picker-title"
                    className="truncate text-base font-extrabold sm:text-lg"
                  >
                    {strings.sectionPickerTitle}
                  </h2>
                  <p
                    className="mt-0.5 text-xs leading-snug"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {strings.sectionPickerSubtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsSectionPickerOpen(false)}
                  data-testid="section-picker-close-btn"
                  aria-label={strings.close}
                  className="interactive-card flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border"
                  style={{
                    backgroundColor: 'var(--app-surface-elevated)',
                    borderColor: 'var(--app-border)',
                    color: 'var(--app-text)',
                  }}
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="pb-safe flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
                {sections.map((sec) => {
                  const isSelected = sec.index === safeSectionIndex;
                  return (
                    <button
                      key={sec.index}
                      type="button"
                      data-testid={`section-picker-item-${sec.index + 1}`}
                      onClick={() => handleSelectSection(sec.index)}
                      className="interactive-card flex w-full cursor-pointer flex-col gap-2.5 rounded-[16px] border p-3.5 text-left"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--app-surface-elevated)'
                          : 'var(--app-bg)',
                        borderColor: isSelected
                          ? 'var(--app-accent)'
                          : 'var(--app-border)',
                        color: 'var(--app-text)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className="rounded-[6px] px-2 py-0.5 text-[11px] font-extrabold tracking-wide uppercase"
                              style={{
                                backgroundColor: isSelected
                                  ? 'var(--app-accent)'
                                  : 'var(--app-accent-soft)',
                                color: isSelected
                                  ? 'var(--app-on-accent)'
                                  : 'var(--app-accent)',
                              }}
                            >
                              {strings.sectionLabel(sec.index + 1)}
                            </span>
                            <span
                              className="text-xs font-semibold tabular-nums"
                              style={{ color: 'var(--app-text-muted)' }}
                            >
                              {strings.sectionUnitRange(
                                sec.startUnitIndex + 1,
                                sec.endUnitIndex + 1
                              )}
                            </span>
                            {sec.isCompleted && (
                              <span
                                className="inline-flex items-center gap-1 rounded-[6px] px-1.5 py-0.5 text-[10px] font-bold"
                                style={{
                                  backgroundColor: 'var(--app-success-bg)',
                                  color: 'var(--app-success)',
                                }}
                              >
                                <Check className="h-3 w-3" aria-hidden="true" />
                                {strings.sectionCompletedBadge}
                              </span>
                            )}
                            {sec.hasActiveLesson && !sec.isCompleted && (
                              <span
                                className="rounded-[6px] px-1.5 py-0.5 text-[10px] font-bold"
                                style={{
                                  backgroundColor: 'var(--app-accent-soft)',
                                  color: 'var(--app-accent)',
                                }}
                              >
                                {strings.sectionActiveBadge}
                              </span>
                            )}
                          </div>
                          <div className="mt-1 text-sm font-bold">{sec.title}</div>
                          <p
                            className="mt-0.5 text-xs leading-snug"
                            style={{ color: 'var(--app-text-muted)' }}
                          >
                            {sec.description}
                          </p>
                        </div>

                        <span
                          className="inline-flex shrink-0 items-center gap-1 text-xs font-bold tabular-nums"
                          style={{ color: 'var(--app-warning)' }}
                        >
                          <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          <span>
                            {sec.earnedStars}/{sec.maxStars}
                          </span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div
                          className="h-1.5 flex-1 overflow-hidden rounded-full"
                          style={{ backgroundColor: 'var(--app-surface)' }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${sec.percent}%`,
                              backgroundColor: 'var(--app-accent)',
                            }}
                          />
                        </div>
                        <span
                          className="shrink-0 text-[11px] font-semibold tabular-nums"
                          style={{ color: 'var(--app-text-muted)' }}
                        >
                          {sec.completedLessons}/{sec.totalLessons} ({sec.percent}%)
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
});

LearningPathScreen.displayName = 'LearningPathScreen';
