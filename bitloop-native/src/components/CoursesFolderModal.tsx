import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getStrings } from '../l10n/strings';
import { CourseMeta, UserProgress } from '../models/types';
import { triggerNativeHaptic } from '../services/audioService';
import { getCourseMetaProgress, getTotalStars } from '../utils/lessonEngine';
import { AppText } from './AppText';
import { FolderIcon3D } from './FolderIcon3D';
import { FolderPopup, NativeOriginRect } from './FolderPopup';
import { TactilePressable } from './TactileButton';
import {
  ChevronIcon,
  CloseIcon,
  CoinsIcon,
  LanguageIcon,
  PlayIcon,
  StarIcon,
} from './Icons';

interface CoursesFolderModalProps {
  visible: boolean;
  originRect: NativeOriginRect | null;
  onFlightStateChange?: (ejected: boolean) => void;
  catalog: CourseMeta[];
  progress: UserProgress;
  onSelectCourse: (courseId: string) => void;
  onContinueActiveCourse: () => void;
  onOpenPointShop: () => void;
  onClose: () => void;
}

interface CourseCatalogRowProps {
  meta: CourseMeta;
  locale: UserProgress['settings']['locale'];
  isActive: boolean;
  summary: ReturnType<typeof getCourseMetaProgress>;
  hapticsOn: boolean;
  onPress: (courseId: string) => void;
}

const CourseCatalogRow: React.FC<CourseCatalogRowProps> = React.memo(
  ({ meta, locale, isActive, summary, hapticsOn, onPress }) => {
    const { theme } = useTheme();
    return (
      <TactilePressable
        onPress={() => {
          void triggerNativeHaptic('selection', hapticsOn);
          onPress(meta.id);
        }}
        style={[
          styles.courseCard,
          {
            backgroundColor: theme.bg,
            borderColor: isActive ? theme.accent : theme.border,
          },
        ]}
      >
        <View
          style={[
            styles.langBadge,
            {
              backgroundColor: isActive ? theme.accent : theme.accentSoft,
            },
          ]}
        >
          <LanguageIcon
            languageKey={meta.languageKey}
            size={20}
            color={isActive ? theme.onAccent : theme.accent}
          />
        </View>

        <View style={styles.flexOne}>
          <View style={styles.courseTopRow}>
            <AppText weight="bold" style={[styles.courseTitle, { color: theme.text }]} numberOfLines={1}>
              {meta.title[locale]}
            </AppText>
            <View style={styles.starsInline}>
              <StarIcon size={12} color={theme.warning} filled />
              <AppText weight="semiBold" tabular style={[styles.starsText, { color: theme.warning }]}>
                {summary.earnedStars}/{summary.maxStars}
              </AppText>
            </View>
          </View>

          <AppText weight="regular" style={[styles.courseSub, { color: theme.textMuted }]} numberOfLines={1}>
            {meta.subtitle[locale]}
          </AppText>

          <View style={styles.progressRow}>
            <View style={[styles.barTrack, { backgroundColor: theme.surfaceElevated }]}>
              <View
                style={[
                  styles.barFill,
                  { width: `${summary.percent}%`, backgroundColor: theme.accent },
                ]}
              />
            </View>
            <AppText weight="semiBold" tabular style={[styles.barCount, { color: theme.textMuted }]}>
              {summary.completedLessons}/{summary.totalLessons}
            </AppText>
          </View>
        </View>

        <ChevronIcon direction="right" size={16} color={theme.textMuted} />
      </TactilePressable>
    );
  }
);

/**
 * Exact 1:1 native port of `../src/components/CoursesFolderModal.tsx`
 * rendered inside `FolderPopup` so it opens cleanly from `FolderIcon3D`.
 */
