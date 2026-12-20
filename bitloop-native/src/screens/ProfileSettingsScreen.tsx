import React, { useEffect, useMemo, useState } from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { GITHUB_CONFIG } from '../config/githubConfig';
import { getStrings } from '../l10n/strings';
import {
  AppSettings,
  AvatarConfig,
  CourseMeta,
  UserProgress,
} from '../models/types';
import { triggerNativeHaptic } from '../services/audioService';
import {
  exportProgressBackupJson,
  importProgressBackupJson,
} from '../services/storageService';
import { resolveTextFontStyle } from '../theme/typography';
import { computeAchievements } from '../utils/leagueEngine';
type ComputedBadge = ReturnType<typeof computeAchievements>[number];
import { getCourseMetaProgress, getTotalStars } from '../utils/lessonEngine';
import { formatLocalDate } from '../utils/timeLocale';
import { AchievementBadgeIcon } from '../components/AchievementBadgeIcon';
import { AppText } from '../components/AppText';
import { LeagueEmblem } from '../components/LeagueEmblem';
import { ProfileEditSheet } from '../components/ProfileEditSheet';
import { SettingsBottomSheet } from '../components/SettingsBottomSheet';
import { SlideUpSheet } from '../components/SlideUpSheet';
import { TactilePressable } from '../components/TactileButton';
import { UserAvatar } from '../components/UserAvatar';
import {
  CloseIcon,
  FlameIcon,
  LanguageIcon,
  PencilIcon,
  SettingsIcon,
  StarIcon,
  ZapIcon,
} from '../components/Icons';

interface ProfileSettingsScreenProps {
  progress: UserProgress;
  catalog: CourseMeta[];
  initialModal?: 'import' | null;
  onClearInitialModal?: () => void;
  onSelectCourse: (courseId: string) => void;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onUpdateProfile: (patch: {
    displayName: string;
    username: string;
    avatar: AvatarConfig;
  }) => void;
  onClaimAchievementBonus: () => number;
  onRestoredProgress: (restored: UserProgress) => void;
  onResetProgress: () => void;
  onWipeData: () => Promise<void>;
}

