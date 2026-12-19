import React, { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  Compass,
  Crosshair,
  Crown,
  Flame,
  Globe,
  GraduationCap,
  Layers,
  Pencil,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Terminal,
  Zap,
} from 'lucide-react';
import { AvatarConfig, CourseMeta, UserProgress } from '../models/types';
import { getStrings, pickText } from '../l10n/strings';
import { getCourseMetaProgress, getTotalStars } from '../utils/lessonEngine';
import { formatLocalDate } from '../utils/timeLocale';
import { AchievementId, computeAchievements } from '../utils/leagueEngine';
import { UserAvatar } from '../components/UserAvatar';
import { LeagueEmblem } from '../components/LeagueEmblem';
import { LanguageIcon } from '../components/LanguageIcon';
import { ProfileEditSheet } from '../components/ProfileEditSheet';
import { LegalDocKind } from '../services/legalDocsService';
import {
  triggerFolderPopFeedback,
  triggerTapFeedback,
} from '../services/audioHapticService';

interface AccountScreenProps {
  catalog: CourseMeta[];
  progress: UserProgress;
  onOpenSettings: () => void;
  onOpenLegalDoc: (kind: LegalDocKind) => void;
  onSelectCourse: (courseId: string) => void;
  onSaveProfile: (patch: {
    displayName: string;
    username: string;
    avatar: AvatarConfig;
  }) => void;
}

const AchievementIcon: React.FC<{ id: AchievementId; unlocked: boolean }> = ({
  id,
  unlocked,
}) => {
  const color = unlocked ? 'var(--app-accent)' : 'var(--app-text-muted)';
  const warm = unlocked ? 'var(--app-warning)' : color;
  switch (id) {
    case 'first_step':
      return <Award size={20} style={{ color }} aria-hidden="true" />;
    case 'streak_5':
    case 'streak_7':
    case 'streak_30':
      return <Flame size={20} style={{ color: warm }} aria-hidden="true" />;
    case 'flawless_5':
      return <ShieldCheck size={20} style={{ color }} aria-hidden="true" />;
    case 'code_sniper_15':
      return <Crosshair size={20} style={{ color }} aria-hidden="true" />;
    case 'no_clue_10':
      return <Sparkles size={20} style={{ color }} aria-hidden="true" />;
    case 'combo_15':
      return <Zap size={20} style={{ color: warm }} aria-hidden="true" />;
    case 'stars_15':
    case 'stars_50':
    case 'stars_150':
      return <Star size={20} className={unlocked ? 'fill-current' : ''} style={{ color: warm }} aria-hidden="true" />;
    case 'unit_master':
      return <Crown size={20} style={{ color: warm }} aria-hidden="true" />;
    case 'section_conqueror':
      return <Layers size={20} style={{ color }} aria-hidden="true" />;
    case 'final_exam_grad':
      return <GraduationCap size={20} style={{ color: warm }} aria-hidden="true" />;
    case 'polyglot_3':
      return <Compass size={20} style={{ color }} aria-hidden="true" />;
    case 'polyglot_all_8':
      return <Globe size={20} style={{ color }} aria-hidden="true" />;
    case 'daily_goal_7':
      return <Target size={20} style={{ color }} aria-hidden="true" />;
    case 'syntax_explorer_20':
      return <BookOpen size={20} style={{ color }} aria-hidden="true" />;
    case 'sandbox_architect_15':
      return <Terminal size={20} style={{ color }} aria-hidden="true" />;
  }
};