export const CoursesFolderModal: React.FC<CoursesFolderModalProps> = React.memo(({
  visible,
  originRect,
  onFlightStateChange,
  catalog,
  progress,
  onSelectCourse,
  onContinueActiveCourse,
  onOpenPointShop,
  onClose,
}) => {
  const { theme } = useTheme();
  const locale = progress.settings.locale;
  const strings = useMemo(() => getStrings(locale), [locale]);
  const hapticsOn = progress.settings.hapticsEnabled;
  const animOn = progress.settings.animationsEnabled;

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
      visible={visible}
      variant="courses"
      originRect={originRect}
      animationsEnabled={animOn}
      onFlightStateChange={onFlightStateChange}
      onClose={onClose}
    >
      {/* Unified 3D Folder Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <View style={styles.headerLeft}>
          <FolderIcon3D variant="courses" size={38} animationsEnabled={false} />
          <View style={styles.flexOne}>
            <AppText weight="bold" style={[styles.headerTitle, { color: theme.text }]} numberOfLines={1}>
              {strings.allCourses}
            </AppText>
            <AppText
              weight="medium"
              tabular
              style={[styles.headerSub, { color: theme.textMuted }]}
              numberOfLines={1}
            >
              {catalog.length} {locale === 'id' ? 'bahasa' : 'languages'} / {totalUnits}{' '}
              {locale === 'id' ? 'unit' : 'units'} • {totalStars} {strings.starsLabel.toLowerCase()}
            </AppText>
          </View>
        </View>

        <Pressable
          onPress={() => {
            void triggerNativeHaptic('selection', hapticsOn);
            onClose();
          }}
          accessibilityLabel={strings.close}
          style={[
            styles.closeBtn,
            { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
          ]}
        >
          <CloseIcon size={19} color={theme.text} />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollBody}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Active Course Resume Strip */}
        {activeCourse && activeSummary && (
          <View
            style={[
              styles.resumeStrip,
              { backgroundColor: theme.bg, borderColor: theme.accent },
            ]}
          >
            <View style={styles.resumeTopRow}>
              <View style={[styles.langBadge, { backgroundColor: theme.accent }]}>
                <LanguageIcon
                  languageKey={activeCourse.languageKey}
                  size={20}
                  color={theme.onAccent}
                />
              </View>
              <View style={styles.flexOne}>
                <AppText weight="bold" style={[styles.resumeEyebrow, { color: theme.accent }]}>
                  {strings.continueLearning.toUpperCase()}
                </AppText>
                <AppText weight="extraBold" style={[styles.resumeTitle, { color: theme.text }]} numberOfLines={1}>
                  {activeCourse.title[locale]}
                </AppText>
                <AppText weight="medium" tabular style={[styles.resumeMeta, { color: theme.textMuted }]}>
                  {activeSummary.completedLessons}/{activeSummary.totalLessons} ({activeSummary.percent}%)
                </AppText>
              </View>
            </View>

            <View style={styles.resumeActions}>
              <TactilePressable
                onPress={() => {
                  void triggerNativeHaptic('tap', hapticsOn);
                  onClose();
                  onOpenPointShop();
                }}
                style={[
                  styles.shopChip,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <CoinsIcon size={14} color={theme.accent} />
                <AppText weight="bold" tabular style={[styles.shopChipText, { color: theme.text }]}>
                  {progress.points}
                </AppText>
              </TactilePressable>

              <View style={styles.flexOne}>
                <TactilePressable
                  onPress={() => {
                    void triggerNativeHaptic('tap', hapticsOn);
                    onClose();
                    onContinueActiveCourse();
                  }}
                  style={[
                    styles.resumeBtn,
                    { backgroundColor: theme.accent, borderColor: theme.accentDepth },
                  ]}
                >
                  <PlayIcon size={13} color={theme.onAccent} filled />
                  <AppText weight="bold" style={[styles.resumeBtnText, { color: theme.onAccent }]} numberOfLines={1}>
                    {strings.startNextLesson}
                  </AppText>
                </TactilePressable>
              </View>
            </View>
          </View>
        )}

        {/* 8-Language Course Catalog List */}
        <View style={styles.courseList}>
          {catalog.map((meta) => {
            const summary = getCourseMetaProgress(
              meta,
              progress.completedLessonIds,
              progress.lessonStars
            );
            return (
              <CourseCatalogRow
                key={meta.id}
                meta={meta}
                locale={locale}
                isActive={activeCourse?.id === meta.id}
                summary={summary}
                hapticsOn={hapticsOn}
                onPress={(courseId) => {
                  onClose();
                  onSelectCourse(courseId);
                }}
              />
            );
          })}
        </View>
      </ScrollView>
    </FolderPopup>
  );
});

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerTitle: { fontSize: 17 },
  headerSub: { fontSize: 11.5, marginTop: 1 },
  closeBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollBody: {
    padding: 15,
    gap: 14,
    paddingBottom: 24,
  },
  resumeStrip: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  resumeTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  langBadge: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resumeEyebrow: { fontSize: 10.5, letterSpacing: 0.6 },
  resumeTitle: { fontSize: 14.5, marginTop: 1 },
  resumeMeta: { fontSize: 11.5, marginTop: 1 },
  resumeActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  shopChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 42,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  shopChipText: { fontSize: 12 },
  resumeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    minHeight: 42,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderBottomWidth: 3,
  },
  resumeBtnText: { fontSize: 12 },
  courseList: { gap: 10 },
  courseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 16,
    borderWidth: 1,
    padding: 12,
  },
  courseTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  courseTitle: { fontSize: 14, flex: 1 },
  starsInline: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  starsText: { fontSize: 11 },
  courseSub: { fontSize: 11.5, marginTop: 2 },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 7,
  },
  barTrack: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 999,
  },
  barCount: { fontSize: 11 },
});