export const ProfileSettingsScreen: React.FC<ProfileSettingsScreenProps> = React.memo(({
  progress,
  catalog,
  initialModal = null,
  onClearInitialModal,
  onSelectCourse,
  onUpdateSettings,
  onUpdateProfile,
  onClaimAchievementBonus,
  onRestoredProgress,
  onResetProgress,
  onWipeData,
}) => {
  const { theme, fonts } = useTheme();
  const { settings } = progress;
  const locale = settings.locale;
  const strings = useMemo(() => getStrings(locale), [locale]);
  const hapticsOn = settings.hapticsEnabled;
  const animOn = settings.animationsEnabled;

  const [settingsSheetOpen, setSettingsSheetOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | null>(null);
  const [selectedBadge, setSelectedBadge] = useState<ComputedBadge | null>(null);
  const [claimToast, setClaimToast] = useState<string | null>(null);

  const [importSheetOpen, setImportSheetOpen] = useState(false);
  const [importText, setImportText] = useState('');
  const [backupNotice, setBackupNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialModal === 'import') {
      setImportSheetOpen(true);
      onClearInitialModal?.();
    }
  }, [initialModal, onClearInitialModal]);

  const totalStars = useMemo(() => getTotalStars(progress.lessonStars), [progress.lessonStars]);
  const badges = useMemo(() => computeAchievements(progress, catalog), [progress, catalog]);
  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;
  const unclaimedCount = badges.filter(
    (b) => b.unlocked && !(progress.claimedAchievementIds ?? []).includes(b.id)
  ).length;

  const activeCourses = useMemo(() => {
    const ids = new Set<string>([progress.activeCourseId]);
    for (const id of progress.recentCourseIds ?? []) ids.add(id);
    const completedSet = new Set(progress.completedLessonIds);
    for (const meta of catalog) {
      if (meta.unitLessonIds.some((u) => u.some((l) => completedSet.has(l)))) {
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

  const handleExportBackup = async () => {
    void triggerNativeHaptic('tap', hapticsOn);
    const json = await exportProgressBackupJson(progress);
    await Share.share({ message: json, title: 'Bitloop Progress Backup JSON' });
  };

  const handleImportSubmit = async () => {
    const res = await importProgressBackupJson(importText);
    if (res.valid && res.progress) {
      void triggerNativeHaptic('levelUp', hapticsOn);
      onRestoredProgress(res.progress);
      setImportSheetOpen(false);
      setImportText('');
      setBackupNotice(null);
    } else {
      void triggerNativeHaptic('wrong', hapticsOn);
      setBackupNotice(res.error ?? strings.importErrorInvalid);
    }
  };

  const monoInputFont = resolveTextFontStyle(fonts, 'semiBold', true);

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.scrollBody} showsVerticalScrollIndicator={false}>
        {/* 1. Profile Header Card (Exact 1:1 AccountScreen.tsx: Squircle Avatar + Name + @username + Joined + Edit + Top-Right Gear) */}
        <View style={[styles.profileHeroCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
          {/* Direct Pressable at top-right: 44x44 hit box strictly aligned, ZERO Reanimated absolute leak */}
          <Pressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsOn);
              setSettingsSheetOpen(true);
            }}
            accessibilityRole="button"
            accessibilityLabel={strings.settings}
            hitSlop={8}
            style={({ pressed }) => [
              styles.gearBtn,
              {
                backgroundColor: theme.bg,
                borderColor: theme.border,
                opacity: pressed ? 0.78 : 1,
                transform: [{ scale: pressed ? 0.94 : 1 }],
              },
            ]}
          >
            <SettingsIcon size={20} color={theme.text} />
          </Pressable>

          <UserAvatar config={progress.profile.avatar} size={84} shape="squircle" />

          <AppText weight="extraBold" style={[styles.profileName, { color: theme.text }]} numberOfLines={1}>
            {progress.profile.displayName || 'Coder'}
          </AppText>
          <AppText weight="semiBold" style={[styles.profileUser, { color: theme.accent }]} numberOfLines={1}>
            @{progress.profile.username || 'coder'}
          </AppText>
          <AppText weight="medium" style={[styles.joinedLabel, { color: theme.textMuted }]}>
            {strings.accountJoinedLabel(formatLocalDate(progress.profile.joinedAt, locale))}
          </AppText>

          <TactilePressable
            containerStyle={styles.fullWidth}
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsOn);
              setEditProfileOpen(true);
            }}
            style={[styles.editProfileBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
          >
            <PencilIcon size={15} color={theme.accent} />
            <AppText weight="bold" style={[styles.editProfileText, { color: theme.text }]}>
              {strings.accountEditProfileBtn}
            </AppText>
          </TactilePressable>
        </View>

        {/* 2. RINGKASAN (2x2 Grid) */}
        <View style={styles.sectionBlock}>
          <AppText weight="extraBold" style={[styles.groupHeading, { color: theme.textMuted }]}>
            {strings.accountSummaryHeading.toUpperCase()}
          </AppText>
          <View style={styles.summaryGrid}>
            <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={styles.summaryLabelRow}>
                <FlameIcon size={15} color={theme.warning} />
                <AppText weight="semiBold" style={[styles.summaryLabel, { color: theme.textMuted }]} numberOfLines={1}>
                  {strings.streak}
                </AppText>
              </View>
              <AppText weight="extraBold" tabular style={[styles.summaryVal, { color: theme.text }]}>
                {progress.streak}{' '}
                <AppText weight="medium" style={{ fontSize: 12, color: theme.textMuted }}>
                  {strings.days}
                </AppText>
              </AppText>
            </View>

            <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={styles.summaryLabelRow}>
                <ZapIcon size={15} color={theme.accent} />
                <AppText weight="semiBold" style={[styles.summaryLabel, { color: theme.textMuted }]} numberOfLines={1}>
                  {strings.totalXp}
                </AppText>
              </View>
              <AppText weight="extraBold" tabular style={[styles.summaryVal, { color: theme.text }]}>
                {progress.xp} XP
              </AppText>
            </View>

            <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={styles.summaryLabelRow}>
                <LeagueEmblem tier={progress.league.tier} size={18} />
                <AppText weight="semiBold" style={[styles.summaryLabel, { color: theme.textMuted }]} numberOfLines={1}>
                  {strings.accountCurrentLeague}
                </AppText>
              </View>
              <AppText weight="extraBold" style={[styles.summaryValSmall, { color: theme.text }]} numberOfLines={1}>
                {strings.leagueNames[progress.league.tier]}
              </AppText>
            </View>

            <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <View style={styles.summaryLabelRow}>
                <StarIcon size={15} color={theme.warning} filled />
                <AppText weight="semiBold" style={[styles.summaryLabel, { color: theme.textMuted }]} numberOfLines={1}>
                  {strings.totalStars}
                </AppText>
              </View>
              <AppText weight="extraBold" tabular style={[styles.summaryVal, { color: theme.text }]}>
                {totalStars}
              </AppText>
            </View>
          </View>
        </View>

        {/* 3. KURSUS AKTIF */}
        <View style={styles.sectionBlock}>
          <AppText weight="extraBold" style={[styles.groupHeading, { color: theme.textMuted }]}>
            {strings.accountActiveCoursesHeading.toUpperCase()}
          </AppText>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.coursesStrip}>
            {activeCourses.map(({ meta, summary }) => (
              <TactilePressable
                key={meta.id}
                onPress={() => {
                  void triggerNativeHaptic('selection', hapticsOn);
                  onSelectCourse(meta.id);
                }}
                style={[
                  styles.activeCourseChip,
                  {
                    backgroundColor: theme.surface,
                    borderColor: meta.id === progress.activeCourseId ? theme.accent : theme.border,
                  },
                ]}
              >
                <View style={[styles.courseIconBox, { backgroundColor: theme.accentSoft }]}>
                  <LanguageIcon languageKey={meta.languageKey} size={17} color={theme.accent} />
                </View>
                <View>
                  <AppText weight="extraBold" style={[styles.courseChipTitle, { color: theme.text }]}>
                    {meta.title[locale]}
                  </AppText>
                  <AppText weight="semiBold" tabular style={[styles.courseChipMeta, { color: theme.textMuted }]}>
                    {summary.completedLessons}/{summary.totalLessons} ({summary.percent}%)
                  </AppText>
                </View>
              </TactilePressable>
            ))}
          </ScrollView>
        </View>

        {/* 4. LENCANA & PENCAPAIAN */}
        <View style={styles.sectionBlock}>
          <View style={styles.rowBetween}>
            <AppText weight="extraBold" style={[styles.groupHeading, { color: theme.textMuted }]}>
              {strings.accountAchievementsHeading.toUpperCase()}
            </AppText>
            <View style={styles.badgeHeaderRight}>
              <View style={[styles.countPill, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <AppText weight="bold" tabular style={{ fontSize: 11.5, color: theme.accent }}>
                  {unlockedBadgesCount}/{badges.length}
                </AppText>
              </View>
              {unclaimedCount > 0 && (
                <TactilePressable
                  onPress={() => {
                    const earned = onClaimAchievementBonus();
                    void triggerNativeHaptic('levelUp', hapticsOn);
                    if (earned > 0) {
                      setClaimToast(`+${earned} ${strings.points}`);
                      setTimeout(() => setClaimToast(null), 2200);
                    }
                  }}
                  style={[styles.claimBadgeBtn, { backgroundColor: theme.accent, borderColor: theme.accentDepth }]}
                >
                  <AppText weight="extraBold" style={{ fontSize: 11, color: theme.onAccent }}>
                    {locale === 'id' ? `Klaim (${unclaimedCount})` : `Claim (${unclaimedCount})`}
                  </AppText>
                </TactilePressable>
              )}
            </View>
          </View>

          {claimToast && (
            <View style={[styles.toastPill, { backgroundColor: theme.successBg, borderColor: theme.successBorder }]}>
              <AppText weight="bold" style={{ fontSize: 12, color: theme.success }}>
                {claimToast}
              </AppText>
            </View>
          )}

          <View style={styles.badgesColumn}>
            {badges.map((badge) => (
              <Pressable
                key={badge.id}
                onPress={() => {
                  setSelectedBadge(badge);
                  if (hapticsOn) {
                    queueMicrotask(() => void triggerNativeHaptic('selection', true));
                  }
                }}
                style={({ pressed }) => [
                  styles.badgeFullCard,
                  {
                    backgroundColor: badge.unlocked ? theme.accentSoft : theme.surface,
                    borderColor: badge.unlocked ? theme.accent : theme.border,
                    opacity: pressed ? 0.86 : 1,
                  },
                ]}
              >
                <View
                  style={[
                    styles.badgeIconBox,
                    {
                      backgroundColor: badge.unlocked ? theme.accentSoft : theme.bg,
                      borderColor: badge.unlocked ? theme.accent : theme.border,
                      opacity: badge.unlocked ? 1 : 0.78,
                    },
                  ]}
                >
                  <AchievementBadgeIcon id={badge.id} unlocked={badge.unlocked} size={20} />
                </View>

                <View style={styles.badgeTextCol}>
                  <View style={styles.rowBetween}>
                    <AppText weight="extraBold" style={[styles.badgeFullTitle, { color: theme.text }]} numberOfLines={1}>
                      {strings.achievementTitles[badge.id]}
                    </AppText>
                    <View
                      style={[
                        styles.badgeStatusPill,
                        { backgroundColor: badge.unlocked ? theme.successBg : theme.bg },
                      ]}
                    >
                      <AppText
                        weight="bold"
                        tabular
                        style={{ fontSize: 10, color: badge.unlocked ? theme.success : theme.textMuted }}
                      >
                        {badge.unlocked
                          ? strings.accountUnlockedLabel.toUpperCase()
                          : `${badge.current}/${badge.target}`}
                      </AppText>
                    </View>
                  </View>

                  <AppText weight="regular" style={[styles.badgeDesc, { color: theme.textMuted }]}>
                    {strings.achievementDescs[badge.id]}
                  </AppText>

                  <View style={styles.badgeProgressRow}>
                    <View style={[styles.badgeBarTrack, { backgroundColor: theme.bg }]}>
                      <View
                        style={[
                          styles.badgeBarFill,
                          {
                            width: `${badge.percent}%`,
                            backgroundColor: badge.unlocked ? theme.success : theme.accent,
                          },
                        ]}
                      />
                    </View>
                    <AppText
                      weight="bold"
                      tabular
                      style={{ fontSize: 10.5, color: badge.unlocked ? theme.success : theme.textMuted }}
                    >
                      +{badge.pointBonus} {strings.points}
                    </AppText>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* 5. Centered Legal Footer Strip (Privasi · Ketentuan) */}
        <View style={styles.legalFooter}>
          <Pressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsOn);
              setLegalDoc('privacy');
            }}
            style={styles.legalLinkBtn}
          >
            <AppText weight="medium" style={[styles.legalLinkText, { color: theme.textMuted }]}>
              {strings.legalPrivacyShort}
            </AppText>
          </Pressable>
          <AppText weight="medium" style={{ color: theme.textMuted, fontSize: 12 }}>
            ·
          </AppText>
          <Pressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsOn);
              setLegalDoc('terms');
            }}
            style={styles.legalLinkBtn}
          >
            <AppText weight="medium" style={[styles.legalLinkText, { color: theme.textMuted }]}>
              {strings.legalTermsShort}
            </AppText>
          </Pressable>
        </View>
      </ScrollView>

      {/* Full 1:1 Pengaturan Slide-Up Bottom Sheet */}
      <SettingsBottomSheet
        visible={settingsSheetOpen}
        progress={progress}
        strings={strings}
        onUpdateSettings={onUpdateSettings}
        onExportBackup={handleExportBackup}
        onOpenImportBackup={() => setImportSheetOpen(true)}
        onResetProgress={onResetProgress}
        onWipeData={onWipeData}
        onClose={() => setSettingsSheetOpen(false)}
      />

      {/* Edit Profile & Avatar Studio SlideUpSheet */}
      <ProfileEditSheet
        visible={editProfileOpen}
        profile={progress.profile}
        strings={strings}
        soundEnabled={settings.soundEnabled}
        hapticsEnabled={hapticsOn}
        animationsEnabled={animOn}
        onSaveProfile={onUpdateProfile}
        onClose={() => setEditProfileOpen(false)}
      />

      {/* Import Progress JSON SlideUpSheet */}
      <SlideUpSheet
        visible={importSheetOpen}
        onClose={() => setImportSheetOpen(false)}
        animationsEnabled={animOn}
        maxHeightRatio={0.78}
      >
        <View style={[styles.sheetHeader, { borderBottomColor: theme.border }]}>
          <AppText weight="extraBold" style={[styles.sheetTitle, { color: theme.text }]}>
            {strings.importSheetTitle}
          </AppText>
          <Pressable
            onPress={() => setImportSheetOpen(false)}
            style={[styles.closeBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
          >
            <CloseIcon size={18} color={theme.text} />
          </Pressable>
        </View>
        <View style={styles.sheetPadBody}>
          <AppText style={{ fontSize: 12.5, lineHeight: 18, color: theme.textMuted }}>
            {strings.importSheetDesc}
          </AppText>
          <TextInput
            value={importText}
            onChangeText={setImportText}
            multiline
            placeholder='{"schemaVersion": 5, ...}'
            placeholderTextColor={theme.textMuted}
            textAlignVertical="top"
            maxFontSizeMultiplier={1.15}
            style={[
              styles.importInput,
              monoInputFont,
              { backgroundColor: theme.codeBg, borderColor: theme.border, color: theme.text },
            ]}
          />
          {backupNotice && (
            <AppText weight="semiBold" style={{ fontSize: 12, color: theme.error }}>
              {backupNotice}
            </AppText>
          )}
          <TactilePressable
            onPress={() => void handleImportSubmit()}
            style={[styles.primaryBtn, { backgroundColor: theme.accent, borderColor: theme.accentDepth }]}
          >
            <AppText weight="extraBold" style={[styles.primaryBtnText, { color: theme.onAccent }]}>
              {locale === 'id' ? 'Pulihkan Progres' : 'Restore Progress'}
            </AppText>
          </TactilePressable>
        </View>
      </SlideUpSheet>

      {/* Badge Showcase Detail SlideUpSheet */}
      <SlideUpSheet
        visible={Boolean(selectedBadge)}
        onClose={() => setSelectedBadge(null)}
        animationsEnabled={animOn}
        maxHeightRatio={0.55}
      >
        {selectedBadge ? (
          <>
            <View style={[styles.sheetHeader, { borderBottomColor: theme.border }]}>
              <View style={styles.sheetBadgeTitleRow}>
                <View
                  style={[
                    styles.badgeIconBoxSm,
                    {
                      backgroundColor: selectedBadge.unlocked ? theme.accentSoft : theme.bg,
                      borderColor: selectedBadge.unlocked ? theme.accent : theme.border,
                    },
                  ]}
                >
                  <AchievementBadgeIcon id={selectedBadge.id} unlocked={selectedBadge.unlocked} size={18} />
                </View>
                <AppText weight="extraBold" numberOfLines={1} style={[styles.sheetTitle, { flex: 1, color: theme.text }]}>
                  {strings.achievementTitles[selectedBadge.id]}
                </AppText>
              </View>
              <Pressable
                onPress={() => setSelectedBadge(null)}
                style={[styles.closeBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
              >
                <CloseIcon size={18} color={theme.text} />
              </Pressable>
            </View>
            <View style={styles.sheetPadBody}>
              <AppText style={{ fontSize: 13.5, lineHeight: 20, color: theme.textMuted }}>
                {strings.achievementDescs[selectedBadge.id]}
              </AppText>
              <View style={styles.badgeProgressRow}>
                <View style={[styles.badgeBarTrack, { backgroundColor: theme.bg, height: 10 }]}>
                  <View
                    style={[
                      styles.badgeBarFill,
                      {
                        width: `${selectedBadge.percent}%`,
                        backgroundColor: selectedBadge.unlocked ? theme.success : theme.accent,
                      },
                    ]}
                  />
                </View>
                <AppText weight="bold" tabular style={{ fontSize: 12.5, color: theme.text }}>
                  {selectedBadge.current}/{selectedBadge.target} ({selectedBadge.percent}%)
                </AppText>
              </View>
              <View style={[styles.rowBetween, { marginTop: 4 }]}>
                <AppText weight="semiBold" style={{ fontSize: 12.5, color: theme.textMuted }}>
                  {locale === 'id' ? 'Hadiah Lencana' : 'Badge Reward'}
                </AppText>
                <AppText weight="extraBold" tabular style={{ fontSize: 14, color: theme.accent }}>
                  +{selectedBadge.pointBonus} {strings.points}
                </AppText>
              </View>
              {selectedBadge.unlocked &&
                !(progress.claimedAchievementIds ?? []).includes(selectedBadge.id) && (
                  <TactilePressable
                    onPress={() => {
                      const earned = onClaimAchievementBonus();
                      void triggerNativeHaptic('levelUp', hapticsOn);
                      setSelectedBadge(null);
                      if (earned > 0) {
                        setClaimToast(`+${earned} ${strings.points}`);
                        setTimeout(() => setClaimToast(null), 2200);
                      }
                    }}
                    style={[
                      styles.primaryBtn,
                      { backgroundColor: theme.accent, borderColor: theme.accentDepth },
                    ]}
                  >
                    <AppText weight="extraBold" style={[styles.primaryBtnText, { color: theme.onAccent }]}>
                      {locale === 'id' ? 'Klaim Bonus Poin' : 'Claim Bonus Points'}
                    </AppText>
                  </TactilePressable>
                )}
            </View>
          </>
        ) : null}
      </SlideUpSheet>

      {/* Legal Doc (Privasi / Ketentuan) SlideUpSheet */}
      <SlideUpSheet
        visible={Boolean(legalDoc)}
        onClose={() => setLegalDoc(null)}
        animationsEnabled={animOn}
        maxHeightRatio={0.75}
      >
        <View style={[styles.sheetHeader, { borderBottomColor: theme.border }]}>
          <AppText weight="extraBold" style={[styles.sheetTitle, { color: theme.text }]}>
            {legalDoc === 'privacy' ? strings.legalPrivacyTitle : strings.legalTermsTitle}
          </AppText>
          <Pressable
            onPress={() => setLegalDoc(null)}
            style={[styles.closeBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
          >
            <CloseIcon size={18} color={theme.text} />
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.sheetPadBody} showsVerticalScrollIndicator={false}>
          <AppText style={{ fontSize: 13.5, lineHeight: 21, color: theme.textMuted }}>
            {legalDoc === 'privacy'
              ? locale === 'id'
                ? 'Bitloop menyimpan seluruh progres belajar, XP, streak, avatar, dan pengaturan secara lokal di perangkatmu tanpa akun wajib atau pelacakan iklan. Jika kamu mengikuti Liga Mingguan, hanya nama tampilan, username, konfigurasi avatar, dan XP mingguan yang disinkronkan ke papan liga anonim menggunakan ID perangkat acak.'
                : 'Bitloop stores your learning progress, XP, streak, avatar, and settings locally on your device with no required account or ad tracking. If you participate in the Weekly League, only your display name, username, avatar config, and weekly XP are synced to the anonymous leaderboard using a random device ID.'
              : locale === 'id'
                ? 'Bitloop disediakan gratis untuk belajar pemrograman di bawah lisensi CC BY-NC-SA 4.0 oleh gueawan (@gueawan). Kamu bebas memakai dan memodifikasi untuk kebutuhan non-komersial dengan atribusi yang jelas. Penggunaan komersial memerlukan izin tertulis.'
                : 'Bitloop is provided free for coding practice under the CC BY-NC-SA 4.0 license by gueawan (@gueawan). You may use and modify it for non-commercial purposes with proper attribution. Commercial use requires written permission.'}
          </AppText>
          <TactilePressable
            onPress={() => void Linking.openURL(GITHUB_CONFIG.repoWebUrl)}
            style={[styles.outlineBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
          >
            <AppText weight="bold" style={{ fontSize: 12.5, color: theme.accent }}>
              {strings.legalOpenGithub}
            </AppText>
          </TactilePressable>
        </ScrollView>
      </SlideUpSheet>
    </View>
  );
});

const styles = StyleSheet.create({
  root: { flex: 1 },
  fullWidth: { width: '100%' },
  scrollBody: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 132,
    gap: 18,
  },
  profileHeroCard: {
    borderRadius: 24,
    borderWidth: 1,
    padding: 20,
    alignItems: 'center',
    position: 'relative',
  },
  gearBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 6,
  },
  profileName: { fontSize: 22, marginTop: 12 },
  profileUser: { fontSize: 13.5, marginTop: 2 },
  joinedLabel: { fontSize: 12, marginTop: 6 },
  editProfileBtn: {
    marginTop: 16,
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 16,
  },
  editProfileText: { fontSize: 13.5 },
  sectionBlock: { gap: 10 },
  groupHeading: { fontSize: 12, letterSpacing: 0.9 },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  summaryCard: {
    width: '48.2%',
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 8,
  },
  summaryLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  summaryLabel: { fontSize: 11.5, flex: 1 },
  summaryVal: { fontSize: 19 },
  summaryValSmall: { fontSize: 15.5 },
  coursesStrip: { gap: 10, paddingRight: 8 },
  activeCourseChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  courseIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseChipTitle: { fontSize: 13 },
  courseChipMeta: { fontSize: 11, marginTop: 1 },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  badgeHeaderRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  countPill: {
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  claimBadgeBtn: {
    borderRadius: 999,
    borderWidth: 1,
    borderBottomWidth: 2.5,
    paddingHorizontal: 11,
    paddingVertical: 5,
  },
  toastPill: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  badgesColumn: { gap: 10 },
  badgeFullCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
  },
  badgeIconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeIconBoxSm: {
    width: 36,
    height: 36,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeTextCol: {
    flex: 1,
    minWidth: 0,
    gap: 5,
  },
  sheetBadgeTitleRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginRight: 10,
  },
  badgeFullTitle: { fontSize: 14, flex: 1 },
  badgeStatusPill: {
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  badgeDesc: { fontSize: 12, lineHeight: 17 },
  badgeProgressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  badgeBarTrack: {
    flex: 1,
    height: 7,
    borderRadius: 999,
    overflow: 'hidden',
  },
  badgeBarFill: {
    height: '100%',
    borderRadius: 999,
  },
  legalFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: 6,
  },
  legalLinkBtn: {
    minHeight: 40,
    paddingHorizontal: 8,
    justifyContent: 'center',
  },
  legalLinkText: { fontSize: 12.5 },
  sheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  sheetTitle: { fontSize: 18 },
  closeBtn: {
    width: 42,
    height: 42,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheetPadBody: {
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 26,
    gap: 14,
  },
  outlineBtn: {
    minHeight: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtn: {
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderBottomWidth: 3.5,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { fontSize: 13.5 },
  importInput: {
    minHeight: 140,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
    fontSize: 12,
  },
});