export const AccountScreen: React.FC<AccountScreenProps> = ({
  catalog,
  progress,
  onOpenSettings,
  onOpenLegalDoc,
  onSelectCourse,
  onSaveProfile,
}) => {
  const locale = progress.settings.locale;
  const strings = getStrings(locale);
  const soundOn = progress.settings.soundEnabled;
  const hapticsOn = progress.settings.hapticsEnabled;

  const [isEditOpen, setIsEditOpen] = useState(false);

  const totalStars = useMemo(
    () => getTotalStars(progress.lessonStars),
    [progress.lessonStars]
  );

  const achievements = useMemo(
    () => computeAchievements(progress, catalog),
    [progress, catalog]
  );

  const activeCourses = useMemo(() => {
    const ids = new Set<string>([progress.activeCourseId]);
    for (const id of progress.recentCourseIds ?? []) {
      ids.add(id);
    }
    const completedSet = new Set(progress.completedLessonIds);
    for (const meta of catalog) {
      if (meta.unitLessonIds.some((u) => u.some((lId) => completedSet.has(lId)))) {
        ids.add(meta.id);
      }
    }
    return Array.from(ids)
      .map((id) => catalog.find((c) => c.id === id))
      .filter((c): c is CourseMeta => Boolean(c))
      .map((meta) => ({
        meta,
        summary: getCourseMetaProgress(meta, progress.completedLessonIds, progress.lessonStars),
      }));
  }, [catalog, progress.activeCourseId, progress.recentCourseIds, progress.completedLessonIds, progress.lessonStars]);

  const currentLeagueName = strings.leagueNames[progress.league.tier];

  return (
    <div
      data-testid="account-screen"
      className="mx-auto min-h-screen w-full max-w-3xl px-4 pb-28 pt-5 sm:px-6 sm:pb-32 lg:pt-7"
    >
      {/* Profile Header Card */}
      <header
        className="relative overflow-hidden rounded-[24px] border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--app-surface)',
          borderColor: 'var(--app-border)',
        }}
      >
        {/* Top-Right Gear Button */}
        <button
          type="button"
          onClick={() => {
            triggerFolderPopFeedback(soundOn, hapticsOn);
            onOpenSettings();
          }}
          data-testid="account-settings-btn"
          aria-label={strings.settings}
          className="interactive-card group absolute right-4 top-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <Settings size={20} className="icon-gear-spin" aria-hidden="true" />
        </button>

        <div className="flex flex-col items-center text-center sm:flex-row sm:items-center sm:gap-5 sm:text-left">
          <UserAvatar
            config={progress.profile.avatar}
            size={84}
            label={progress.profile.displayName}
          />

          <div className="mt-4 w-full min-w-0 max-w-full flex-1 sm:mt-0 sm:w-auto sm:pr-12">
            <h1
              data-testid="account-display-name"
              className="truncate text-2xl font-extrabold tracking-tight"
              style={{ color: 'var(--app-text)' }}
            >
              {progress.profile.displayName}
            </h1>
            <p
              data-testid="account-username"
              className="mt-0.5 truncate text-sm font-semibold"
              style={{ color: 'var(--app-accent)' }}
            >
              @{progress.profile.username}
            </p>
            <div
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium"
              style={{ color: 'var(--app-text-muted)' }}
            >
              <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {strings.accountJoinedLabel(
                  formatLocalDate(progress.profile.joinedAt, progress.settings.locale)
                )}
              </span>
            </div>
          </div>
        </div>

        <button
          type="button"
          data-testid="account-edit-profile-btn"
          onClick={() => {
            triggerFolderPopFeedback(soundOn, hapticsOn);
            setIsEditOpen(true);
          }}
          className="tactile-btn mt-5 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-bold"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <Pencil className="h-4 w-4 shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
          <span>{strings.accountEditProfileBtn}</span>
        </button>
      </header>

      <main className="mt-6 space-y-6">
        {/* Ringkasan 2x2 Grid */}
        <section aria-labelledby="account-summary-heading">
          <h2
            id="account-summary-heading"
            className="mb-3 text-sm font-extrabold tracking-wide uppercase"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {strings.accountSummaryHeading}
          </h2>

          <div className="grid grid-cols-2 gap-3">
            <div
              className="min-w-0 rounded-[18px] border p-4"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 shrink-0" style={{ color: 'var(--app-warning)' }} aria-hidden="true" />
                <span className="truncate text-xs font-semibold" style={{ color: 'var(--app-text-muted)' }}>
                  {strings.streak}
                </span>
              </div>
              <p className="mt-2 text-xl font-extrabold tabular-nums">
                {progress.streak}{' '}
                <span className="text-xs font-medium" style={{ color: 'var(--app-text-muted)' }}>
                  {strings.days}
                </span>
              </p>
            </div>

            <div
              className="min-w-0 rounded-[18px] border p-4"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
                <span className="truncate text-xs font-semibold" style={{ color: 'var(--app-text-muted)' }}>
                  {strings.totalXp}
                </span>
              </div>
              <p className="mt-2 text-xl font-extrabold tabular-nums">{progress.xp} XP</p>
            </div>

            <div
              className="min-w-0 rounded-[18px] border p-4"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="flex items-center gap-2">
                <LeagueEmblem tier={progress.league.tier} size={20} />
                <span className="truncate text-xs font-semibold" style={{ color: 'var(--app-text-muted)' }}>
                  {strings.accountCurrentLeague}
                </span>
              </div>
              <p className="mt-2 truncate text-base font-extrabold sm:text-lg">
                {currentLeagueName}
              </p>
            </div>

            <div
              className="min-w-0 rounded-[18px] border p-4"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 shrink-0 fill-current" style={{ color: 'var(--app-warning)' }} aria-hidden="true" />
                <span className="truncate text-xs font-semibold" style={{ color: 'var(--app-text-muted)' }}>
                  {strings.totalStars}
                </span>
              </div>
              <p className="mt-2 text-xl font-extrabold tabular-nums">{totalStars}</p>
            </div>
          </div>
        </section>

        {/* Kursus Aktif */}
        <section aria-labelledby="account-courses-heading">
          <h2
            id="account-courses-heading"
            className="mb-3 text-sm font-extrabold tracking-wide uppercase"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {strings.accountActiveCoursesHeading}
          </h2>

          {activeCourses.length === 0 ? (
            <div
              className="rounded-[16px] border p-4 text-xs"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-text-muted)',
              }}
            >
              {strings.accountActiveCoursesEmpty}
            </div>
          ) : (
            <div className="horizontal-tab-strip flex gap-2.5 pb-1">
              {activeCourses.map(({ meta, summary }) => (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => {
                    triggerTapFeedback(soundOn, hapticsOn);
                    onSelectCourse(meta.id);
                  }}
                  className="interactive-card flex shrink-0 cursor-pointer items-center gap-2.5 rounded-[16px] border px-3.5 py-2.5 text-left"
                  style={{
                    backgroundColor: 'var(--app-surface)',
                    borderColor:
                      meta.id === progress.activeCourseId
                        ? 'var(--app-accent)'
                        : 'var(--app-border)',
                    color: 'var(--app-text)',
                  }}
                >
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px]"
                    style={{
                      backgroundColor: 'var(--app-accent-soft)',
                      color: 'var(--app-accent)',
                    }}
                  >
                    <LanguageIcon languageKey={meta.languageKey} size={18} />
                  </span>
                  <div>
                    <div className="text-xs font-extrabold whitespace-nowrap">
                      {pickText(meta.title, locale)}
                    </div>
                    <div
                      className="text-[11px] font-semibold tabular-nums"
                      style={{ color: 'var(--app-text-muted)' }}
                    >
                      {summary.completedLessons}/{summary.totalLessons} ({summary.percent}%)
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Lencana & Pencapaian */}
        <section aria-labelledby="account-achievements-heading">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2
              id="account-achievements-heading"
              className="text-sm font-extrabold tracking-wide uppercase"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {strings.accountAchievementsHeading}
            </h2>
            <span
              data-testid="account-achievements-summary"
              className="rounded-full border px-2.5 py-0.5 text-xs font-bold tabular-nums"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-accent)',
              }}
            >
              {achievements.filter((a) => a.unlocked).length}/{achievements.length}
            </span>
          </div>

          <div
            data-testid="account-achievements-grid"
            className="grid grid-cols-1 gap-3 md:grid-cols-2"
          >
            {achievements.map((item) => (
              <div
                key={item.id}
                data-testid={`achievement-${item.id}`}
                data-unlocked={item.unlocked ? 'true' : 'false'}
                className="flex min-w-0 items-center gap-3.5 rounded-[18px] border p-4 transition-colors"
                style={{
                  backgroundColor: item.unlocked
                    ? 'color-mix(in srgb, var(--app-surface) 88%, var(--app-accent-soft) 12%)'
                    : 'var(--app-surface)',
                  borderColor: item.unlocked ? 'var(--app-accent)' : 'var(--app-border)',
                }}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border"
                  style={{
                    backgroundColor: item.unlocked ? 'var(--app-accent-soft)' : 'var(--app-bg)',
                    borderColor: item.unlocked ? 'var(--app-accent)' : 'var(--app-border)',
                    opacity: item.unlocked ? 1 : 0.78,
                  }}
                >
                  <AchievementIcon id={item.id} unlocked={item.unlocked} />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-extrabold">
                      {strings.achievementTitles[item.id]}
                    </h3>
                    <span
                      className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tabular-nums"
                      style={{
                        backgroundColor: item.unlocked
                          ? 'var(--app-success-bg)'
                          : 'var(--app-bg)',
                        color: item.unlocked ? 'var(--app-success)' : 'var(--app-text-muted)',
                      }}
                    >
                      {item.unlocked
                        ? strings.accountUnlockedLabel
                        : `${item.current}/${item.target}`}
                    </span>
                  </div>

                  <p
                    className="mt-0.5 text-xs leading-snug"
                    style={{ color: 'var(--app-text-muted)' }}
                  >
                    {strings.achievementDescs[item.id]}
                  </p>

                  <div className="mt-2 flex items-center gap-2">
                    <div
                      className="h-2 min-w-0 flex-1 overflow-hidden rounded-full"
                      style={{ backgroundColor: 'var(--app-bg)' }}
                      role="progressbar"
                      aria-valuenow={item.percent}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${item.percent}%`,
                          backgroundColor: item.unlocked
                            ? 'var(--app-success)'
                            : 'var(--app-accent)',
                        }}
                      />
                    </div>
                    <span
                      className="shrink-0 text-[10px] font-bold tabular-nums"
                      style={{
                        color: item.unlocked ? 'var(--app-success)' : 'var(--app-text-muted)',
                      }}
                    >
                      +{item.pointBonus} {strings.points}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Minimalist Centered Legal Footer Strip (Privacy • Terms) */}
        <footer className="flex items-center justify-center gap-2 pt-2 text-xs">
          <button
            type="button"
            data-testid="account-privacy-link"
            onClick={() => {
              triggerFolderPopFeedback(soundOn, hapticsOn);
              onOpenLegalDoc('privacy');
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-2 font-medium transition-opacity hover:opacity-80"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {strings.legalPrivacyShort}
          </button>
          <span aria-hidden="true" className="select-none" style={{ color: 'var(--app-text-muted)' }}>
            &bull;
          </span>
          <button
            type="button"
            data-testid="account-terms-link"
            onClick={() => {
              triggerFolderPopFeedback(soundOn, hapticsOn);
              onOpenLegalDoc('terms');
            }}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg px-2 font-medium transition-opacity hover:opacity-80"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {strings.legalTermsShort}
          </button>
        </footer>
      </main>

      <ProfileEditSheet
        isOpen={isEditOpen}
        profile={progress.profile}
        strings={strings}
        soundEnabled={soundOn}
        hapticsEnabled={hapticsOn}
        onSaveProfile={onSaveProfile}
        onClose={() => setIsEditOpen(false)}
      />
    </div>
  );
};

export default AccountScreen;
