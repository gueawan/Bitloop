import React, { useEffect, useMemo, useState } from 'react';
import { Lock, RefreshCw, X } from 'lucide-react';
import { AppLocale, CodeFontSize, Course, CourseMeta, FolderOriginRect } from '../models/types';
import { AppStrings, pickText } from '../l10n/strings';
import { getCourseMetaProgress, isUnitUnlocked } from '../utils/lessonEngine';
import { FolderIcon3D } from './FolderIcon3D';
import { LanguageIcon } from './LanguageIcon';
import { LiveHtmlPreview } from './LiveHtmlPreview';
import { FolderPopup } from './FolderPopup';

interface CheatSheetsLibraryModalProps {
  open: boolean;
  originRect?: FolderOriginRect | null;
  getOriginRect?: () => FolderOriginRect | null;
  onFlightStateChange?: (ejected: boolean) => void;
  catalog: CourseMeta[];
  completedLessonIds: string[];
  lessonStars?: Record<string, number>;
  initialCourseId?: string;
  locale: AppLocale;
  codeFontSize: CodeFontSize;
  soundEnabled?: boolean;
  hapticsEnabled?: boolean;
  strings: AppStrings;
  getCachedCourse: (courseId: string) => Course | null;
  onLoadCourse: (courseId: string) => Promise<Course | null>;
  onClose: () => void;
}

