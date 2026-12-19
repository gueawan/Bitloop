import React, { useMemo } from 'react';
import { ChevronRight, Coins, Play, Star, X } from 'lucide-react';
import { CourseMeta, FolderOriginRect, UserProgress } from '../models/types';
import { AppStrings, pickText } from '../l10n/strings';
import { getCourseMetaProgress, getTotalStars } from '../utils/lessonEngine';
import {
  triggerFolderPopFeedback,
  triggerTapFeedback,
} from '../services/audioHapticService';
import { FolderIcon3D } from './FolderIcon3D';
import { FolderPopup } from './FolderPopup';
import { LanguageIcon } from './LanguageIcon';

interface CoursesFolderModalProps {
  open: boolean;
  originRect?: FolderOriginRect | null;
  getOriginRect?: () => FolderOriginRect | null;
  onFlightStateChange?: (ejected: boolean) => void;
  catalog: CourseMeta[];
  progress: UserProgress;
  strings: AppStrings;
  onSelectCourse: (courseId: string) => void;
  onContinueActiveCourse: () => void;
  onOpenPointShop: () => void;
  onClose: () => void;
}

export const CoursesFolderModal: React.FC<CoursesFolderModalProps> = ({
  open,
  originRect = null,
  getOriginRect,
  onFlightStateChange,
  catalog,
  progress,
  strings,
  onSelectCourse,
  onContinueActiveCourse,
  onOpenPointShop,
  onClose,
}) => {
  const locale = progress.settings.locale;
  const soundOn = progress.settings.soundEnabled;
  const hapticsOn = progress.settings.hapticsEnabled;

  const activeCourse = useMemo(
    () => catalog.find((c) => c.id === progress.activeCourseId) ?? catalog[0] ?? null,
    [catalog, progress.activeCourseId]
  );

  const activeSummary = useMemo(
    () =>
      activeCourse
        ? getCourseMetaProgress(activeCourse, progress.completedLessonIds, progress.lessonStars)
        : null,
    [activeCourse, progress.completedLessonIds, progress.lessonStars]
  );

  const totalUnits = useMemo(
    () => catalog.reduce((sum, meta) => sum + meta.unitCount, 0),
    [catalog]
  );

  const totalStars = useMemo(
    () => getTotalStars(progress.lessonStars),
    [progress.lessonStars]
  );

  return (
    <FolderPopup
      isOpen={open}
      onClose={onClose}
      originRect={originRect}
      getOriginRect={getOriginRect}
      onFlightStateChange={onFlightStateChange}
      closeOnEscape={false}
      soundEnabled={soundOn}
      hapticsEnabled={hapticsOn}
      testId="courses-folder-modal"
      ariaLabelledBy="courses-folder-title"
      maxWidthClass="max-w-[740px]"
      zIndexClass="z-40"
    >
      {/* Unified 3D Folder Header (no duplicate Settings or Release Notes triggers) */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-5 sm:py-4"
        style={{ borderColor: 'var(--app-border)' }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <FolderIcon3D variant="courses" size={38} />
          <div className="min-w-0">
            <h2
              id="courses-folder-title"
              className="truncate text-lg font-bold tracking-tight"
              style={{ color: 'var(--app-text)' }}
            >
              {strings.allCourses}
            </h2>
            <p
              className="truncate text-xs tabular-nums"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {catalog.length} {locale === 'id' ? 'bahasa' : 'languages'} / {totalUnits}{' '}
              {locale === 'id' ? 'unit' : 'units'} &bull; {totalStars}{' '}
              {strings.starsLabel.toLowerCase()}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          data-testid="courses-folder-close-btn"
          aria-label={strings.close}
          className="interactive-card flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border"
          style={{
            backgroundColor: 'var(--app-surface-elevated)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Course Catalog Body */}
      <div className="pb-safe flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
        {/* Compact Active Course Resume Strip */}
        {activeCourse && activeSummary && (
          <div
            className="flex flex-col gap-3 rounded-[18px] border p-4 sm:flex-row sm:items-center sm:justify-between"
            style={{
              backgroundColor: 'var(--app-bg)',
              borderColor: 'var(--app-accent)',
            }}
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]"
                style={{
                  backgroundColor: 'var(--app-accent)',
                  color: 'var(--app-on-accent)',
                }}
              >
                <LanguageIcon languageKey={activeCourse.languageKey} size={20} />
              </span>
              <div className="min-w-0">
                <div
                  className="text-[11px] font-bold tracking-wide uppercase"
                  style={{ color: 'var(--app-accent)' }}
                >
                  {strings.continueLearning}
                </div>
                <div
                  className="truncate text-sm font-extrabold"
                  style={{ color: 'var(--app-text)' }}
                >
                  {pickText(activeCourse.title, locale)}
                </div>
                <div
                  className="text-xs font-medium tabular-nums"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {activeSummary.completedLessons}/{activeSummary.totalLessons} ({activeSummary.percent}%)
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  triggerTapFeedback(soundOn, hapticsOn);
                  onOpenPointShop();
                }}
                data-testid="courses-folder-shop-btn"
                className="interactive-card inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-[12px] border px-3 text-xs font-bold tabular-nums whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <Coins className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
                <span>{progress.points}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  triggerFolderPopFeedback(soundOn, hapticsOn);
                  onContinueActiveCourse();
                }}
                data-testid="courses-folder-resume-btn"
                className="tactile-btn inline-flex min-h-[44px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[12px] border px-4 text-xs font-bold whitespace-nowrap sm:flex-none"
                style={{
                  backgroundColor: 'var(--app-accent)',
                  borderColor: 'var(--app-accent-depth)',
                  color: 'var(--app-on-accent)',
                }}
              >
                <Play className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
                <span>{strings.startNextLesson}</span>
              </button>
            </div>
          </div>
        )}

        {/* 8-Language Course Catalog Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {catalog.map((meta) => {
            const summary = getCourseMetaProgress(
              meta,
              progress.completedLessonIds,
              progress.lessonStars
            );
            const isActive = activeCourse?.id === meta.id;

            return (
              <button
                key={meta.id}
                type="button"
                data-testid={`course-folder-item-${meta.id}`}
                onClick={() => {
                  triggerFolderPopFeedback(soundOn, hapticsOn);
                  onSelectCourse(meta.id);
                }}
                className="interactive-card group flex w-full min-w-0 cursor-pointer items-center gap-3 rounded-[16px] border p-3.5 text-left"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: isActive ? 'var(--app-accent)' : 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]"
                  style={{
                    backgroundColor: isActive
                      ? 'var(--app-accent)'
                      : 'var(--app-accent-soft)',
                    color: isActive ? 'var(--app-on-accent)' : 'var(--app-accent)',
                  }}
                >
                  <LanguageIcon languageKey={meta.languageKey} size={20} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-bold">
                      {pickText(meta.title, locale)}
                    </span>
                    <span
                      className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold tabular-nums"
                      style={{ color: 'var(--app-warning)' }}
                    >
                      <Star className="h-3 w-3 fill-current" aria-hidden="true" />
                      <span>
                        {summary.earnedStars}/{summary.maxStars}
                      </span>
                    </span>
                  </div>

                  <p
                    className="mt-0.5 line-clamp-1 text-xs"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {pickText(meta.subtitle, locale)}
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <div
                      className="h-1.5 flex-1 overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--app-surface-elevated)' }}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${summary.percent}%`,
                          backgroundColor: 'var(--app-accent)',
                        }}
                      />
                    </div>
                    <span
                      className="shrink-0 text-[11px] font-semibold tabular-nums"
                      style={{ color: 'var(--app-text-muted)' }}
                    >
                      {summary.completedLessons}/{summary.totalLessons}
                    </span>
                  </div>
                </div>

                <ChevronRight
                  className="icon-arrow-nudge h-4 w-4 shrink-0"
                  style={{ color: 'var(--app-text-muted)' }}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>
    </FolderPopup>
  );
};
