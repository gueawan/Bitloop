import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Bell,
  Check,
  Clock,
  Download,
  MessageSquareHeart,
  Mic,
  MicOff,
  RefreshCw,
  Sparkles,
  Trash2,
  Type,
  Upload,
  Vibrate,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AppSettings,
  BittyPersonality,
  CodeFontSize,
  DailyGoalMinutes,
  LanguagePreference,
  UiFontId,
  UserProgress,
} from '../models/types';
import { APP_VERSION, getStrings } from '../l10n/strings';
import { getThemePresetById } from '../theme/presets';
import { getUiFontLabel, UI_FONT_OPTIONS } from '../theme/fonts';
import { ThemePickerGrid, ThemeTransitionOrigin } from '../components/ThemePickerGrid';
import { BittyCompanion } from '../components/BittyCompanion';
import { getBittyLine } from '../utils/bittyDialogue';
import { validateProgressBackup } from '../utils/lessonEngine';
import { parseTimeHHMM, resolveAppLocale } from '../utils/timeLocale';
import {
  getWebNotificationPermission,
  isCapacitorLocalNotificationsAvailable,
  NotificationPermissionState,
  requestNotificationPermission,
} from '../services/notificationService';
import {
  hapticSliderTick,
  setSfxMasterVolume,
  triggerBittyPokeFeedback,
  triggerVolumePreviewClick,
  triggerWarningFeedback,
} from '../services/audioHapticService';
import {
  isBittyVoiceSupportedForLocale,
  playBittyVoice,
  stopBittyVoice,
} from '../services/bittyVoice';
import { BottomSheet } from '../components/BottomSheet';

interface SettingsSheetProps {
  isOpen: boolean;
  displayVersion?: string;
  progress: UserProgress;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  onSelectThemePreset: (presetId: string, origin?: ThemeTransitionOrigin) => void;
  onExportProgress: () => void;
  onImportProgress: (nextProgress: UserProgress) => void;
  onResetProgress: () => void;
  onRequestWipeData: () => void;
  onCheckUpdates: () => void;
  onTestNotification: () => Promise<void> | void;
  onClose: () => void;
}