export const CheatSheetsLibraryModal: React.FC<CheatSheetsLibraryModalProps> = ({
  open,
  originRect = null,
  getOriginRect,
  onFlightStateChange,
  catalog,
  completedLessonIds,
  lessonStars,
  initialCourseId,
  locale,
  codeFontSize,
  soundEnabled = true,
  hapticsEnabled = true,
  strings,
  getCachedCourse,
  onLoadCourse,
  onClose,
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    initialCourseId ?? catalog[0]?.id ?? ''
  );
  const [loadedCourse, setLoadedCourse] = useState<Course | null>(null);
  const [isLoadingCourse, setIsLoadingCourse] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (initialCourseId && catalog.some((c) => c.id === initialCourseId)) {
      setSelectedCourseId(initialCourseId);
    } else if (!selectedCourseId && catalog[0]) {
      setSelectedCourseId(catalog[0].id);
    }
  }, [open, initialCourseId, catalog]);

  useEffect(() => {
    if (!open || !selectedCourseId) return;
    const cached = getCachedCourse(selectedCourseId);
    if (cached) {
      setLoadedCourse(cached);
      setIsLoadingCourse(false);
      return;
    }

    let cancelled = false;
    setIsLoadingCourse(true);
    void onLoadCourse(selectedCourseId)
      .then((course) => {
        if (cancelled) return;
        setLoadedCourse(course);
        setIsLoadingCourse(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadedCourse(null);
        setIsLoadingCourse(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, selectedCourseId, getCachedCourse, onLoadCourse]);

  const unlockedStats = useMemo(() => {
    let unlocked = 0;
    let total = 0;
    for (const meta of catalog) {
      const prog = getCourseMetaProgress(meta, completedLessonIds, lessonStars);
      unlocked += prog.unlockedUnits;
      total += prog.totalUnits;
    }
    return { unlocked, total };
  }, [catalog, completedLessonIds, lessonStars]);

  return (
    <FolderPopup
      isOpen={open}
      onClose={onClose}
      originRect={originRect}
      getOriginRect={getOriginRect}
      onFlightStateChange={onFlightStateChange}
      closeOnEscape={false}
      soundEnabled={soundEnabled}
      hapticsEnabled={hapticsEnabled}
      testId="cheatsheets-library-modal"
      ariaLabel={strings.cheatSheetsLibrary}
      maxWidthClass="max-w-[720px]"
      zIndexClass="z-40"
    >
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b px-5 py-4"
        style={{ borderColor: 'var(--app-border)' }}
      >
          <div className="flex min-w-0 items-center gap-3">
            <FolderIcon3D variant="syntax" size={38} />
            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold tracking-tight">
                {strings.cheatSheetsLibrary}
              </h2>
              <p className="text-xs tabular-nums" style={{ color: 'var(--app-text-muted)' }}>
                {strings.unlockedUnitsLabel(unlockedStats.unlocked, unlockedStats.total)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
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

        {/* Single-row horizontal language filter tabs (strictly no vertical scrollbar) */}
        <div
          data-testid="cheatsheets-tab-strip"
          className="horizontal-tab-strip flex shrink-0 flex-nowrap items-center gap-2 border-b px-5 py-3"
          style={{ borderColor: 'var(--app-border)', backgroundColor: 'var(--app-bg)' }}
          role="tablist"
          aria-label={strings.courses}
        >
          {catalog.map((meta) => {
            const isSelected = selectedCourseId === meta.id;
            return (
              <button
                key={meta.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCourseId(meta.id)}
                className="flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[10px] border px-3 text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: isSelected
                    ? 'var(--app-accent)'
                    : 'var(--app-surface)',
                  borderColor: isSelected
                    ? 'var(--app-accent-depth)'
                    : 'var(--app-border)',
                  color: isSelected ? 'var(--app-on-accent)' : 'var(--app-text)',
                }}
              >
                <LanguageIcon languageKey={meta.languageKey} size={15} />
                <span>{pickText(meta.title, locale)}</span>
              </button>
            );
          })}
        </div>

        {/* Unit cheat sheets body */}
        <div className="pb-safe flex-1 space-y-4 overflow-y-auto overscroll-contain px-5 py-4">
          {isLoadingCourse ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <RefreshCw
                className="h-5 w-5 animate-spin"
                style={{ color: 'var(--app-accent)' }}
                aria-hidden="true"
              />
              <p className="mt-2.5 text-xs font-medium" style={{ color: 'var(--app-text-muted)' }}>
                {strings.loadingCourseModule}
              </p>
            </div>
          ) : !loadedCourse ? (
            <p className="py-8 text-center text-sm" style={{ color: 'var(--app-text-muted)' }}>
              {strings.cheatSheetsEmpty}
            </p>
          ) : (
            loadedCourse.units.map((unit, unitIndex) => {
              const unlocked = isUnitUnlocked(loadedCourse, unitIndex, completedLessonIds);

              return (
                <section
                  key={unit.id}
                  className="rounded-[16px] border p-4"
                  style={{
                    backgroundColor: 'var(--app-bg)',
                    borderColor: 'var(--app-border)',
                    opacity: unlocked ? 1 : 0.72,
                  }}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span
                        className="text-[11px] font-bold tracking-wider uppercase"
                        style={{ color: 'var(--app-accent)' }}
                      >
                        {strings.unitLabel(unitIndex + 1)}
                      </span>
                      <h3 className="text-base font-bold">
                        {pickText(unit.cheatSheet.title, locale)}
                      </h3>
                    </div>

                    {!unlocked && (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-[8px] border px-2.5 py-1 text-xs font-semibold"
                        style={{
                          backgroundColor: 'var(--app-surface)',
                          borderColor: 'var(--app-border)',
                          color: 'var(--app-text-muted)',
                        }}
                      >
                        <Lock size={13} aria-hidden="true" />
                        {strings.lessonStatusLocked}
                      </span>
                    )}
                  </div>

                  {!unlocked ? (
                    <p className="text-sm" style={{ color: 'var(--app-text-muted)' }}>
                      {strings.unitLockedHint}
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {unit.cheatSheet.rules.map((rule, idx) => (
                        <div
                          key={idx}
                          className="rounded-[12px] border p-3.5"
                          style={{
                            backgroundColor: 'var(--app-surface)',
                            borderColor: 'var(--app-border)',
                          }}
                        >
                          <div className="text-sm font-bold">
                            {pickText(rule.title, locale)}
                          </div>
                          <p
                            className="mt-1 text-xs leading-relaxed"
                            style={{ color: 'var(--app-text-muted)' }}
                          >
                            {pickText(rule.description, locale)}
                          </p>
                          <pre
                            className="font-code mt-2.5 max-w-full overflow-x-auto rounded-[8px] border p-2.5 leading-relaxed"
                            style={{
                              backgroundColor: 'var(--app-code-bg)',
                              borderColor: 'var(--app-border)',
                              fontSize: 'var(--code-font-size, 15px)',
                            }}
                          >
                            <code>{rule.syntax}</code>
                          </pre>
                        </div>
                      ))}

                      <div
                        className="rounded-[12px] border p-3.5"
                        style={{
                          backgroundColor: 'var(--app-surface-elevated)',
                          borderColor: 'var(--app-border)',
                        }}
                      >
                        <div
                          className="mb-2 text-[11px] font-bold tracking-wider uppercase"
                          style={{ color: 'var(--app-accent)' }}
                        >
                          {pickText(unit.cheatSheet.exampleTitle, locale)}
                        </div>
                        <pre
                          className="font-code max-w-full overflow-x-auto rounded-[8px] border p-2.5 leading-relaxed"
                          style={{
                            backgroundColor: 'var(--app-code-bg)',
                            borderColor: 'var(--app-border)',
                            fontSize: 'var(--code-font-size, 15px)',
                          }}
                        >
                          <code>{unit.cheatSheet.exampleCode}</code>
                        </pre>
                        {unit.cheatSheet.livePreviewHtml && (
                          <div className="mt-3">
                            <LiveHtmlPreview
                              html={unit.cheatSheet.livePreviewHtml}
                              label={strings.livePreviewLabel}
                              height={104}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>
      </FolderPopup>
  );
};
