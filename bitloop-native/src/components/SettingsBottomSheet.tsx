import React, { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  LayoutChangeEvent,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import Svg, { Circle, Line, Path, Polyline } from 'react-native-svg';
import { ThemeTransitionOrigin, useTheme } from '../context/ThemeContext';
import { GITHUB_CONFIG } from '../config/githubConfig';
import { APP_SEMVER, AppStrings } from '../l10n/strings';
import {
  AppSettings,
  BittyPersonality,
  CodeFontSize,
  DailyGoalMinutes,
  LanguagePreference,
  UiFontId,
  UserProgress,
} from '../models/types';
import {
  isBittyVoiceSupportedForLocale,
  playBittyVoice,
  playNativeSfx,
  stopBittyVoice,
} from '../services/audioService';
import { haptics, syncGlobalHapticsEnabled } from '../services/hapticService';
import {
  requestNativeNotificationPermission,
  syncScheduledNotifications,
} from '../services/notificationService';
import { syncAllRemoteContent, UpdateOffer } from '../services/remoteSyncService';
import { ThemePreset } from '../theme/presets';
import { getUiFontLabel, UI_FONT_OPTIONS } from '../theme/fonts';
import { resolveFontTokens } from '../theme/typography';
import { getBittyLine } from '../utils/bittyDialogue';
import { parseTimeHHMM, resolveAppLocale } from '../utils/timeLocale';
import { AnimatedPresence } from './AnimatedPresence';
import { AppText } from './AppText';
import { BittyMascot } from './BittyMascot';
import { SlideUpSheet } from './SlideUpSheet';
import { TactilePressable } from './TactileButton';
import { ToggleSwitch } from './ToggleSwitch';
import { CheckIcon, ClockIcon, CloseIcon, RefreshIcon, VolumeIcon } from './Icons';

interface SettingsBottomSheetProps {
  visible: boolean;
  progress: UserProgress;
  strings: AppStrings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onExportBackup: () => Promise<void>;
  onOpenImportBackup: () => void;
  onResetProgress: () => void;
  onWipeData: () => Promise<void>;
  onClose: () => void;
}

const BellSmallIcon: React.FC<{ size?: number; color: string }> = ({ size = 18, color }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const DownloadSmallIcon: React.FC<{ size?: number; color: string }> = ({ size = 16, color }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Polyline points="7 10 12 15 17 10" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Line x1="12" y1="15" x2="12" y2="3" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const UploadSmallIcon: React.FC<{ size?: number; color: string }> = ({ size = 16, color }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Polyline points="17 8 12 3 7 8" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Line x1="12" y1="3" x2="12" y2="15" stroke={color} strokeWidth={2} strokeLinecap="round" />
  </Svg>
);

const TrashSmallIcon: React.FC<{ size?: number; color: string }> = ({ size = 16, color }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Polyline points="3 6 5 6 21 6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const AlertSmallIcon: React.FC<{ size?: number; color: string }> = ({ size = 16, color }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" stroke={color} strokeWidth={2} strokeLinejoin="round" />
    <Line x1="12" y1="9" x2="12" y2="13" stroke={color} strokeWidth={2} strokeLinecap="round" />
    <Circle cx="12" cy="17" r="1" fill={color} />
  </Svg>
);

const REMINDER_PRESETS = ['07:00', '12:00', '19:00', '21:00'] as const;
const DAILY_GOAL_OPTIONS: DailyGoalMinutes[] = [5, 10, 15];

const THUMB_SIZE = 22;

/**
 * 60fps UI-thread Volume SFX slider (0%-100%):
 * - Thumb & fill run strictly on the Reanimated UI thread (`pctSv` + `trackWidthSv`) with ZERO parent re-renders while dragging.
 * - Uses `Gesture.Pan().activeOffsetX([-4, 4]).failOffsetY([-14, 14])` + tap-to-seek so it never fights the parent ScrollView.
 * - Persists to AsyncStorage & plays a soft woody preview tick ONLY on drag end (`onFinalize`) or tap.
 */
const VolumeSliderSection: React.FC<{
  value: number;
  disabled: boolean;
  label: string;
  mutedLabel: string;
  hapticsEnabled: boolean;
  onCommit: (nextVal: number) => void;
}> = React.memo(({ value, disabled, label, mutedLabel, hapticsEnabled, onCommit }) => {
  const { theme } = useTheme();
  const clampedProp = Math.max(0, Math.min(100, Math.round(value)));
  const [displayPct, setDisplayPct] = useState(clampedProp);

  const trackWidthSv = useSharedValue(240);
  const pctSv = useSharedValue(clampedProp);
  const isDraggingSv = useSharedValue(0);
  const lastStepSv = useSharedValue(clampedProp);

  useEffect(() => {
    if (isDraggingSv.value === 0) {
      pctSv.value = clampedProp;
      lastStepSv.value = clampedProp;
      setDisplayPct(clampedProp);
    }
  }, [clampedProp, pctSv, isDraggingSv, lastStepSv]);

  const updateDraftLabel = useCallback(
    (stepped: number) => {
      setDisplayPct(stepped);
      haptics.sliderTick(hapticsEnabled);
    },
    [hapticsEnabled]
  );

  const commitFinalValue = useCallback(
    (stepped: number, fromTap: boolean) => {
      setDisplayPct(stepped);
      onCommit(stepped);
      if (fromTap) {
        haptics.sliderTick(hapticsEnabled);
      }
      if (!disabled && stepped > 0) {
        playNativeSfx('tap', true, stepped);
      }
    },
    [onCommit, hapticsEnabled, disabled]
  );

  const panGesture = Gesture.Pan()
    .enabled(!disabled)
    .activeOffsetX([-4, 4])
    .failOffsetY([-14, 14])
    .onBegin((e) => {
      'worklet';
      isDraggingSv.value = 1;
      const w = trackWidthSv.value > 0 ? trackWidthSv.value : 240;
      const ratio = Math.max(0, Math.min(1, e.x / w));
      const pct = ratio * 100;
      pctSv.value = pct;
      const stepped = Math.round(pct / 5) * 5;
      if (stepped !== lastStepSv.value) {
        lastStepSv.value = stepped;
        runOnJS(updateDraftLabel)(stepped);
      }
    })
    .onUpdate((e) => {
      'worklet';
      const w = trackWidthSv.value > 0 ? trackWidthSv.value : 240;
      const ratio = Math.max(0, Math.min(1, e.x / w));
      const pct = ratio * 100;
      pctSv.value = pct;
      const stepped = Math.round(pct / 5) * 5;
      if (stepped !== lastStepSv.value) {
        lastStepSv.value = stepped;
        runOnJS(updateDraftLabel)(stepped);
      }
    })
    .onFinalize(() => {
      'worklet';
      isDraggingSv.value = 0;
      const stepped = Math.max(0, Math.min(100, Math.round(pctSv.value / 5) * 5));
      pctSv.value = stepped;
      lastStepSv.value = stepped;
      runOnJS(commitFinalValue)(stepped, false);
    });

  const tapGesture = Gesture.Tap()
    .enabled(!disabled)
    .onEnd((e, success) => {
      'worklet';
      if (!success) return;
      const w = trackWidthSv.value > 0 ? trackWidthSv.value : 240;
      const ratio = Math.max(0, Math.min(1, e.x / w));
      const stepped = Math.max(0, Math.min(100, Math.round((ratio * 100) / 5) * 5));
      pctSv.value = stepped;
      lastStepSv.value = stepped;
      runOnJS(commitFinalValue)(stepped, true);
    });

  const combinedGesture = Gesture.Race(panGesture, tapGesture);

  const handleLayout = useCallback(
    (e: LayoutChangeEvent) => {
      const w = e.nativeEvent.layout.width;
      if (w > 0) {
        trackWidthSv.value = w;
      }
    },
    [trackWidthSv]
  );

  const fillStyle = useAnimatedStyle(() => ({
    width: (pctSv.value / 100) * trackWidthSv.value,
  }));

  const thumbStyle = useAnimatedStyle(() => {
    const travel = Math.max(0, trackWidthSv.value - THUMB_SIZE);
    const tx = (pctSv.value / 100) * travel;
    return {
      transform: [
        { translateX: tx },
        { scale: isDraggingSv.value === 1 ? 1.12 : 1 },
      ],
    };
  });

  return (
    <View>
      <View style={styles.rowBetween}>
        <AppText weight="semiBold" style={{ fontSize: 12, color: theme.text }}>
          {label}
        </AppText>
        <AppText
          weight="bold"
          tabular
          style={{
            fontSize: 12,
            color: !disabled && displayPct > 0 ? theme.accent : theme.textMuted,
          }}
        >
          {displayPct === 0 ? `0% (${mutedLabel})` : `${displayPct}%`}
        </AppText>
      </View>

      <GestureDetector gesture={combinedGesture}>
        <View
          onLayout={handleLayout}
          style={[styles.sliderTouchArea, { opacity: disabled ? 0.45 : 1 }]}
        >
          <View style={[styles.sliderTrack, { backgroundColor: theme.border }]}>
            <Animated.View
              style={[
                styles.sliderFill,
                { backgroundColor: theme.accent },
                fillStyle,
              ]}
            />
          </View>
          <Animated.View
            pointerEvents="none"
            style={[
              styles.sliderThumb,
              {
                backgroundColor: theme.accent,
                borderColor: theme.surface,
              },
              thumbStyle,
            ]}
          />
        </View>
      </GestureDetector>
    </View>
  );
});

/**
 * Exact 1:1 native port of `../src/components/ThemePickerGrid.tsx` ThemePresetTile:
 * 3-band color preview bar (`preset.bg` | `preset.surface` | `preset.accent`)
 * above the theme name + active `16x16` accent checkmark circle.
 */
const ThemePresetTile: React.FC<{
  preset: ThemePreset;
  isActive: boolean;
  cardBg: string;
  cardBorder: string;
  textColor: string;
  activeAccent: string;
  onAccentColor: string;
  onSelect: (presetId: string, origin?: ThemeTransitionOrigin) => void;
}> = React.memo(
  ({
    preset,
    isActive,
    cardBg,
    cardBorder,
    textColor,
    activeAccent,
    onAccentColor,
    onSelect,
  }) => (
    <Pressable
      onPress={(e) =>
        onSelect(preset.id, {
          x: e.nativeEvent.pageX,
          y: e.nativeEvent.pageY,
        })
      }
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      accessibilityLabel={`${preset.name}${isActive ? ' (Active)' : ''}`}
      style={({ pressed }) => [
        styles.themePresetCard,
        {
          backgroundColor: cardBg,
          borderColor: isActive ? activeAccent : cardBorder,
          borderWidth: isActive ? 2 : 1,
          opacity: pressed ? 0.88 : 1,
        },
      ]}
    >
      <View style={[styles.themePreviewStrip, { borderColor: preset.border }]}>
        <View style={[styles.themePreviewBand, { backgroundColor: preset.bg }]} />
        <View style={[styles.themePreviewBand, { backgroundColor: preset.surface }]} />
        <View style={[styles.themePreviewBand, { backgroundColor: preset.accent }]} />
      </View>

      <View style={styles.themeCardFooter}>
        <AppText
          weight="semiBold"
          numberOfLines={1}
          style={{ flex: 1, fontSize: 12, color: textColor }}
        >
          {preset.name}
        </AppText>
        {isActive && (
          <View style={[styles.themeCheckCircle, { backgroundColor: activeAccent }]}>
            <CheckIcon size={10} color={onAccentColor} />
          </View>
        )}
      </View>
    </Pressable>
  )
);

/**
 * Exact 1:1 native port of `../src/screens/SettingsSheet.tsx` inside `SlideUpSheet`:
 * 1. Tema (5 Dark + 4 Light with 3-band color preview cards)
 * 2. Bahasa (Auto / Indonesia / English + Indonesian-only voice notice)
 * 3. Gaya Font (Plus Jakarta Sans, Inter, Nunito, Ikuti Font Perangkat with live preview)
 * 4. Pengingat & Notifikasi (Toggle, Jam Pengingat Harian, Tes Notifikasi Bitty)
 * 5. Pengalaman Belajar (Efek Suara + Volume SFX slider, Suara Bitty, Haptik, Animasi,
 *    Pesan Penyemangat, Kepribadian Bitty + live quote, Ukuran Font Kode, Target Harian)
 * 6. Penyimpanan & Pembaruan (Ekspor/Impor JSON, Reset Progres, Hapus Data Aplikasi, Cek Pembaruan)
 */
export const SettingsBottomSheet: React.FC<SettingsBottomSheetProps> = React.memo(({
  visible,
  progress,
  strings,
  onUpdateSettings,
  onExportBackup,
  onOpenImportBackup,
  onResetProgress,
  onWipeData,
  onClose,
}) => {
  const { theme, darkPresets, lightPresets, setThemePresetId, fontsLoaded } = useTheme();
  const { settings } = progress;
  const locale = settings.locale;
  const hapticsOn = settings.hapticsEnabled;
  const animOn = settings.animationsEnabled;

  const handleSelectThemePreset = useCallback(
    (presetId: string, origin?: ThemeTransitionOrigin) => {
      setThemePresetId(presetId, origin);
    },
    [setThemePresetId]
  );
  const voiceSupported = isBittyVoiceSupportedForLocale(locale);
  const activeLangPref: LanguagePreference = settings.languagePreference ?? settings.locale ?? 'auto';
  const activeFontId: UiFontId = settings.uiFont ?? 'plus-jakarta';
  const activeCodeSize: CodeFontSize = settings.codeFontSize ?? 'medium';
  const activeDailyGoal: DailyGoalMinutes = settings.dailyGoalMinutes ?? 10;
  const activePersonality: BittyPersonality = settings.bittyPersonality ?? 'normal';
  const reminderTime = parseTimeHHMM(settings.reminderTime ?? '19:00').normalized;
  const displayReminderTime = locale === 'id' ? reminderTime.replace(':', '.') : reminderTime;

  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [storageNotice, setStorageNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [testNotifBanner, setTestNotifBanner] = useState<string | null>(null);
  const [updateChecking, setUpdateChecking] = useState(false);
  const [updateOffer, setUpdateOffer] = useState<UpdateOffer | null>(null);
  const [remoteStatus, setRemoteStatus] = useState<string | null>(null);

  useEffect(() => {
    if (!visible) {
      setShowResetConfirm(false);
      setStorageNotice(null);
      setTestNotifBanner(null);
    }
  }, [visible]);

  const fontSizeOptions: { id: CodeFontSize; label: string; sizeText?: string }[] = [
    { id: 'small', label: strings.fontSizeSmall, sizeText: '13' },
    { id: 'medium', label: strings.fontSizeMedium, sizeText: '15' },
    { id: 'large', label: strings.fontSizeLarge, sizeText: '18' },
    { id: 'system', label: locale === 'id' ? 'Sistem' : 'System' },
  ];

  const handleToggleNotifications = async (nextEnabled: boolean) => {
    if (nextEnabled) {
      const perm = await requestNativeNotificationPermission();
      if (perm !== 'granted') {
        haptics.wrong(hapticsOn);
        Alert.alert(
          locale === 'id' ? 'Izin Notifikasi' : 'Notification Permission',
          strings.notificationsPermissionDenied
        );
        return;
      }
    }
    onUpdateSettings({ notificationsEnabled: nextEnabled });
    await syncScheduledNotifications({
      enabled: nextEnabled,
      reminderTime,
      personality: activePersonality,
      locale,
      streak: progress.streak,
      lastStudyDate: progress.lastStudyDate,
      hearts: progress.hearts,
      maxHearts: progress.maxHearts,
      lastHeartRegenAt: progress.lastHeartRegenAt,
    });
  };

  const handleChangeReminderTime = (nextTime: string) => {
    haptics.tap(hapticsOn);
    onUpdateSettings({ reminderTime: nextTime });
    if (settings.notificationsEnabled) {
      void syncScheduledNotifications({
        enabled: true,
        reminderTime: nextTime,
        personality: activePersonality,
        locale,
        streak: progress.streak,
        lastStudyDate: progress.lastStudyDate,
        hearts: progress.hearts,
        maxHearts: progress.maxHearts,
        lastHeartRegenAt: progress.lastHeartRegenAt,
      });
    }
  };

  const handleTestNotification = () => {
    haptics.bittyBoop(hapticsOn);
    const learnerName = progress.profile.displayName || strings.motivationalFallbackName;
    const sampleQuote = getBittyLine(activePersonality, 'preview', locale, learnerName);
    setTestNotifBanner(`Bitty (${strings.bittyPersonalityNames[activePersonality]}): "${sampleQuote}"`);
    setTimeout(() => setTestNotifBanner(null), 4200);
  };

  const handleExport = async () => {
    try {
      await onExportBackup();
      haptics.correct(hapticsOn);
      setStorageNotice({ ok: true, text: strings.exportSuccess });
    } catch {
      haptics.wrong(hapticsOn);
      setStorageNotice({ ok: false, text: strings.importErrorInvalid });
    }
  };

  const handleConfirmReset = () => {
    haptics.wrong(hapticsOn);
    onResetProgress();
    setShowResetConfirm(false);
    setStorageNotice({ ok: true, text: strings.resetSuccess });
  };

  const handleConfirmWipe = () => {
    haptics.wrong(hapticsOn);
    Alert.alert(strings.wipeDataDialogTitle, strings.wipeDataDialogBody, [
      { text: strings.cancel, style: 'cancel' },
      {
        text: strings.wipeDataConfirmBtn,
        style: 'destructive',
        onPress: () => {
          onClose();
          void onWipeData();
        },
      },
    ]);
  };

  const handleCheckUpdates = async () => {
    haptics.tap(hapticsOn);
    setUpdateChecking(true);
    setRemoteStatus(null);
    const res = await syncAllRemoteContent({
      locale,
      bustCache: true,
      timeoutMs: GITHUB_CONFIG.manualRequestTimeoutMs,
    });
    setUpdateChecking(false);
    setUpdateOffer(res.updateOffer);
    if (res.updateOffer) {
      setRemoteStatus(
        locale === 'id'
          ? `Versi baru tersedia: v${res.updateOffer.latestVersion}`
          : `New version available: v${res.updateOffer.latestVersion}`
      );
    } else if (res.syncedAny) {
      setRemoteStatus(strings.updateUpToDate);
    } else {
      setRemoteStatus(strings.updateOfflineDesc);
    }
  };

  const previewQuote = getBittyLine(
    activePersonality,
    'preview',
    locale,
    progress.profile.displayName || strings.motivationalFallbackName
  );

  return (
    <SlideUpSheet
      visible={visible}
      onClose={onClose}
      animationsEnabled={animOn}
      maxHeightRatio={0.9}
    >
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: theme.border }]}>
        <AppText weight="extraBold" style={[styles.headerTitle, { color: theme.text }]}>
          {strings.settingsTitle}
        </AppText>
        <Pressable
          onPress={() => {
            haptics.tap(hapticsOn);
            onClose();
          }}
          accessibilityLabel={strings.close}
          style={[styles.closeBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
        >
          <CloseIcon size={18} color={theme.text} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollBody}
        keyboardShouldPersistTaps="handled"
      >
        {/* 1. TEMA (5 Dark + 4 Light — exact 3-band preview cards matching ThemePickerGrid.tsx) */}
        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <AppText weight="extraBold" style={[styles.sectionHeading, { color: theme.textMuted }]}>
              {strings.themeSection}
            </AppText>
            <AppText weight="bold" style={{ fontSize: 12, color: theme.accent }}>
              {theme.name}
            </AppText>
          </View>

          <AppText weight="bold" style={[styles.subLabel, { color: theme.textMuted }]}>
            {strings.darkPresetsLabel}
          </AppText>
          <View style={styles.grid2}>
            {darkPresets.map((preset) => (
              <ThemePresetTile
                key={preset.id}
                preset={preset}
                isActive={preset.id === theme.id}
                cardBg={theme.bg}
                cardBorder={theme.border}
                textColor={theme.text}
                activeAccent={theme.accent}
                onAccentColor={theme.onAccent}
                onSelect={handleSelectThemePreset}
              />
            ))}
          </View>

          <AppText weight="bold" style={[styles.subLabel, { color: theme.textMuted, marginTop: 4 }]}>
            {strings.lightPresetsLabel}
          </AppText>
          <View style={styles.grid2}>
            {lightPresets.map((preset) => (
              <ThemePresetTile
                key={preset.id}
                preset={preset}
                isActive={preset.id === theme.id}
                cardBg={theme.bg}
                cardBorder={theme.border}
                textColor={theme.text}
                activeAccent={theme.accent}
                onAccentColor={theme.onAccent}
                onSelect={handleSelectThemePreset}
              />
            ))}
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        {/* 2. BAHASA (Ikuti Perangkat, Bahasa Indonesia, English) */}
        <View style={styles.section}>
          <AppText weight="extraBold" style={[styles.sectionHeading, { color: theme.textMuted }]}>
            {strings.languageSection}
          </AppText>
          <View style={[styles.segmentedBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
            <Pressable
              onPress={() => {
                haptics.tap(hapticsOn);
                const nextLocale = resolveAppLocale('auto');
                if (!isBittyVoiceSupportedForLocale(nextLocale)) stopBittyVoice();
                onUpdateSettings({ languagePreference: 'auto', locale: nextLocale });
              }}
              style={[
                styles.segFullBtn,
                { backgroundColor: activeLangPref === 'auto' ? theme.accent : 'transparent' },
              ]}
            >
              {activeLangPref === 'auto' && <CheckIcon size={14} color={theme.onAccent} />}
              <AppText
                weight="bold"
                style={{
                  fontSize: 13,
                  color: activeLangPref === 'auto' ? theme.onAccent : theme.text,
                }}
              >
                {strings.languageAutoLabel}
              </AppText>
            </Pressable>

            <View style={styles.rowGap}>
              {(
                [
                  { id: 'id' as LanguagePreference, label: strings.languageIndonesiaLabel },
                  { id: 'en' as LanguagePreference, label: strings.languageEnglishLabel },
                ]
              ).map((opt) => {
                const selected = activeLangPref === opt.id;
                return (
                  <Pressable
                    key={opt.id}
                    onPress={() => {
                      haptics.tap(hapticsOn);
                      const nextLocale = resolveAppLocale(opt.id);
                      if (!isBittyVoiceSupportedForLocale(nextLocale)) stopBittyVoice();
                      onUpdateSettings({ languagePreference: opt.id, locale: nextLocale });
                    }}
                    style={[
                      styles.segHalfBtn,
                      { backgroundColor: selected ? theme.accent : 'transparent' },
                    ]}
                  >
                    {selected && <CheckIcon size={14} color={theme.onAccent} />}
                    <AppText
                      weight="bold"
                      numberOfLines={1}
                      style={{
                        fontSize: 12.5,
                        color: selected ? theme.onAccent : theme.text,
                      }}
                    >
                      {opt.label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {activeLangPref === 'auto' && (
            <AppText weight="medium" style={{ fontSize: 11.5, color: theme.textMuted }}>
              {strings.languageAutoResolvedNote(
                locale === 'id' ? strings.languageIndonesiaLabel : strings.languageEnglishLabel
              )}
            </AppText>
          )}
          {!voiceSupported && (
            <View style={[styles.noticeBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <AppText weight="medium" style={{ fontSize: 12, color: theme.textMuted }}>
                {strings.bittyVoiceIndonesianOnlyNotice}
              </AppText>
            </View>
          )}
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        {/* 3. GAYA FONT (4 Live Font Preview Cards) */}
        <View style={styles.section}>
          <View style={styles.rowBetween}>
            <AppText weight="extraBold" style={[styles.sectionHeading, { color: theme.textMuted }]}>
              {strings.fontStyleSection}
            </AppText>
            <AppText weight="bold" style={{ fontSize: 12, color: theme.accent }}>
              {getUiFontLabel(activeFontId, locale)}
            </AppText>
          </View>
          <AppText style={{ fontSize: 12, lineHeight: 17, color: theme.textMuted }}>
            {strings.fontStyleDesc}
          </AppText>

          <View style={styles.grid2}>
            {UI_FONT_OPTIONS.map((opt) => {
              const isSelected = activeFontId === opt.id;
              const previewFonts = resolveFontTokens(opt.id, fontsLoaded);
              const sampleStyle = previewFonts.extraBold
                ? { fontFamily: previewFonts.extraBold, fontWeight: undefined }
                : { fontWeight: '800' as const };
              return (
                <Pressable
                  key={opt.id}
                  onPress={() => {
                    haptics.tap(hapticsOn);
                    onUpdateSettings({ uiFont: opt.id });
                  }}
                  style={[
                    styles.fontCard,
                    {
                      backgroundColor: isSelected ? theme.accentSoft : theme.bg,
                      borderColor: isSelected ? theme.accent : theme.border,
                    },
                  ]}
                >
                  <View style={styles.rowBetween}>
                    <AppText
                      style={[
                        { fontSize: 15, color: isSelected ? theme.accent : theme.text },
                        sampleStyle,
                      ]}
                    >
                      {opt.sample}
                    </AppText>
                    {isSelected && <CheckIcon size={15} color={theme.accent} />}
                  </View>
                  <View style={{ marginTop: 8 }}>
                    <AppText
                      weight="bold"
                      numberOfLines={1}
                      style={{ fontSize: 12, color: theme.text }}
                    >
                      {opt.label[locale]}
                    </AppText>
                    <AppText
                      numberOfLines={1}
                      style={{ fontSize: 11, color: theme.textMuted, marginTop: 1 }}
                    >
                      {opt.caption[locale]}
                    </AppText>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        {/* 4. PENGINGAT & NOTIFIKASI */}
        <View style={styles.section}>
          <AppText weight="extraBold" style={[styles.sectionHeading, { color: theme.textMuted }]}>
            {strings.notificationsSection}
          </AppText>

          <View style={[styles.groupCard, { backgroundColor: theme.bg, borderColor: theme.border }]}>
            <View style={styles.toggleRow}>
              <BellSmallIcon
                size={19}
                color={settings.notificationsEnabled ? theme.accent : theme.textMuted}
              />
              <View style={styles.flexOne}>
                <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text }}>
                  {strings.notificationsToggle}
                </AppText>
                <AppText style={{ fontSize: 11.5, lineHeight: 16, color: theme.textMuted, marginTop: 1 }}>
                  {strings.notificationsToggleDesc}
                </AppText>
              </View>
              <ToggleSwitch
                value={Boolean(settings.notificationsEnabled)}
                onValueChange={(val) => {
                  if (val) {
                    haptics.toggleOn(hapticsOn);
                  } else {
                    haptics.toggleOff(hapticsOn);
                  }
                  playNativeSfx(val ? 'toggleOn' : 'toggleOff', settings.soundEnabled, settings.sfxVolume ?? 70);
                  void handleToggleNotifications(val);
                }}
                accessibilityLabel={strings.notificationsToggle}
              />
            </View>

            <View style={[styles.innerDivider, { backgroundColor: theme.border }]} />

            {/* Jam Pengingat Harian */}
            <View style={styles.rowBetween}>
              <View style={styles.inlineRow}>
                <ClockIcon size={15} color={theme.accent} />
                <AppText weight="semiBold" style={{ fontSize: 12.5, color: theme.text }}>
                  {strings.reminderTimeLabel}
                </AppText>
              </View>
              <View style={[styles.timeBadge, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <AppText mono weight="bold" tabular style={{ fontSize: 12.5, color: theme.accent }}>
                  {displayReminderTime}
                </AppText>
              </View>
            </View>

            <View style={styles.rowGap}>
              {REMINDER_PRESETS.map((preset) => {
                const selected = reminderTime === preset;
                const label = locale === 'id' ? preset.replace(':', '.') : preset;
                return (
                  <Pressable
                    key={preset}
                    onPress={() => handleChangeReminderTime(preset)}
                    style={[
                      styles.timeChip,
                      {
                        backgroundColor: selected ? theme.accent : theme.surface,
                        borderColor: selected ? theme.accentDepth : theme.border,
                      },
                    ]}
                  >
                    <AppText
                      mono
                      weight="bold"
                      tabular
                      style={{ fontSize: 11.5, color: selected ? theme.onAccent : theme.text }}
                    >
                      {label}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>

            {settings.notificationsEnabled && (
              <AppText style={{ fontSize: 11.5, lineHeight: 16, color: theme.textMuted }}>
                {strings.notificationsActiveNote}
              </AppText>
            )}

            <TactilePressable
              onPress={handleTestNotification}
              style={[
                styles.outlineBtn,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <BellSmallIcon size={15} color={theme.accent} />
              <AppText weight="bold" style={{ fontSize: 12.5, color: theme.accent }}>
                {strings.testNotificationBtn}
              </AppText>
            </TactilePressable>

            <AnimatedPresence visible={Boolean(testNotifBanner)} animationsEnabled={animOn}>
              <View style={[styles.noticeBox, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}>
                <AppText weight="semiBold" style={{ fontSize: 12, lineHeight: 17, color: theme.text }}>
                  {testNotifBanner}
                </AppText>
              </View>
            </AnimatedPresence>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        {/* 5. PENGALAMAN BELAJAR */}
        <View style={styles.section}>
          <AppText weight="extraBold" style={[styles.sectionHeading, { color: theme.textMuted }]}>
            {strings.learningExperienceTitle.toUpperCase()}
          </AppText>

          <View style={[styles.groupCard, { backgroundColor: theme.bg, borderColor: theme.border }]}>
            {/* Efek Suara Interaksi + Volume SFX Slider */}
            <View style={styles.toggleRow}>
              <VolumeIcon
                size={19}
                color={settings.soundEnabled && settings.sfxVolume > 0 ? theme.accent : theme.textMuted}
                muted={!settings.soundEnabled || settings.sfxVolume === 0}
              />
              <View style={styles.flexOne}>
                <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text }}>
                  {strings.soundEffects}
                </AppText>
                <AppText style={{ fontSize: 11.5, color: theme.textMuted, marginTop: 1 }}>
                  {strings.soundEffectsDesc}
                </AppText>
              </View>
              <ToggleSwitch
                value={settings.soundEnabled}
                onValueChange={(val) => {
                  if (val) {
                    haptics.toggleOn(hapticsOn);
                  } else {
                    haptics.toggleOff(hapticsOn);
                  }
                  onUpdateSettings({ soundEnabled: val });
                  if (val) {
                    playNativeSfx('toggleOn', true, settings.sfxVolume ?? 70);
                  } else {
                    playNativeSfx('toggleOff', true, settings.sfxVolume ?? 70);
                  }
                }}
                accessibilityLabel={strings.soundEffects}
              />
            </View>

            <View style={[styles.innerDivider, { backgroundColor: theme.border }]} />

            {/* 60fps UI-Thread Volume SFX Slider */}
            <VolumeSliderSection
              value={settings.sfxVolume ?? 70}
              disabled={!settings.soundEnabled}
              label={strings.sfxVolumeLabel}
              mutedLabel={strings.sfxVolumeMuted}
              hapticsEnabled={hapticsOn}
              onCommit={(nextVol) => {
                onUpdateSettings({ sfxVolume: nextVol });
              }}
            />

            <View style={[styles.innerDivider, { backgroundColor: theme.border }]} />

            {/* Suara Bitty Toggle */}
            <View style={styles.toggleRow}>
              <View style={styles.flexOne}>
                <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text }}>
                  {strings.bittyVoiceToggle}
                </AppText>
                <AppText style={{ fontSize: 11.5, color: theme.textMuted, marginTop: 1 }}>
                  {voiceSupported ? strings.bittyVoiceToggleDesc : strings.bittyVoiceIndonesianOnlyNotice}
                </AppText>
              </View>
              <ToggleSwitch
                value={voiceSupported && (settings.bittyVoiceEnabled ?? true)}
                disabled={!voiceSupported}
                onValueChange={(val) => {
                  if (!val) stopBittyVoice();
                  if (val) {
                    haptics.toggleOn(hapticsOn);
                  } else {
                    haptics.toggleOff(hapticsOn);
                  }
                  playNativeSfx(val ? 'toggleOn' : 'toggleOff', settings.soundEnabled, settings.sfxVolume ?? 70);
                  onUpdateSettings({ bittyVoiceEnabled: val });
                }}
                accessibilityLabel={strings.bittyVoiceToggle}
              />
            </View>

            <View style={[styles.innerDivider, { backgroundColor: theme.border }]} />

            {/* Getaran Haptik */}
            <View style={styles.toggleRow}>
              <View style={styles.flexOne}>
                <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text }}>
                  {strings.hapticFeedback}
                </AppText>
                <AppText style={{ fontSize: 11.5, color: theme.textMuted, marginTop: 1 }}>
                  {strings.hapticFeedbackDesc}
                </AppText>
              </View>
              <ToggleSwitch
                value={settings.hapticsEnabled}
                onValueChange={(val) => {
                  syncGlobalHapticsEnabled(val);
                  if (val) {
                    haptics.toggleOn(true);
                  }
                  playNativeSfx(val ? 'toggleOn' : 'toggleOff', settings.soundEnabled, settings.sfxVolume ?? 70);
                  onUpdateSettings({ hapticsEnabled: val });
                }}
                accessibilityLabel={strings.hapticFeedback}
              />
            </View>

            <View style={[styles.innerDivider, { backgroundColor: theme.border }]} />

            {/* Animasi UI */}
            <View style={styles.toggleRow}>
              <View style={styles.flexOne}>
                <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text }}>
                  {strings.animationsToggle}
                </AppText>
                <AppText style={{ fontSize: 11.5, color: theme.textMuted, marginTop: 1 }}>
                  {strings.animationsToggleDesc}
                </AppText>
              </View>
              <ToggleSwitch
                value={settings.animationsEnabled}
                onValueChange={(val) => {
                  if (val) {
                    haptics.toggleOn(hapticsOn);
                  } else {
                    haptics.toggleOff(hapticsOn);
                  }
                  playNativeSfx(val ? 'toggleOn' : 'toggleOff', settings.soundEnabled, settings.sfxVolume ?? 70);
                  onUpdateSettings({ animationsEnabled: val });
                }}
                accessibilityLabel={strings.animationsToggle}
              />
            </View>

            <View style={[styles.innerDivider, { backgroundColor: theme.border }]} />

            {/* Pesan Penyemangat */}
            <View style={styles.toggleRow}>
              <View style={styles.flexOne}>
                <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text }}>
                  {strings.motivationalToggle}
                </AppText>
                <AppText style={{ fontSize: 11.5, color: theme.textMuted, marginTop: 1 }}>
                  {strings.motivationalToggleDesc}
                </AppText>
              </View>
              <ToggleSwitch
                value={settings.motivationalMessagesEnabled}
                onValueChange={(val) => {
                  if (val) {
                    haptics.toggleOn(hapticsOn);
                  } else {
                    haptics.toggleOff(hapticsOn);
                  }
                  playNativeSfx(val ? 'toggleOn' : 'toggleOff', settings.soundEnabled, settings.sfxVolume ?? 70);
                  onUpdateSettings({ motivationalMessagesEnabled: val });
                }}
                accessibilityLabel={strings.motivationalToggle}
              />
            </View>
          </View>

          {/* Kepribadian Bitty + Preview Quote */}
          <View style={[styles.groupCard, { backgroundColor: theme.bg, borderColor: theme.border }]}>
            <View>
              <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text }}>
                {strings.bittyPersonalityTitle}
              </AppText>
              <AppText style={{ fontSize: 11.5, color: theme.textMuted, marginTop: 2 }}>
                {strings.bittyPersonalityDesc}
              </AppText>
            </View>

            <View style={styles.rowGap}>
              {(['normal', 'sinis', 'menggoda'] as BittyPersonality[]).map((mode) => {
                const active = activePersonality === mode;
                const previewMood =
                  mode === 'sinis' ? 'diagnose' : mode === 'menggoda' ? 'happy' : 'welcome';
                return (
                  <Pressable
                    key={mode}
                    onPress={() => {
                      haptics.bittyBoop(hapticsOn);
                      onUpdateSettings({ bittyPersonality: mode });
                      if (voiceSupported && settings.bittyVoiceEnabled) {
                        void playBittyVoice('onboarding_03_preview', {
                          locale,
                          personality: mode,
                          enabled: true,
                          volumePercent: settings.sfxVolume ?? 70,
                        });
                      }
                    }}
                    style={[
                      styles.personalityTile,
                      {
                        backgroundColor: active ? theme.accentSoft : theme.surface,
                        borderColor: active ? theme.accent : theme.border,
                      },
                    ]}
                  >
                    <BittyMascot
                      mood={previewMood}
                      personality={mode}
                      size={36}
                      animationsEnabled={false}
                    />
                    <AppText
                      weight="extraBold"
                      style={{ fontSize: 11.5, color: active ? theme.accent : theme.text }}
                    >
                      {strings.bittyPersonalityNames[mode]}
                    </AppText>
                  </Pressable>
                );
              })}
            </View>

            <View style={[styles.quoteBox, { backgroundColor: theme.surface, borderColor: theme.border }]}>
              <AppText style={{ fontSize: 12, lineHeight: 18, color: theme.textMuted }}>
                "{previewQuote}"
              </AppText>
            </View>
          </View>

          {/* Ukuran Font Kode (Kecil 13 / Sedang 15 / Besar 18 / Sistem) */}
          <View>
            <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text, marginBottom: 8 }}>
              {strings.codeFontSize}
            </AppText>
            <View style={[styles.segmentedBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <View style={styles.grid2}>
                {fontSizeOptions.map((opt) => {
                  const active = activeCodeSize === opt.id;
                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => {
                        haptics.tap(hapticsOn);
                        onUpdateSettings({ codeFontSize: opt.id });
                      }}
                      style={[
                        styles.codeFontBtn,
                        { backgroundColor: active ? theme.accent : 'transparent' },
                      ]}
                    >
                      <AppText
                        weight="bold"
                        numberOfLines={1}
                        style={{
                          fontSize: 12,
                          color: active ? theme.onAccent : theme.text,
                        }}
                      >
                        {opt.sizeText ? `${opt.label} (${opt.sizeText})` : opt.label}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>

          {/* Target Harian (5 / 10 / 15 menit) */}
          <View>
            <AppText weight="semiBold" style={{ fontSize: 13.5, color: theme.text, marginBottom: 8 }}>
              {strings.dailyGoal}
            </AppText>
            <View style={[styles.segmentedBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
              <View style={styles.rowGap}>
                {DAILY_GOAL_OPTIONS.map((mins) => {
                  const active = activeDailyGoal === mins;
                  return (
                    <Pressable
                      key={mins}
                      onPress={() => {
                        haptics.tap(hapticsOn);
                        onUpdateSettings({ dailyGoalMinutes: mins });
                      }}
                      style={[
                        styles.goalBtn,
                        { backgroundColor: active ? theme.accent : 'transparent' },
                      ]}
                    >
                      <AppText
                        weight="bold"
                        tabular
                        style={{ fontSize: 12, color: active ? theme.onAccent : theme.text }}
                      >
                        {mins} {strings.minutesShort}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        {/* 6. PENYIMPANAN (CADANGAN LOKAL) */}
        <View style={styles.section}>
          <AppText weight="extraBold" style={[styles.sectionHeading, { color: theme.textMuted }]}>
            {strings.storageSection}
          </AppText>

          <View style={styles.grid2}>
            <TactilePressable
              containerStyle={styles.gridHalf}
              onPress={() => void handleExport()}
              style={[styles.storageBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              <DownloadSmallIcon size={16} color={theme.text} />
              <AppText weight="semiBold" numberOfLines={1} style={{ fontSize: 12.5, color: theme.text }}>
                {strings.exportProgress}
              </AppText>
            </TactilePressable>

            <TactilePressable
              containerStyle={styles.gridHalf}
              onPress={() => {
                haptics.tap(hapticsOn);
                onClose();
                setTimeout(onOpenImportBackup, 220);
              }}
              style={[styles.storageBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              <UploadSmallIcon size={16} color={theme.text} />
              <AppText weight="semiBold" numberOfLines={1} style={{ fontSize: 12.5, color: theme.text }}>
                {strings.importProgress}
              </AppText>
            </TactilePressable>

            <TactilePressable
              containerStyle={styles.gridHalf}
              onPress={() => {
                haptics.tap(hapticsOn);
                setShowResetConfirm(true);
              }}
              style={[styles.storageBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
            >
              <TrashSmallIcon size={16} color={theme.text} />
              <AppText weight="semiBold" numberOfLines={1} style={{ fontSize: 12.5, color: theme.text }}>
                {strings.resetProgress}
              </AppText>
            </TactilePressable>

            <TactilePressable
              containerStyle={styles.gridHalf}
              onPress={handleConfirmWipe}
              style={[
                styles.storageBtn,
                { backgroundColor: theme.errorBg, borderColor: theme.errorBorder },
              ]}
            >
              <AlertSmallIcon size={16} color={theme.error} />
              <AppText weight="bold" numberOfLines={1} style={{ fontSize: 12.5, color: theme.error }}>
                {strings.wipeDataBtn}
              </AppText>
            </TactilePressable>
          </View>

          {storageNotice && (
            <View
              style={[
                styles.noticeBox,
                {
                  backgroundColor: storageNotice.ok ? theme.successBg : theme.errorBg,
                  borderColor: storageNotice.ok ? theme.successBorder : theme.errorBorder,
                },
              ]}
            >
              <AppText
                weight="semiBold"
                style={{ fontSize: 12, color: storageNotice.ok ? theme.success : theme.error }}
              >
                {storageNotice.text}
              </AppText>
            </View>
          )}

          <AnimatedPresence visible={showResetConfirm} animationsEnabled={animOn}>
            <View style={[styles.groupCard, { backgroundColor: theme.bg, borderColor: theme.errorBorder }]}>
              <AppText weight="bold" style={{ fontSize: 13.5, color: theme.error }}>
                {strings.resetDialogTitle}
              </AppText>
              <AppText style={{ fontSize: 12, lineHeight: 17, color: theme.textMuted }}>
                {strings.resetDialogBody}
              </AppText>
              <View style={styles.confirmRow}>
                <Pressable
                  onPress={() => setShowResetConfirm(false)}
                  style={[styles.confirmCancelBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
                >
                  <AppText weight="semiBold" style={{ fontSize: 12, color: theme.text }}>
                    {strings.cancel}
                  </AppText>
                </Pressable>
                <Pressable
                  onPress={handleConfirmReset}
                  style={[styles.confirmDangerBtn, { backgroundColor: theme.error, borderColor: theme.errorBorder }]}
                >
                  <AppText weight="bold" style={{ fontSize: 12, color: theme.onError }}>
                    {strings.resetConfirmBtn}
                  </AppText>
                </Pressable>
              </View>
            </View>
          </AnimatedPresence>
        </View>

        <View style={[styles.divider, { backgroundColor: theme.border }]} />

        {/* PEMBARUAN & VERSI */}
        <View style={styles.section}>
          <AppText weight="extraBold" style={[styles.sectionHeading, { color: theme.textMuted }]}>
            {strings.updatesSection}
          </AppText>
          <View style={[styles.groupCard, { backgroundColor: theme.bg, borderColor: theme.border }]}>
            <View style={styles.rowBetween}>
              <View>
                <AppText style={{ fontSize: 12, color: theme.textMuted }}>
                  {strings.appVersionLabel}:{' '}
                  <AppText weight="bold" tabular style={{ color: theme.text }}>
                    v{APP_SEMVER}
                  </AppText>
                </AppText>
                <AppText style={{ fontSize: 12, color: theme.textMuted, marginTop: 2 }}>
                  {strings.contentVersionLabel}:{' '}
                  <AppText weight="bold" tabular style={{ color: theme.text }}>
                    v{progress.contentVersion}
                  </AppText>
                </AppText>
              </View>

              <TactilePressable
                onPress={() => void handleCheckUpdates()}
                disabled={updateChecking}
                style={[
                  styles.updateBtn,
                  { backgroundColor: theme.accent, borderColor: theme.accentDepth },
                ]}
              >
                <RefreshIcon size={15} color={theme.onAccent} />
                <AppText weight="bold" style={{ fontSize: 12.5, color: theme.onAccent }}>
                  {updateChecking ? '...' : strings.checkUpdates}
                </AppText>
              </TactilePressable>
            </View>

            {remoteStatus && (
              <AppText style={{ fontSize: 12, color: theme.textMuted }}>{remoteStatus}</AppText>
            )}

            {updateOffer && (
              <TactilePressable
                onPress={() => void Linking.openURL(updateOffer.downloadUrl)}
                style={[
                  styles.updateBtn,
                  { backgroundColor: theme.accent, borderColor: theme.accentDepth },
                ]}
              >
                <AppText weight="extraBold" style={{ fontSize: 12.5, color: theme.onAccent }}>
                  {locale === 'id'
                    ? `Unduh v${updateOffer.latestVersion} di GitHub`
                    : `Download v${updateOffer.latestVersion} on GitHub`}
                </AppText>
              </TactilePressable>
            )}
          </View>
        </View>
      </ScrollView>
    </SlideUpSheet>
  );
});

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  headerTitle: { fontSize: 18 },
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
    paddingBottom: 32,
    gap: 18,
  },
  section: { gap: 10 },
  sectionHeading: { fontSize: 11.5, letterSpacing: 0.9 },
  subLabel: { fontSize: 11.5 },
  divider: { height: 1, width: '100%' },
  innerDivider: { height: 1, width: '100%' },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  inlineRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rowGap: { flexDirection: 'row', gap: 6 },
  grid2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridHalf: { width: '48.2%' },
  themePresetCard: {
    width: '48.2%',
    minHeight: 76,
    borderRadius: 14,
    padding: 10,
    justifyContent: 'space-between',
  },
  themePreviewStrip: {
    flexDirection: 'row',
    height: 32,
    width: '100%',
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
  },
  themePreviewBand: {
    flex: 1,
    height: '100%',
  },
  themeCardFooter: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  themeCheckCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentedBox: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 5,
    gap: 5,
  },
  segFullBtn: {
    minHeight: 42,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
  },
  segHalfBtn: {
    flex: 1,
    minHeight: 42,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 8,
  },
  fontCard: {
    width: '48.2%',
    minHeight: 82,
    borderRadius: 14,
    borderWidth: 1,
    padding: 11,
    justifyContent: 'space-between',
  },
  groupCard: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  timeBadge: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },
  timeChip: {
    flex: 1,
    minHeight: 36,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineBtn: {
    minHeight: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  noticeBox: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  sliderTouchArea: {
    height: 38,
    justifyContent: 'center',
    position: 'relative',
    marginTop: 4,
  },
  sliderTrack: {
    height: 6,
    borderRadius: 999,
    overflow: 'hidden',
  },
  sliderFill: {
    height: '100%',
    borderRadius: 999,
  },
  sliderThumb: {
    position: 'absolute',
    left: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2.5,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.16,
    shadowRadius: 2,
  },
  personalityTile: {
    flex: 1,
    minHeight: 80,
    borderRadius: 14,
    borderWidth: 1,
    paddingVertical: 8,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  quoteBox: {
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  codeFontBtn: {
    width: '48.2%',
    minHeight: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  goalBtn: {
    flex: 1,
    minHeight: 42,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  storageBtn: {
    minHeight: 46,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  confirmRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  confirmCancelBtn: {
    minHeight: 40,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmDangerBtn: {
    minHeight: 40,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateBtn: {
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderBottomWidth: 3,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
});