export const SettingsSheet: React.FC<SettingsSheetProps> = ({
  isOpen,
  displayVersion = APP_VERSION,
  progress,
  onUpdateSettings,
  onSelectThemePreset,
  onExportProgress,
  onImportProgress,
  onResetProgress,
  onRequestWipeData,
  onCheckUpdates,
  onTestNotification,
  onClose,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [storageNotice, setStorageNotice] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [notifPermission, setNotifPermission] = useState<NotificationPermissionState>(() =>
    getWebNotificationPermission()
  );

  const { settings } = progress;
  const strings = getStrings(settings.locale);
  const activePreset = getThemePresetById(settings.themePresetId);
  const activeLangPref: LanguagePreference = settings.languagePreference ?? settings.locale ?? 'auto';
  const bittyVoiceSupported = isBittyVoiceSupportedForLocale(settings.locale);
  const activeFontId: UiFontId = settings.uiFont ?? 'plus-jakarta';
  const isNativeNotif = isCapacitorLocalNotificationsAvailable();

  useEffect(() => {
    if (!isOpen) {
      setStorageNotice(null);
      setShowResetConfirm(false);
    } else {
      setNotifPermission(getWebNotificationPermission());
    }
  }, [isOpen]);

  useEffect(() => {
    setStorageNotice(null);
  }, [settings.locale]);

  const handleExport = () => {
    try {
      onExportProgress();
      setStorageNotice({ type: 'success', text: strings.exportSuccess });
    } catch {
      setStorageNotice({ type: 'error', text: strings.importErrorInvalid });
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as unknown;
        const validation = validateProgressBackup(parsed);
        if (!validation.valid || !validation.progress) {
          setStorageNotice({ type: 'error', text: strings.importErrorInvalid });
          return;
        }
        onImportProgress(validation.progress);
        setStorageNotice({ type: 'success', text: strings.importSuccess });
      } catch {
        setStorageNotice({ type: 'error', text: strings.importErrorInvalid });
      }
    };
    reader.onerror = () => {
      setStorageNotice({ type: 'error', text: strings.importErrorInvalid });
    };
    reader.readAsText(file);
  };

  const handleConfirmReset = () => {
    onResetProgress();
    setShowResetConfirm(false);
    setStorageNotice({ type: 'success', text: strings.resetSuccess });
  };

  const fontSizeOptions: { id: CodeFontSize; label: string; sizeText?: string }[] = [
    { id: 'small', label: strings.fontSizeSmall, sizeText: '13' },
    { id: 'medium', label: strings.fontSizeMedium, sizeText: '15' },
    { id: 'large', label: strings.fontSizeLarge, sizeText: '18' },
    {
      id: 'system',
      label: settings.locale === 'id' ? 'Sistem' : 'System',
    },
  ];

  const goalOptions: DailyGoalMinutes[] = [5, 10, 15];

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      testId="settings-sheet"
      ariaLabelledBy="settings-sheet-title"
      maxWidthClass="max-w-[580px]"
      zIndexClass="z-40"
    >
      {/* Header */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b px-5 pb-4 pt-2"
        style={{ borderColor: 'var(--app-border)' }}
      >
        <h2
          id="settings-sheet-title"
          className="text-lg font-bold"
          style={{ color: 'var(--app-text)' }}
        >
          {strings.settingsTitle}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={strings.close}
          className="interactive-card flex h-11 w-11 items-center justify-center rounded-[12px] border cursor-pointer"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="pb-safe flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5">
          {/* THEME Section */}
          <section aria-labelledby="settings-theme-heading" className="animate-stagger-item" style={{ ['--stagger-i' as string]: 0 }}>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3
                id="settings-theme-heading"
                className="text-xs font-bold tracking-wider"
                style={{ color: 'var(--app-text-muted)' }}
              >
                {strings.themeSection}
              </h3>
              <span
                className="text-xs font-bold"
                style={{ color: 'var(--app-accent)' }}
              >
                {activePreset.name}
              </span>
            </div>
            <ThemePickerGrid
              activePresetId={settings.themePresetId}
              darkLabel={strings.darkPresetsLabel}
              lightLabel={strings.lightPresetsLabel}
              onSelectPreset={onSelectThemePreset}
            />
          </section>

          <hr style={{ borderColor: 'var(--app-border)' }} />

          {/* LANGUAGE Section (Auto / ID / EN) */}
          <section aria-labelledby="settings-lang-heading" className="space-y-2.5">
            <h3
              id="settings-lang-heading"
              className="text-xs font-bold tracking-wider"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {strings.languageSection}
            </h3>
            <div
              className="grid grid-cols-2 gap-1.5 rounded-[14px] border p-1.5"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              {(
                [
                  { id: 'auto' as LanguagePreference, label: strings.languageAutoLabel, spanFull: true },
                  { id: 'id' as LanguagePreference, label: strings.languageIndonesiaLabel, spanFull: false },
                  { id: 'en' as LanguagePreference, label: strings.languageEnglishLabel, spanFull: false },
                ]
              ).map((opt) => {
                const isSelected = activeLangPref === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`settings-lang-${opt.id}`}
                    onClick={() => {
                      const nextLocale = resolveAppLocale(opt.id);
                      if (!isBittyVoiceSupportedForLocale(nextLocale)) {
                        stopBittyVoice();
                      }
                      onUpdateSettings({
                        languagePreference: opt.id,
                        locale: nextLocale,
                      });
                    }}
                    aria-pressed={isSelected}
                    className={`${
                      opt.spanFull ? 'col-span-2' : 'col-span-1'
                    } flex min-h-[44px] min-w-0 items-center justify-center gap-1.5 rounded-[10px] px-2.5 text-xs font-bold transition-colors cursor-pointer sm:text-sm`}
                    style={{
                      backgroundColor: isSelected ? 'var(--app-accent)' : 'transparent',
                      color: isSelected ? 'var(--app-on-accent)' : 'var(--app-text)',
                    }}
                  >
                    {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    <span className="truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>
            {activeLangPref === 'auto' && (
              <p
                data-testid="settings-lang-auto-resolved"
                className="text-xs font-medium"
                style={{ color: 'var(--app-text-muted)' }}
              >
                {strings.languageAutoResolvedNote(
                  settings.locale === 'id'
                    ? strings.languageIndonesiaLabel
                    : strings.languageEnglishLabel
                )}
              </p>
            )}
            {!bittyVoiceSupported && (
              <p
                data-testid="settings-lang-voice-notice"
                className="rounded-[12px] border px-3 py-2 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text-muted)',
                }}
              >
                {strings.bittyVoiceIndonesianOnlyNotice}
              </p>
            )}
          </section>

          <hr style={{ borderColor: 'var(--app-border)' }} />

          {/* FONT STYLE Section (3 Curated + Follow Device) */}
          <section aria-labelledby="settings-font-heading" className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Type className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
                <h3
                  id="settings-font-heading"
                  className="text-xs font-bold tracking-wider"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {strings.fontStyleSection}
                </h3>
              </div>
              <span
                data-testid="settings-active-font-label"
                className="truncate text-xs font-bold"
                style={{ color: 'var(--app-accent)' }}
              >
                {getUiFontLabel(activeFontId, settings.locale)}
              </span>
            </div>

            <p className="text-xs leading-relaxed" style={{ color: 'var(--app-text-muted)' }}>
              {strings.fontStyleDesc}
            </p>

            <div className="grid grid-cols-2 gap-2">
              {UI_FONT_OPTIONS.map((opt) => {
                const isSelected = activeFontId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    data-testid={`settings-font-${opt.id}`}
                    aria-pressed={isSelected}
                    onClick={() => onUpdateSettings({ uiFont: opt.id })}
                    className="interactive-card flex min-h-[84px] min-w-0 cursor-pointer flex-col items-start justify-between rounded-[14px] border p-3 text-left transition-colors"
                    style={{
                      backgroundColor: isSelected ? 'var(--app-accent-soft)' : 'var(--app-bg)',
                      borderColor: isSelected ? 'var(--app-accent)' : 'var(--app-border)',
                      color: 'var(--app-text)',
                      fontFamily: opt.cssStack,
                    }}
                  >
                    <div className="flex w-full items-center justify-between gap-1.5">
                      <span
                        className="text-base font-extrabold leading-none tracking-tight"
                        style={{ color: isSelected ? 'var(--app-accent)' : 'var(--app-text)' }}
                      >
                        {opt.sample}
                      </span>
                      {isSelected && (
                        <Check
                          className="h-4 w-4 shrink-0"
                          style={{ color: 'var(--app-accent)' }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="mt-2 min-w-0 w-full">
                      <p className="truncate text-xs font-bold leading-snug">
                        {opt.label[settings.locale]}
                      </p>
                      <p
                        className="truncate text-[11px] leading-tight"
                        style={{ color: 'var(--app-text-muted)' }}
                      >
                        {opt.caption[settings.locale]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <hr style={{ borderColor: 'var(--app-border)' }} />

          {/* REMINDERS & NOTIFICATIONS Section (Bitty Personality-Driven) */}
          <section aria-labelledby="settings-notifications-heading" className="space-y-3">
            <h3
              id="settings-notifications-heading"
              className="text-xs font-bold tracking-wider"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {strings.notificationsSection}
            </h3>

            <div
              data-testid="settings-notifications-card"
              className="space-y-3.5 rounded-[18px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                  <Bell
                    className="h-5 w-5 shrink-0"
                    style={{
                      color: settings.notificationsEnabled
                        ? 'var(--app-accent)'
                        : 'var(--app-text-muted)',
                    }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold" style={{ color: 'var(--app-text)' }}>
                      {strings.notificationsToggle}
                    </p>
                    <p className="text-xs leading-snug" style={{ color: 'var(--app-text-muted)' }}>
                      {strings.notificationsToggleDesc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  data-testid="settings-notifications-toggle"
                  aria-checked={Boolean(settings.notificationsEnabled)}
                  aria-label={strings.notificationsToggle}
                  onClick={async () => {
                    const nextEnabled = !settings.notificationsEnabled;
                    if (nextEnabled) {
                      const perm = await requestNotificationPermission();
                      setNotifPermission(perm);
                    }
                    onUpdateSettings({ notificationsEnabled: nextEnabled });
                  }}
                  className="flex min-h-[44px] min-w-[56px] shrink-0 cursor-pointer items-center justify-center rounded-full"
                >
                  <span
                    className="relative flex h-8 w-14 items-center rounded-full border p-1 transition-colors"
                    style={{
                      backgroundColor: settings.notificationsEnabled
                        ? 'var(--app-accent)'
                        : 'var(--app-surface)',
                      borderColor: settings.notificationsEnabled
                        ? 'var(--app-accent)'
                        : 'var(--app-border)',
                    }}
                  >
                    <span
                      className="h-5 w-5 rounded-full transition-transform"
                      style={{
                        backgroundColor: settings.notificationsEnabled
                          ? 'var(--app-on-accent)'
                          : 'var(--app-text-muted)',
                        transform: settings.notificationsEnabled
                          ? 'translateX(22px)'
                          : 'translateX(0)',
                      }}
                    />
                  </span>
                </button>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-3 border-t pt-3"
                style={{ borderColor: 'var(--app-border)' }}
              >
                <label
                  htmlFor="settings-reminder-time-input"
                  className="flex items-center gap-2 text-xs font-semibold"
                  style={{ color: 'var(--app-text)' }}
                >
                  <Clock
                    className="h-4 w-4 shrink-0"
                    style={{ color: 'var(--app-accent)' }}
                    aria-hidden="true"
                  />
                  <span>{strings.reminderTimeLabel}</span>
                </label>

                <input
                  id="settings-reminder-time-input"
                  data-testid="settings-reminder-time-input"
                  type="time"
                  value={parseTimeHHMM(settings.reminderTime).normalized}
                  onChange={(e) => {
                    const parsed = parseTimeHHMM(e.target.value);
                    onUpdateSettings({ reminderTime: parsed.normalized });
                  }}
                  className="min-h-[44px] rounded-[10px] border px-3 text-xs font-bold tabular-nums"
                  style={{
                    backgroundColor: 'var(--app-surface)',
                    borderColor: 'var(--app-border)',
                    color: 'var(--app-text)',
                  }}
                />
              </div>

              {settings.notificationsEnabled && (
                <p
                  data-testid="settings-notifications-status"
                  className="text-xs leading-relaxed"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {isNativeNotif
                    ? strings.notificationsActiveNote
                    : notifPermission === 'denied'
                    ? strings.notificationsPermissionDenied
                    : notifPermission === 'unsupported'
                    ? strings.notificationsInAppFallbackNote
                    : strings.notificationsActiveNote}
                </p>
              )}

              <button
                type="button"
                data-testid="settings-test-notification-btn"
                onClick={() => void onTestNotification()}
                className="interactive-card flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[12px] border px-4 text-xs font-bold sm:text-sm"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-accent)',
                }}
              >
                <Bell className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{strings.testNotificationBtn}</span>
              </button>
            </div>
          </section>

          <hr style={{ borderColor: 'var(--app-border)' }} />

          {/* LEARNING EXPERIENCE Section (Grouped Tonal Card) */}
          <section aria-labelledby="settings-learning-heading" className="space-y-4">
            <h3
              id="settings-learning-heading"
              className="text-xs font-bold tracking-wider uppercase"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {strings.learningExperienceTitle}
            </h3>

            {/* Grouped Learning Experience Toggles Card */}
            <div
              data-testid="settings-learning-experience-card"
              className="divide-y overflow-hidden rounded-[18px] border"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              {/* 1. Sound Effects + Volume SFX Slider */}
              <div className="space-y-3.5 px-4 py-3.5" style={{ borderColor: 'var(--app-border)' }}>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    {settings.soundEnabled && settings.sfxVolume > 0 ? (
                      <Volume2
                        className="h-5 w-5 shrink-0"
                        style={{ color: 'var(--app-accent)' }}
                        aria-hidden="true"
                      />
                    ) : (
                      <VolumeX
                        className="h-5 w-5 shrink-0"
                        style={{ color: 'var(--app-text-muted)' }}
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold" style={{ color: 'var(--app-text)' }}>
                        {strings.soundEffects}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--app-text-muted)' }}>
                        {strings.soundEffectsDesc}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={settings.soundEnabled}
                    aria-label={strings.soundEffects}
                    onClick={() =>
                      onUpdateSettings({ soundEnabled: !settings.soundEnabled })
                    }
                    className="flex min-h-[44px] min-w-[56px] shrink-0 cursor-pointer items-center justify-center rounded-full"
                  >
                    <span
                      className="relative flex h-8 w-14 items-center rounded-full border p-1 transition-colors"
                      style={{
                        backgroundColor: settings.soundEnabled
                          ? 'var(--app-accent)'
                          : 'var(--app-surface)',
                        borderColor: settings.soundEnabled
                          ? 'var(--app-accent)'
                          : 'var(--app-border)',
                      }}
                    >
                      <span
                        className="h-5 w-5 rounded-full transition-transform"
                        style={{
                          backgroundColor: settings.soundEnabled
                            ? 'var(--app-on-accent)'
                            : 'var(--app-text-muted)',
                          transform: settings.soundEnabled ? 'translateX(22px)' : 'translateX(0)',
                        }}
                      />
                    </span>
                  </button>
                </div>

                {/* Volume SFX Slider */}
                <div
                  className="border-t pt-3"
                  style={{ borderColor: 'var(--app-border)' }}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <label
                      htmlFor="settings-sfx-volume-slider"
                      className="text-xs font-semibold"
                      style={{ color: 'var(--app-text)' }}
                    >
                      {strings.sfxVolumeLabel}
                    </label>
                    <span
                      data-testid="sfx-volume-value"
                      className="text-xs font-bold tabular-nums"
                      style={{
                        color:
                          settings.soundEnabled && settings.sfxVolume > 0
                            ? 'var(--app-accent)'
                            : 'var(--app-text-muted)',
                      }}
                    >
                      {settings.sfxVolume === 0
                        ? `0% (${strings.sfxVolumeMuted})`
                        : `${settings.sfxVolume}%`}
                    </span>
                  </div>

                  <div className="flex min-h-[44px] items-center">
                    <input
                      id="settings-sfx-volume-slider"
                      data-testid="sfx-volume-slider"
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={settings.sfxVolume}
                      disabled={!settings.soundEnabled}
                      aria-label={strings.sfxVolumeLabel}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={settings.sfxVolume}
                      aria-valuetext={`${settings.sfxVolume}%`}
                      onChange={(e) => {
                        const nextVal = Number(e.target.value);
                        setSfxMasterVolume(nextVal);
                        hapticSliderTick(settings.hapticsEnabled);
                        onUpdateSettings({ sfxVolume: nextVal });
                      }}
                      onPointerUp={(e) => {
                        const val = Number((e.target as HTMLInputElement).value);
                        triggerVolumePreviewClick(val, settings.soundEnabled);
                      }}
                      onKeyUp={(e) => {
                        if (
                          e.key === 'ArrowLeft' ||
                          e.key === 'ArrowRight' ||
                          e.key === 'ArrowUp' ||
                          e.key === 'ArrowDown'
                        ) {
                          const val = Number((e.target as HTMLInputElement).value);
                          triggerVolumePreviewClick(val, settings.soundEnabled);
                        }
                      }}
                      className="bitloop-slider"
                      style={{
                        background: `linear-gradient(to right, var(--app-accent) 0%, var(--app-accent) ${settings.sfxVolume}%, var(--app-border) ${settings.sfxVolume}%, var(--app-border) 100%)`,
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* 1b. Bitty Voice Toggle (Spoken Clips vs Text-Only Mode; Indonesian only) */}
              <div
                className="flex flex-col gap-2 px-4 py-3.5"
                style={{ borderColor: 'var(--app-border)' }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-3">
                    {bittyVoiceSupported && settings.bittyVoiceEnabled ? (
                      <Mic
                        className="h-5 w-5 shrink-0"
                        style={{ color: 'var(--app-accent)' }}
                        aria-hidden="true"
                      />
                    ) : (
                      <MicOff
                        className="h-5 w-5 shrink-0"
                        style={{ color: 'var(--app-text-muted)' }}
                        aria-hidden="true"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold" style={{ color: 'var(--app-text)' }}>
                        {strings.bittyVoiceToggle}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--app-text-muted)' }}>
                        {bittyVoiceSupported
                          ? strings.bittyVoiceToggleDesc
                          : strings.bittyVoiceIndonesianOnlyNotice}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    data-testid="settings-bitty-voice-toggle"
                    disabled={!bittyVoiceSupported}
                    aria-checked={bittyVoiceSupported && settings.bittyVoiceEnabled}
                    aria-label={strings.bittyVoiceToggle}
                    onClick={() => {
                      if (!bittyVoiceSupported) return;
                      const nextEnabled = !settings.bittyVoiceEnabled;
                      if (!nextEnabled) {
                        stopBittyVoice();
                      }
                      onUpdateSettings({ bittyVoiceEnabled: nextEnabled });
                    }}
                    className="flex min-h-[44px] min-w-[56px] shrink-0 cursor-pointer items-center justify-center rounded-full disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <span
                      className="relative flex h-8 w-14 items-center rounded-full border p-1 transition-colors"
                      style={{
                        backgroundColor:
                          bittyVoiceSupported && settings.bittyVoiceEnabled
                            ? 'var(--app-accent)'
                            : 'var(--app-surface)',
                        borderColor:
                          bittyVoiceSupported && settings.bittyVoiceEnabled
                            ? 'var(--app-accent)'
                            : 'var(--app-border)',
                      }}
                    >
                      <span
                        className="h-5 w-5 rounded-full transition-transform"
                        style={{
                          backgroundColor:
                            bittyVoiceSupported && settings.bittyVoiceEnabled
                              ? 'var(--app-on-accent)'
                              : 'var(--app-text-muted)',
                          transform:
                            bittyVoiceSupported && settings.bittyVoiceEnabled
                              ? 'translateX(22px)'
                              : 'translateX(0)',
                        }}
                      />
                    </span>
                  </button>
                </div>
              </div>

              {/* 2. Haptic Feedback Toggle */}
              <div
                className="flex items-center justify-between gap-4 px-4 py-3.5"
                style={{ borderColor: 'var(--app-border)' }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Vibrate
                    className="h-5 w-5 shrink-0"
                    style={{ color: 'var(--app-accent)' }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold" style={{ color: 'var(--app-text)' }}>
                      {strings.hapticFeedback}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--app-text-muted)' }}>
                      {strings.hapticFeedbackDesc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.hapticsEnabled}
                  aria-label={strings.hapticFeedback}
                  onClick={() =>
                    onUpdateSettings({ hapticsEnabled: !settings.hapticsEnabled })
                  }
                  className="flex min-h-[44px] min-w-[56px] shrink-0 cursor-pointer items-center justify-center rounded-full"
                >
                  <span
                    className="relative flex h-8 w-14 items-center rounded-full border p-1 transition-colors"
                    style={{
                      backgroundColor: settings.hapticsEnabled
                        ? 'var(--app-accent)'
                        : 'var(--app-surface)',
                      borderColor: settings.hapticsEnabled
                        ? 'var(--app-accent)'
                        : 'var(--app-border)',
                    }}
                  >
                    <span
                      className="h-5 w-5 rounded-full transition-transform"
                      style={{
                        backgroundColor: settings.hapticsEnabled
                          ? 'var(--app-on-accent)'
                          : 'var(--app-text-muted)',
                        transform: settings.hapticsEnabled ? 'translateX(22px)' : 'translateX(0)',
                      }}
                    />
                  </span>
                </button>
              </div>

              {/* 3. Animations Toggle */}
              <div
                className="flex items-center justify-between gap-4 px-4 py-3.5"
                style={{ borderColor: 'var(--app-border)' }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Sparkles
                    className="h-5 w-5 shrink-0"
                    style={{ color: 'var(--app-accent)' }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold" style={{ color: 'var(--app-text)' }}>
                      {strings.animationsToggle}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--app-text-muted)' }}>
                      {strings.animationsToggleDesc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  data-testid="settings-animations-toggle"
                  aria-checked={settings.animationsEnabled}
                  aria-label={strings.animationsToggle}
                  onClick={() =>
                    onUpdateSettings({ animationsEnabled: !settings.animationsEnabled })
                  }
                  className="flex min-h-[44px] min-w-[56px] shrink-0 cursor-pointer items-center justify-center rounded-full"
                >
                  <span
                    className="relative flex h-8 w-14 items-center rounded-full border p-1 transition-colors"
                    style={{
                      backgroundColor: settings.animationsEnabled
                        ? 'var(--app-accent)'
                        : 'var(--app-surface)',
                      borderColor: settings.animationsEnabled
                        ? 'var(--app-accent)'
                        : 'var(--app-border)',
                    }}
                  >
                    <span
                      className="h-5 w-5 rounded-full transition-transform"
                      style={{
                        backgroundColor: settings.animationsEnabled
                          ? 'var(--app-on-accent)'
                          : 'var(--app-text-muted)',
                        transform: settings.animationsEnabled ? 'translateX(22px)' : 'translateX(0)',
                      }}
                    />
                  </span>
                </button>
              </div>

              {/* 4. Motivational Messages Toggle */}
              <div
                className="flex items-center justify-between gap-4 px-4 py-3.5"
                style={{ borderColor: 'var(--app-border)' }}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <MessageSquareHeart
                    className="h-5 w-5 shrink-0"
                    style={{ color: 'var(--app-accent)' }}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold" style={{ color: 'var(--app-text)' }}>
                      {strings.motivationalToggle}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--app-text-muted)' }}>
                      {strings.motivationalToggleDesc}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  data-testid="settings-motivational-toggle"
                  aria-checked={settings.motivationalMessagesEnabled}
                  aria-label={strings.motivationalToggle}
                  onClick={() =>
                    onUpdateSettings({
                      motivationalMessagesEnabled: !settings.motivationalMessagesEnabled,
                    })
                  }
                  className="flex min-h-[44px] min-w-[56px] shrink-0 cursor-pointer items-center justify-center rounded-full"
                >
                  <span
                    className="relative flex h-8 w-14 items-center rounded-full border p-1 transition-colors"
                    style={{
                      backgroundColor: settings.motivationalMessagesEnabled
                        ? 'var(--app-accent)'
                        : 'var(--app-surface)',
                      borderColor: settings.motivationalMessagesEnabled
                        ? 'var(--app-accent)'
                        : 'var(--app-border)',
                    }}
                  >
                    <span
                      className="h-5 w-5 rounded-full transition-transform"
                      style={{
                        backgroundColor: settings.motivationalMessagesEnabled
                          ? 'var(--app-on-accent)'
                          : 'var(--app-text-muted)',
                        transform: settings.motivationalMessagesEnabled
                          ? 'translateX(22px)'
                          : 'translateX(0)',
                      }}
                    />
                  </span>
                </button>
              </div>
            </div>

            {/* Bitty Personality Selector with Live SVG Expression Preview */}
            <div
              data-testid="settings-bitty-personality-card"
              className="space-y-3 rounded-[18px] border p-4"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div>
                <p className="text-sm font-semibold" style={{ color: 'var(--app-text)' }}>
                  {strings.bittyPersonalityTitle}
                </p>
                <p className="mt-0.5 text-xs" style={{ color: 'var(--app-text-muted)' }}>
                  {strings.bittyPersonalityDesc}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(['normal', 'sinis', 'menggoda'] as BittyPersonality[]).map((mode) => {
                  const active = (settings.bittyPersonality ?? 'normal') === mode;
                  const previewMood =
                    mode === 'sinis' ? 'diagnose' : mode === 'menggoda' ? 'happy' : 'welcome';
                  return (
                    <button
                      key={mode}
                      type="button"
                      data-testid={`settings-bitty-personality-${mode}`}
                      aria-pressed={active}
                      onClick={() => {
                        triggerBittyPokeFeedback(settings.soundEnabled, settings.hapticsEnabled);
                        onUpdateSettings({ bittyPersonality: mode });
                        if (bittyVoiceSupported && settings.bittyVoiceEnabled) {
                          playBittyVoice('onboarding_03_preview', {
                            locale: settings.locale,
                            personality: mode,
                            enabled: true,
                            volumePercent: settings.sfxVolume,
                          });
                        }
                      }}
                      className="interactive-card flex min-h-[82px] min-w-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[14px] border px-2 py-2.5 text-center transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--app-accent-soft)' : 'var(--app-surface)',
                        borderColor: active ? 'var(--app-accent)' : 'var(--app-border)',
                        color: active ? 'var(--app-accent)' : 'var(--app-text)',
                      }}
                    >
                      <BittyCompanion
                        mood={previewMood}
                        personality={mode}
                        size={36}
                        label={strings.bittyPersonalityNames[mode]}
                      />
                      <span className="text-xs font-extrabold leading-none">
                        {strings.bittyPersonalityNames[mode]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p
                data-testid="settings-bitty-preview-quote"
                className="rounded-[12px] border px-3 py-2 text-xs leading-relaxed"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text-muted)',
                }}
              >
                &ldquo;
                {getBittyLine(
                  settings.bittyPersonality ?? 'normal',
                  'preview',
                  settings.locale,
                  progress.profile.displayName || strings.motivationalFallbackName
                )}
                &rdquo;
              </p>
            </div>

            {/* Code Font Size */}
            <div>
              <p
                className="mb-2 text-sm font-semibold"
                style={{ color: 'var(--app-text)' }}
              >
                {strings.codeFontSize}
              </p>
              <div
                className="grid grid-cols-2 gap-1.5 rounded-[14px] border p-1.5 sm:grid-cols-4"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                }}
              >
                {fontSizeOptions.map((opt) => {
                  const active = settings.codeFontSize === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      data-testid={`settings-code-font-${opt.id}`}
                      onClick={() => onUpdateSettings({ codeFontSize: opt.id })}
                      aria-pressed={active}
                      className="flex min-h-[44px] min-w-0 items-center justify-center overflow-hidden rounded-[10px] px-2 text-xs font-bold transition-colors cursor-pointer"
                      style={{
                        backgroundColor: active ? 'var(--app-accent)' : 'transparent',
                        color: active ? 'var(--app-on-accent)' : 'var(--app-text)',
                      }}
                    >
                      <span className="truncate">
                        {opt.sizeText ? `${opt.label} (${opt.sizeText})` : opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Daily Goal */}
            <div>
              <p
                className="mb-2 text-sm font-semibold"
                style={{ color: 'var(--app-text)' }}
              >
                {strings.dailyGoal}
              </p>
              <div
                className="grid grid-cols-3 gap-1.5 rounded-[14px] border p-1.5"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                }}
              >
                {goalOptions.map((minutes) => {
                  const active = settings.dailyGoalMinutes === minutes;
                  return (
                    <button
                      key={minutes}
                      type="button"
                      onClick={() => onUpdateSettings({ dailyGoalMinutes: minutes })}
                      aria-pressed={active}
                      className="flex min-h-[44px] min-w-0 items-center justify-center overflow-hidden rounded-[10px] px-1.5 text-xs font-bold tabular-nums transition-colors cursor-pointer sm:px-2"
                      style={{
                        backgroundColor: active ? 'var(--app-accent)' : 'transparent',
                        color: active ? 'var(--app-on-accent)' : 'var(--app-text)',
                      }}
                    >
                      <span className="truncate">
                        {minutes} {strings.minutesShort}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <hr style={{ borderColor: 'var(--app-border)' }} />

          {/* STORAGE Section */}
          <section aria-labelledby="settings-storage-heading" className="space-y-3">
            <h3
              id="settings-storage-heading"
              className="text-xs font-bold tracking-wider"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {strings.storageSection}
            </h3>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
              aria-label={strings.importProgress}
            />

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleExport}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{strings.exportProgress}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <Upload className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{strings.importProgress}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(true)}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-border)',
                  color: 'var(--app-text)',
                }}
              >
                <Trash2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{strings.resetProgress}</span>
              </button>

              <button
                type="button"
                data-testid="settings-wipe-data-btn"
                onClick={() => {
                  triggerWarningFeedback(settings.soundEnabled, settings.hapticsEnabled);
                  onClose();
                  onRequestWipeData();
                }}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-bold"
                style={{
                  backgroundColor: 'var(--app-error-bg)',
                  borderColor: 'var(--app-error-border)',
                  color: 'var(--app-error)',
                }}
              >
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{strings.wipeDataBtn}</span>
              </button>
            </div>

            {storageNotice && (
              <p
                className="rounded-[10px] border px-3.5 py-2.5 text-xs font-semibold"
                role="status"
                style={{
                  backgroundColor:
                    storageNotice.type === 'success'
                      ? 'var(--app-success-bg)'
                      : 'var(--app-error-bg)',
                  borderColor:
                    storageNotice.type === 'success'
                      ? 'var(--app-success-border)'
                      : 'var(--app-error-border)',
                  color:
                    storageNotice.type === 'success'
                      ? 'var(--app-success)'
                      : 'var(--app-error)',
                }}
              >
                {storageNotice.text}
              </p>
            )}

            {showResetConfirm && (
              <div
                className="rounded-[14px] border p-4"
                style={{
                  backgroundColor: 'var(--app-bg)',
                  borderColor: 'var(--app-error-border)',
                }}
              >
                <p className="text-sm font-bold" style={{ color: 'var(--app-error)' }}>
                  {strings.resetDialogTitle}
                </p>
                <p
                  className="mt-1 text-xs leading-relaxed"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {strings.resetDialogBody}
                </p>
                <div className="mt-3 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowResetConfirm(false)}
                    className="min-h-[44px] rounded-[10px] border px-3.5 text-xs font-semibold cursor-pointer"
                    style={{
                      backgroundColor: 'var(--app-surface)',
                      borderColor: 'var(--app-border)',
                      color: 'var(--app-text)',
                    }}
                  >
                    {strings.cancel}
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="tactile-btn min-h-[44px] rounded-[10px] border px-3.5 text-xs font-bold cursor-pointer"
                    style={{
                      backgroundColor: 'var(--app-error)',
                      color: 'var(--app-on-error)',
                      borderColor: 'var(--app-error-border)',
                    }}
                  >
                    {strings.resetConfirmBtn}
                  </button>
                </div>
              </div>
            )}
          </section>

          <hr style={{ borderColor: 'var(--app-border)' }} />

          {/* UPDATES & VERSION Section */}
          <section aria-labelledby="settings-updates-heading" className="space-y-3">
            <h3
              id="settings-updates-heading"
              className="text-xs font-bold tracking-wider"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {strings.updatesSection}
            </h3>

            <div
              className="flex flex-col gap-3 rounded-[14px] border p-4 sm:flex-row sm:items-center sm:justify-between"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <div className="space-y-0.5 text-xs tabular-nums">
                <p style={{ color: 'var(--app-text)' }}>
                  <span style={{ color: 'var(--app-text-muted)' }}>
                    {strings.appVersionLabel}:{' '}
                  </span>
                  <strong data-testid="settings-app-version">{displayVersion}</strong>
                </p>
                <p style={{ color: 'var(--app-text)' }}>
                  <span style={{ color: 'var(--app-text-muted)' }}>
                    {strings.contentVersionLabel}:{' '}
                  </span>
                  <strong>v{progress.contentVersion}</strong>
                </p>
              </div>

              <button
                type="button"
                onClick={onCheckUpdates}
                className="tactile-btn flex min-h-[44px] items-center justify-center gap-2 rounded-[14px] border px-4 text-sm font-bold cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: 'var(--app-accent)',
                  color: 'var(--app-on-accent)',
                  borderColor: 'var(--app-accent-depth)',
                }}
              >
                <RefreshCw className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{strings.checkUpdates}</span>
              </button>
            </div>
          </section>
      </div>
    </BottomSheet>
  );
};
