import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { getStrings } from '../l10n/strings';
import { Course, CourseMeta, UserProgress } from '../models/types';
import { triggerNativeHaptic } from '../services/audioService';
import { getCachedCourseById, loadCourseById } from '../services/courseRepository';
import { resolveCodeFontNumericSize } from '../theme/fonts';
import { getCourseMetaProgress, isUnitUnlocked } from '../utils/lessonEngine';
import { AppText } from './AppText';
import { FolderIcon3D } from './FolderIcon3D';
import { FolderPopup, NativeOriginRect } from './FolderPopup';
import { CloseIcon, LanguageIcon, LockIcon } from './Icons';

interface CheatSheetsLibraryModalProps {
  visible: boolean;
  originRect: NativeOriginRect | null;
  onFlightStateChange?: (ejected: boolean) => void;
  catalog: CourseMeta[];
  progress: UserProgress;
  onClose: () => void;
}

/**
 * Exact 1:1 native port of `../src/components/CheatSheetsLibraryModal.tsx`
 * rendered inside `FolderPopup` so tapping `Ringkasan Sintaks` springs directly
 * out of the 3D folder icon with 8 horizontal language tabs and 128 unit sheets.
 */
export const CheatSheetsLibraryModal: React.FC<CheatSheetsLibraryModalProps> = React.memo(({
  visible,
  originRect,
  onFlightStateChange,
  catalog,
  progress,
  onClose,
}) => {
  const { theme } = useTheme();
  const locale = progress.settings.locale;
  const strings = useMemo(() => getStrings(locale), [locale]);
  const hapticsOn = progress.settings.hapticsEnabled;
  const animOn = progress.settings.animationsEnabled;
  const codeFontSize = resolveCodeFontNumericSize(progress.settings.codeFontSize);

  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    progress.activeCourseId || catalog[0]?.id || 'python_basics'
  );
  const [loadedCourse, setLoadedCourse] = useState<Course | null>(() =>
    getCachedCourseById(progress.activeCourseId || catalog[0]?.id || 'python_basics')
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    if (progress.activeCourseId && catalog.some((c) => c.id === progress.activeCourseId)) {
      setSelectedCourseId(progress.activeCourseId);
    }
  }, [visible, progress.activeCourseId, catalog]);

  useEffect(() => {
    if (!visible || !selectedCourseId) return;
    const cached = getCachedCourseById(selectedCourseId);
    if (cached) {
      setLoadedCourse(cached);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    void loadCourseById(selectedCourseId).then((course) => {
      if (!active) return;
      setLoadedCourse(course);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [visible, selectedCourseId]);

  const unlockedStats = useMemo(() => {
    let unlocked = 0;
    let total = 0;
    for (const meta of catalog) {
      const prog = getCourseMetaProgress(meta, progress.completedLessonIds, progress.lessonStars);
      unlocked += prog.unlockedUnits;
      total += prog.totalUnits;
    }
    return { unlocked, total };
  }, [catalog, progress.completedLessonIds, progress.lessonStars]);

  return (
    <FolderPopup
      visible={visible}
      variant="syntax"
      originRect={originRect}
      animationsEnabled={animOn}
      onFlightStateChange={onFlightStateChange}
      onClose={onClose}
    >
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <View style={styles.headerLeft}>
          <FolderIcon3D variant="syntax" size={38} animationsEnabled={false} />
          <View style={styles.flexOne}>
            <AppText weight="bold" style={[styles.headerTitle, { color: theme.text }]} numberOfLines={1}>
              {strings.cheatSheetsLibrary}
            </AppText>
            <AppText weight="medium" tabular style={[styles.headerSub, { color: theme.textMuted }]}>
              {strings.unlockedUnitsLabel(unlockedStats.unlocked, unlockedStats.total)}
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

      {/* Single-row horizontal 8-language filter tabs */}
      <View style={[styles.tabStripWrap, { borderBottomColor: theme.border, backgroundColor: theme.bg }]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabStrip}
        >
          {catalog.map((meta) => {
            const isSelected = selectedCourseId === meta.id;
            return (
              <Pressable
                key={meta.id}
                onPress={() => {
                  if (!isSelected) {
                    void triggerNativeHaptic('selection', hapticsOn);
                    setSelectedCourseId(meta.id);
                  }
                }}
                style={[
                  styles.langTab,
                  {
                    backgroundColor: isSelected ? theme.accent : theme.surface,
                    borderColor: isSelected ? theme.accentDepth : theme.border,
                  },
                ]}
              >
                <LanguageIcon
                  languageKey={meta.languageKey}
                  size={15}
                  color={isSelected ? theme.onAccent : theme.text}
                />
                <AppText
                  weight="semiBold"
                  style={[styles.langTabText, { color: isSelected ? theme.onAccent : theme.text }]}
                  numberOfLines={1}
                >
                  {meta.title[locale]}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Unit cheat sheets body */}
      <ScrollView
        contentContainerStyle={styles.scrollBody}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {loading ? (
          <View style={styles.loaderWrap}>
            <ActivityIndicator size="small" color={theme.accent} />
            <AppText weight="medium" style={[styles.loadingText, { color: theme.textMuted }]}>
              {strings.loadingCourseModule}
            </AppText>
          </View>
        ) : !loadedCourse ? (
          <AppText weight="regular" style={[styles.emptyText, { color: theme.textMuted }]}>
            {strings.cheatSheetsEmpty}
          </AppText>
        ) : (
          loadedCourse.units.map((unit, unitIndex) => {
            const unlocked = isUnitUnlocked(loadedCourse, unitIndex, progress.completedLessonIds);
            return (
              <View
                key={unit.id}
                style={[
                  styles.unitCard,
                  {
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                    opacity: unlocked ? 1 : 0.72,
                  },
                ]}
              >
                <View style={styles.unitHeaderRow}>
                  <View style={styles.flexOne}>
                    <AppText weight="bold" style={[styles.unitEyebrow, { color: theme.accent }]}>
                      {strings.unitLabel(unitIndex + 1).toUpperCase()}
                    </AppText>
                    <AppText weight="bold" style={[styles.unitTitle, { color: theme.text }]}>
                      {unit.cheatSheet.title[locale]}
                    </AppText>
                  </View>

                  {!unlocked && (
                    <View
                      style={[
                        styles.lockedPill,
                        { backgroundColor: theme.surface, borderColor: theme.border },
                      ]}
                    >
                      <LockIcon size={12} color={theme.textMuted} />
                      <AppText weight="semiBold" style={[styles.lockedText, { color: theme.textMuted }]}>
                        {strings.lessonStatusLocked}
                      </AppText>
                    </View>
                  )}
                </View>

                {!unlocked ? (
                  <AppText weight="regular" style={[styles.lockedHint, { color: theme.textMuted }]}>
                    {strings.unitLockedHint}
                  </AppText>
                ) : (
                  <View style={styles.rulesList}>
                    {unit.cheatSheet.rules.map((rule, idx) => (
                      <View
                        key={idx}
                        style={[
                          styles.ruleCard,
                          { backgroundColor: theme.surface, borderColor: theme.border },
                        ]}
                      >
                        <AppText weight="bold" style={[styles.ruleTitle, { color: theme.text }]}>
                          {rule.title[locale]}
                        </AppText>
                        <AppText weight="regular" style={[styles.ruleDesc, { color: theme.textMuted }]}>
                          {rule.description[locale]}
                        </AppText>
                        <View
                          style={[
                            styles.codeBox,
                            { backgroundColor: theme.codeBg, borderColor: theme.border },
                          ]}
                        >
                          <AppText
                            mono
                            weight="medium"
                            style={{
                              color: theme.text,
                              fontSize: codeFontSize - 1,
                              lineHeight: Math.round((codeFontSize - 1) * 1.48),
                            }}
                          >
                            {rule.syntax}
                          </AppText>
                        </View>
                      </View>
                    ))}

                    {unit.cheatSheet.exampleCode ? (
                      <View
                        style={[
                          styles.ruleCard,
                          { backgroundColor: theme.surfaceElevated, borderColor: theme.border },
                        ]}
                      >
                        <AppText weight="bold" style={[styles.unitEyebrow, { color: theme.accent }]}>
                          {unit.cheatSheet.exampleTitle[locale].toUpperCase()}
                        </AppText>
                        <View
                          style={[
                            styles.codeBox,
                            { backgroundColor: theme.codeBg, borderColor: theme.border },
                          ]}
                        >
                          <AppText
                            mono
                            weight="regular"
                            style={{
                              color: theme.text,
                              fontSize: codeFontSize - 1,
                              lineHeight: Math.round((codeFontSize - 1) * 1.48),
                            }}
                          >
                            {unit.cheatSheet.exampleCode}
                          </AppText>
                        </View>
                      </View>
                    ) : null}
                  </View>
                )}
              </View>
            );
          })
        )}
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
  tabStripWrap: {
    borderBottomWidth: 1,
    paddingVertical: 10,
  },
  tabStrip: {
    paddingHorizontal: 16,
    gap: 8,
  },
  langTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 40,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  langTabText: { fontSize: 12 },
  scrollBody: {
    padding: 15,
    gap: 14,
    paddingBottom: 28,
  },
  loaderWrap: {
    paddingVertical: 40,
    alignItems: 'center',
    gap: 10,
  },
  loadingText: { fontSize: 12 },
  emptyText: { textAlign: 'center', paddingVertical: 30, fontSize: 13.5 },
  unitCard: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  unitHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  unitEyebrow: { fontSize: 10.5, letterSpacing: 0.7 },
  unitTitle: { fontSize: 15, marginTop: 2 },
  lockedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  lockedText: { fontSize: 11 },
  lockedHint: { fontSize: 12.5, lineHeight: 18 },
  rulesList: { gap: 10 },
  ruleCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    gap: 6,
  },
  ruleTitle: { fontSize: 13.5 },
  ruleDesc: { fontSize: 12, lineHeight: 17 },
  codeBox: {
    borderRadius: 8,
    borderWidth: 1,
    padding: 10,
    marginTop: 2,
  },
});
