import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  Clock,
  GraduationCap,
  Layers,
  Puzzle,
  Shuffle,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AppLocale,
  AvatarConfig,
  AvatarGender,
  BittyPersonality,
  CourseMeta,
  DailyGoalMinutes,
  OnboardingGoal,
  SkillLevel,
} from '../models/types';
import { getStrings, pickText } from '../l10n/strings';
import { BittyCompanion } from '../components/BittyCompanion';
import { LanguageIcon } from '../components/LanguageIcon';
import { CrosshairGridBackdrop } from '../components/CrosshairGridBackdrop';
import {
  AVATAR_BG_PALETTE,
  AVATAR_FEMALE_SHIRT_PALETTE,
  AVATAR_SHIRT_PALETTE,
  AVATAR_SKIN_PALETTE,
  UserAvatar,
} from '../components/UserAvatar';
import {
  DEFAULT_AVATAR_CONFIG,
  clampAvatarConfig,
  randomizeAvatarConfig,
} from '../utils/leagueEngine';
import { getBittyLine } from '../utils/bittyDialogue';
import {
  triggerBittyPokeFeedback,
  triggerCompleteFeedback,
  triggerTapFeedback,
  triggerTourStepFeedback,
} from '../services/audioHapticService';
import {
  getOnboardingLanguageClipId,
  isBittyVoiceSupportedForLocale,
  playBittyVoice,
  stopBittyVoice,
} from '../services/bittyVoice';

export interface OnboardingResult {
  displayName: string;
  avatar: AvatarConfig;
  bittyPersonality: BittyPersonality;
  goal: OnboardingGoal;
  skillLevel: SkillLevel;
  dailyGoalMinutes: DailyGoalMinutes;
  courseId: string;
}

interface OnboardingScreenProps {
  catalog: CourseMeta[];
  locale: AppLocale;
  soundEnabled: boolean;
  bittyVoiceEnabled: boolean;
  sfxVolume: number;
  hapticsEnabled: boolean;
  onToggleBittyVoice: () => void;
  onComplete: (result: OnboardingResult) => void;
}

type OnboardingStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
const TOTAL_STEPS = 8;

const SkillLevelBars: React.FC<{ bars: 1 | 2 | 3 | 4; selected: boolean }> = ({
  bars,
  selected,
}) => (
  <svg width="28" height="24" viewBox="0 0 28 24" fill="none" aria-hidden="true" className="shrink-0">
    {[1, 2, 3, 4].map((level) => {
      const active = level <= bars;
      const height = 5 + level * 4;
      const x = 2 + (level - 1) * 6.5;
      const y = 22 - height;
      return (
        <rect
          key={level}
          x={x}
          y={y}
          width="4.5"
          height={height}
          rx="1.8"
          fill={
            active
              ? selected
                ? 'var(--app-on-accent)'
                : 'var(--app-accent)'
              : selected
              ? 'var(--app-on-accent)'
              : 'var(--app-border)'
          }
          fillOpacity={active ? 1 : selected ? 0.28 : 0.7}
        />
      );
    })}
  </svg>
);

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  catalog,
  locale,
  soundEnabled,
  bittyVoiceEnabled,
  sfxVolume,
  hapticsEnabled,
  onToggleBittyVoice,
  onComplete,
}) => {
  const strings = getStrings(locale);
  const [step, setStep] = useState<OnboardingStep>(1);
  const [nameInput, setNameInput] = useState('');
  const [avatar, setAvatar] = useState<AvatarConfig>(() => ({ ...DEFAULT_AVATAR_CONFIG }));
  const [bittyPersonality, setBittyPersonality] = useState<BittyPersonality>('normal');
  const [goal, setGoal] = useState<OnboardingGoal | null>(null);
  const [skillLevel, setSkillLevel] = useState<SkillLevel | null>(null);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<DailyGoalMinutes>(10);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    catalog[0]?.id ?? 'python_basics'
  );
  const [wiggleTick, setWiggleTick] = useState(1);

  const trimmedName = nameInput.trim();
  const displayPreviewName = trimmedName || (locale === 'id' ? 'Teman' : 'Coder');

  const selectedCourse = useMemo(
    () => catalog.find((c) => c.id === selectedCourseId) ?? catalog[0] ?? null,
    [catalog, selectedCourseId]
  );

  const selectedCourseName = selectedCourse
    ? pickText(selectedCourse.title, locale)
    : 'Python';

  const hairLabels =
    avatar.gender === 'female' ? strings.avatarFemaleHairLabels : strings.avatarMaleHairLabels;
  const accessoryLabels =
    avatar.gender === 'female'
      ? strings.avatarFemaleAccessoryLabels
      : strings.avatarMaleAccessoryLabels;
  const shirtPalette =
    avatar.gender === 'female' ? AVATAR_FEMALE_SHIRT_PALETTE : AVATAR_SHIRT_PALETTE;

  const activePersonality: BittyPersonality = step >= 3 ? bittyPersonality : 'normal';

  // Play the matching Bitty spoken clip on each onboarding step (single-channel, zero overlap)
  const voiceSupported = isBittyVoiceSupportedForLocale(locale);

  useEffect(() => {
    if (!bittyVoiceEnabled || !voiceSupported) {
      stopBittyVoice();
      return;
    }

    const voiceOpts = {
      locale,
      personality: activePersonality,
      enabled: bittyVoiceEnabled,
      volumePercent: sfxVolume,
    };

    switch (step) {
      case 1:
        playBittyVoice('onboarding_01_intro', voiceOpts);
        break;
      case 2:
        playBittyVoice('onboarding_02_avatar', voiceOpts);
        break;
      case 3:
        playBittyVoice('onboarding_03_preview', voiceOpts);
        break;
      case 4:
        playBittyVoice('onboarding_04_goal', voiceOpts);
        break;
      case 5:
        playBittyVoice('onboarding_05_level', voiceOpts);
        break;
      case 6:
        playBittyVoice('onboarding_06_daily_goal', voiceOpts);
        break;
      case 7: {
        const langKey = selectedCourse?.languageKey ?? 'python';
        playBittyVoice(getOnboardingLanguageClipId(langKey), voiceOpts);
        break;
      }
      case 8: {
        playBittyVoice('onboarding_08_ready', voiceOpts);
        break;
      }
    }
  }, [step, bittyVoiceEnabled, voiceSupported, locale, activePersonality, sfxVolume, selectedCourse?.languageKey]);

  useEffect(() => {
    return () => {
      stopBittyVoice();
    };
  }, []);

  const bittyMood =
    step === 8
      ? 'happy'
      : step === 3 && bittyPersonality === 'sinis'
      ? 'diagnose'
      : step === 3 && bittyPersonality === 'menggoda'
      ? 'happy'
      : 'welcome';

  const bittySpeech = (() => {
    switch (step) {
      case 1:
        return strings.onboardingStep1Bubble;
      case 2:
        return strings.onboardingGenderBubble(displayPreviewName);
      case 3:
        return getBittyLine(bittyPersonality, 'preview', locale, displayPreviewName);
      case 4:
        return strings.onboardingStep2Bubble(displayPreviewName);
      case 5:
        return strings.onboardingStep3Bubble;
      case 6:
        return locale === 'id'
          ? 'Mau latihan berapa menit per hari? Pilih target yang nyaman biar tetap konsisten!'
          : 'How many minutes a day do you want to code? Pick a pace you can keep up daily!';
      case 7:
        return strings.onboardingStep4Bubble;
      case 8:
        return strings.onboardingStep5Bubble(displayPreviewName, selectedCourseName);
    }
  })();

  const goalOptions: {
    id: OnboardingGoal;
    label: string;
    icon: React.ReactNode;
  }[] = [
    { id: 'school', label: strings.onboardingGoalSchool, icon: <GraduationCap size={20} aria-hidden="true" /> },
    { id: 'career', label: strings.onboardingGoalCareer, icon: <Briefcase size={20} aria-hidden="true" /> },
    { id: 'projects', label: strings.onboardingGoalProjects, icon: <Layers size={20} aria-hidden="true" /> },
    { id: 'hobby', label: strings.onboardingGoalHobby, icon: <Puzzle size={20} aria-hidden="true" /> },
  ];

  const skillOptions: {
    id: SkillLevel;
    title: string;
    desc: string;
    bars: 1 | 2 | 3 | 4;
  }[] = [
    {
      id: 'beginner',
      title: strings.onboardingSkillBeginnerTitle,
      desc: strings.onboardingSkillBeginnerDesc,
      bars: 1,
    },
    {
      id: 'basic',
      title: strings.onboardingSkillBasicTitle,
      desc: strings.onboardingSkillBasicDesc,
      bars: 2,
    },
    {
      id: 'intermediate',
      title: strings.onboardingSkillIntermediateTitle,
      desc: strings.onboardingSkillIntermediateDesc,
      bars: 3,
    },
    {
      id: 'advanced',
      title: strings.onboardingSkillAdvancedTitle,
      desc: strings.onboardingSkillAdvancedDesc,
      bars: 4,
    },
  ];

  const personalityOptions: BittyPersonality[] = ['normal', 'sinis', 'menggoda'];

  const dailyGoalOptions: {
    minutes: DailyGoalMinutes;
    title: string;
    desc: string;
  }[] =
    locale === 'id'
      ? [
          { minutes: 5, title: 'Santai', desc: '5 menit per hari · pemanasan ringan' },
          { minutes: 10, title: 'Reguler', desc: '10 menit per hari · ritme paling seimbang' },
          { minutes: 15, title: 'Serius', desc: '15 menit per hari · progres lebih cepat' },
        ]
      : [
          { minutes: 5, title: 'Casual', desc: '5 min per day · light warm-up' },
          { minutes: 10, title: 'Regular', desc: '10 min per day · balanced daily pace' },
          { minutes: 15, title: 'Serious', desc: '15 min per day · faster steady progress' },
        ];

  const canProceed = (() => {
    if (step === 1) return trimmedName.length >= 1;
    if (step === 4) return goal !== null;
    if (step === 5) return skillLevel !== null;
    if (step === 7) return Boolean(selectedCourseId);
    return true;
  })();

  const updateAvatar = (patch: Partial<AvatarConfig>) => {
    triggerTapFeedback(soundEnabled, hapticsEnabled);
    setAvatar((prev) => clampAvatarConfig({ ...prev, ...patch }));
  };

  const goToStep = (next: OnboardingStep) => {
    triggerTourStepFeedback(soundEnabled, hapticsEnabled);
    setStep(next);
    setWiggleTick((n) => n + 1);
  };

  const handleBack = () => {
    if (step > 1) {
      goToStep((step - 1) as OnboardingStep);
    }
  };

  const handleContinue = () => {
    if (!canProceed) return;
    if (step < TOTAL_STEPS) {
      goToStep((step + 1) as OnboardingStep);
      return;
    }
    triggerCompleteFeedback(soundEnabled, hapticsEnabled);
    onComplete({
      displayName: trimmedName,
      avatar: clampAvatarConfig(avatar),
      bittyPersonality,
      goal: goal ?? 'projects',
      skillLevel: skillLevel ?? 'beginner',
      dailyGoalMinutes,
      courseId: selectedCourseId,
    });
  };

  const progressPercent = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div
      data-testid="onboarding-screen"
      className="relative flex min-h-screen w-full flex-col overflow-x-clip"
      style={{ backgroundColor: 'var(--app-bg)', color: 'var(--app-text)' }}
    >
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-75">
        <CrosshairGridBackdrop showRadialTint />
      </div>

      {/* Top Linear Progress Bar + Back Arrow + Voice Toggle (strictly vertically centered row) */}
      <header className="pt-safe relative z-20 mx-auto flex w-full max-w-xl flex-col px-4 sm:px-6 sm:pt-7">
        <div className="flex w-full items-center gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              aria-label={strings.back}
              data-testid="onboarding-back-btn"
              className="interactive-card flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-text)',
              }}
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : (
            <div className="h-11 w-11 shrink-0" aria-hidden="true" />
          )}

          <div
            data-testid="onboarding-progress-track"
            className="h-3 min-w-0 flex-1 overflow-hidden rounded-full border"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
            }}
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={strings.onboardingStepLabel(step, TOTAL_STEPS)}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: 'var(--app-accent)',
              }}
            />
          </div>

          {voiceSupported ? (
            <button
              type="button"
              onClick={() => {
                triggerTapFeedback(soundEnabled, hapticsEnabled);
                if (bittyVoiceEnabled) {
                  stopBittyVoice();
                }
                onToggleBittyVoice();
              }}
              data-testid="onboarding-voice-toggle"
              aria-pressed={bittyVoiceEnabled}
              aria-label={bittyVoiceEnabled ? strings.bittyVoiceOnLabel : strings.bittyVoiceOffLabel}
              title={bittyVoiceEnabled ? strings.bittyVoiceOnLabel : strings.bittyVoiceOffLabel}
              className="interactive-card flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border"
              style={{
                backgroundColor: bittyVoiceEnabled ? 'var(--app-surface)' : 'var(--app-surface-elevated)',
                borderColor: bittyVoiceEnabled ? 'var(--app-border)' : 'var(--app-accent)',
                color: bittyVoiceEnabled ? 'var(--app-accent)' : 'var(--app-text-muted)',
              }}
            >
              {bittyVoiceEnabled ? (
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          ) : (
            <span className="h-11 w-11 shrink-0" aria-hidden="true" />
          )}
        </div>

        <p
          data-testid="onboarding-step-counter"
          className="mt-1.5 text-center text-[11px] font-bold tabular-nums"
          style={{ color: 'var(--app-text-muted)' }}
        >
          {strings.onboardingStepLabel(step, TOTAL_STEPS)}
        </p>
      </header>

      {/* Main Content Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-xl flex-1 flex-col justify-between px-4 pb-8 pt-4 sm:justify-center sm:px-6 sm:pb-12">
        <div className="space-y-5">
          {/* Bitty Mascot & Crisp Speech Bubble */}
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:gap-4">
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[22px] border"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: step === 7 || step === 3 ? 'var(--app-accent)' : 'var(--app-border)',
              }}
            >
              <BittyCompanion
                mood={bittyMood}
                personality={activePersonality}
                size={64}
                wiggleTrigger={wiggleTick}
                label={step === 7 ? strings.bittyHappyLabel : strings.bittyTapAria}
              />
            </div>

            <div
              key={`bubble-${step}-${bittyPersonality}`}
              data-testid="onboarding-bitty-bubble"
              className="animate-modal-pop relative w-full min-w-0 flex-1 rounded-[20px] border px-4 py-3.5 text-center sm:w-auto sm:text-left"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: step === 7 || step === 3 ? 'var(--app-accent)' : 'var(--app-border)',
              }}
            >
              <p
                className="break-words text-sm font-semibold leading-relaxed sm:text-[15px]"
                style={{ color: 'var(--app-text)' }}
              >
                {bittySpeech}
              </p>
            </div>
          </div>

          {/* Step-Specific Controls */}
          <div key={`step-panel-${step}`} className="animate-question-in">
            {/* STEP 1: Name */}
            {step === 1 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (canProceed) handleContinue();
                }}
                className="space-y-3"
              >
                <label
                  htmlFor="onboarding-name-input"
                  className="block text-xs font-bold tracking-wider uppercase"
                  style={{ color: 'var(--app-text-muted)' }}
                >
                  {strings.onboardingNameLabel}
                </label>
                <input
                  id="onboarding-name-input"
                  data-testid="onboarding-name-input"
                  type="text"
                  autoFocus
                  maxLength={32}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder={strings.onboardingNamePlaceholder}
                  className="min-h-[54px] w-full rounded-[16px] border px-4 text-base font-semibold outline-none transition-colors"
                  style={{
                    backgroundColor: 'var(--app-surface)',
                    borderColor: trimmedName ? 'var(--app-accent)' : 'var(--app-border)',
                    color: 'var(--app-text)',
                  }}
                />
              </form>
            )}

            {/* STEP 2: Gender & 2-Type SVG Avatar Studio */}
            {step === 2 && (
              <div
                className="space-y-4 rounded-[20px] border p-4 sm:p-5"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: 'var(--app-border)',
                }}
              >
                {/* Live Avatar Preview + Gender Switch */}
                <div className="flex flex-col items-center gap-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex w-full min-w-0 items-center gap-3.5 sm:w-auto sm:flex-1">
                    <UserAvatar config={avatar} size={76} label={displayPreviewName} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-base font-extrabold">{displayPreviewName}</p>
                      <p className="truncate text-xs font-medium" style={{ color: 'var(--app-text-muted)' }}>
                        {avatar.gender === 'female' ? strings.genderFemale : strings.genderMale}
                      </p>
                    </div>
                  </div>

                  {/* Gender 2-Way Segmented Picker + Randomize */}
                  <div className="flex w-full min-w-0 items-center gap-2 sm:w-auto">
                    <div
                      className="grid min-w-0 flex-1 grid-cols-2 gap-1.5 rounded-[14px] border p-1 sm:w-auto sm:flex-none"
                      style={{
                        backgroundColor: 'var(--app-bg)',
                        borderColor: 'var(--app-border)',
                      }}
                    >
                      {(['male', 'female'] as AvatarGender[]).map((g) => {
                        const active = avatar.gender === g;
                        return (
                          <button
                            key={g}
                            type="button"
                            data-testid={`onboarding-gender-${g}`}
                            aria-pressed={active}
                            onClick={() => updateAvatar({ gender: g })}
                            className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-[10px] px-3.5 text-xs font-extrabold transition-colors"
                            style={{
                              backgroundColor: active ? 'var(--app-accent)' : 'transparent',
                              color: active ? 'var(--app-on-accent)' : 'var(--app-text)',
                            }}
                          >
                            {g === 'male' ? strings.genderMale : strings.genderFemale}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      type="button"
                      aria-label={strings.profileRandomizeBtn}
                      title={strings.profileRandomizeBtn}
                      onClick={() => {
                        triggerTapFeedback(soundEnabled, hapticsEnabled);
                        setAvatar((prev) => randomizeAvatarConfig(prev.gender));
                      }}
                      className="interactive-card flex h-[48px] w-[48px] shrink-0 cursor-pointer items-center justify-center rounded-[14px] border"
                      style={{
                        backgroundColor: 'var(--app-bg)',
                        borderColor: 'var(--app-border)',
                        color: 'var(--app-accent)',
                      }}
                    >
                      <Shuffle className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Hair / Headwear Row */}
                <div>
                  <p className="mb-1.5 text-xs font-bold" style={{ color: 'var(--app-text-muted)' }}>
                    {strings.profileHairLabel}
                  </p>
                  <div className="horizontal-tab-strip flex items-center gap-2 pb-0.5">
                    {hairLabels.map((label, idx) => {
                      const selected = avatar.hairStyle === idx;
                      return (
                        <button
                          key={label}
                          type="button"
                          data-testid={`onboarding-avatar-hair-${idx}`}
                          aria-pressed={selected}
                          onClick={() => updateAvatar({ hairStyle: idx })}
                          className="min-h-[44px] shrink-0 cursor-pointer rounded-[10px] border px-3 text-xs font-bold whitespace-nowrap"
                          style={{
                            backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-bg)',
                            borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                            color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                          }}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Accessory Row */}
                <div>
                  <p className="mb-1.5 text-xs font-bold" style={{ color: 'var(--app-text-muted)' }}>
                    {strings.profileAccessoryLabel}
                  </p>
                  <div className="horizontal-tab-strip flex items-center gap-2 pb-0.5">
                    {accessoryLabels.map((label, idx) => {
                      const selected = avatar.accessory === idx;
                      return (
                        <button
                          key={label}
                          type="button"
                          data-testid={`onboarding-avatar-acc-${idx}`}
                          aria-pressed={selected}
                          onClick={() => updateAvatar({ accessory: idx })}
                          className="min-h-[44px] shrink-0 cursor-pointer rounded-[10px] border px-3 text-xs font-bold whitespace-nowrap"
                          style={{
                            backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-bg)',
                            borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                            color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                          }}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Compact Swatch Row: Skin, Backdrop, Shirt */}
                <div className="grid grid-cols-1 gap-3 border-t pt-3 sm:grid-cols-3" style={{ borderColor: 'var(--app-border)' }}>
                  <div>
                    <p className="mb-1 text-[11px] font-bold" style={{ color: 'var(--app-text-muted)' }}>
                      {strings.profileBaseToneLabel}
                    </p>
                    <div className="flex flex-wrap gap-0.5">
                      {AVATAR_SKIN_PALETTE.map((tone, idx) => {
                        const selected = avatar.skinIndex === idx;
                        return (
                          <button
                            key={tone}
                            type="button"
                            aria-label={`${strings.profileBaseToneLabel} ${idx + 1}`}
                            aria-pressed={selected}
                            onClick={() => updateAvatar({ skinIndex: idx })}
                            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
                          >
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-full border-2"
                              style={{
                                backgroundColor: tone,
                                borderColor: selected ? 'var(--app-accent)' : 'var(--app-border)',
                              }}
                            >
                              {selected && (
                                <Check
                                  className={`h-3.5 w-3.5 ${idx >= 4 ? 'text-white' : 'text-[#1C171A]'}`}
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-1 text-[11px] font-bold" style={{ color: 'var(--app-text-muted)' }}>
                      {strings.profileBgLabel}
                    </p>
                    <div className="flex flex-wrap gap-0.5">
                      {AVATAR_BG_PALETTE.map((swatch, idx) => {
                        const selected = avatar.bgIndex === idx;
                        return (
                          <button
                            key={swatch.id}
                            type="button"
                            aria-label={`${strings.profileBgLabel} ${idx + 1}`}
                            aria-pressed={selected}
                            onClick={() => updateAvatar({ bgIndex: idx })}
                            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
                          >
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-full border-2"
                              style={{
                                backgroundColor: swatch.fill,
                                borderColor: selected ? 'var(--app-accent)' : swatch.ring,
                              }}
                            >
                              {selected && <Check className="h-3.5 w-3.5 text-white" aria-hidden="true" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-1 text-[11px] font-bold" style={{ color: 'var(--app-text-muted)' }}>
                      {strings.profileShirtLabel}
                    </p>
                    <div className="flex flex-wrap gap-0.5">
                      {shirtPalette.map((color, idx) => {
                        const selected = avatar.shirtIndex === idx;
                        return (
                          <button
                            key={color}
                            type="button"
                            aria-label={`${strings.profileShirtLabel} ${idx + 1}`}
                            aria-pressed={selected}
                            onClick={() => updateAvatar({ shirtIndex: idx })}
                            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full"
                          >
                            <span
                              className="flex h-8 w-8 items-center justify-center rounded-full border-2"
                              style={{
                                backgroundColor: color,
                                borderColor: selected ? 'var(--app-text)' : 'var(--app-border)',
                              }}
                            >
                              {selected && <Check className="h-3.5 w-3.5 text-[#1C171A]" aria-hidden="true" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Bitty Personality Mode */}
            {step === 3 && (
              <div className="space-y-2.5">
                {personalityOptions.map((mode) => {
                  const selected = bittyPersonality === mode;
                  const previewMood =
                    mode === 'sinis' ? 'diagnose' : mode === 'menggoda' ? 'happy' : 'welcome';
                  return (
                    <button
                      key={mode}
                      type="button"
                      data-testid={`onboarding-personality-${mode}`}
                      aria-pressed={selected}
                      onClick={() => {
                        triggerBittyPokeFeedback(soundEnabled, hapticsEnabled);
                        setBittyPersonality(mode);
                        setWiggleTick((n) => n + 1);
                      }}
                      className="interactive-card flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-3.5 rounded-[18px] border p-3.5 text-left"
                      style={{
                        backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-surface)',
                        borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                        color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span
                          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border"
                          style={{
                            backgroundColor: selected
                              ? 'var(--app-accent-badge-bg)'
                              : 'var(--app-bg)',
                            borderColor: selected
                              ? 'var(--app-accent-badge-bg)'
                              : 'var(--app-border)',
                          }}
                        >
                          <BittyCompanion
                            mood={previewMood}
                            personality={mode}
                            size={40}
                            label={strings.bittyPersonalityNames[mode]}
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-extrabold leading-tight">
                            {strings.bittyPersonalityNames[mode]}
                          </div>
                          <div
                            className="mt-0.5 text-xs leading-snug"
                            style={{
                              color: selected ? 'var(--app-on-accent)' : 'var(--app-text-muted)',
                              opacity: selected ? 0.9 : 1,
                            }}
                          >
                            {strings.bittyPersonalityDescs[mode]}
                          </div>
                        </div>
                      </div>
                      {selected && <Check className="h-5 w-5 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 4: Learning Goal */}
            {step === 4 && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {goalOptions.map((item) => {
                  const selected = goal === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`onboarding-goal-${item.id}`}
                      aria-pressed={selected}
                      onClick={() => {
                        triggerTapFeedback(soundEnabled, hapticsEnabled);
                        setGoal(item.id);
                      }}
                      className="interactive-card flex min-h-[68px] cursor-pointer items-center gap-3.5 rounded-[16px] border p-4 text-left"
                      style={{
                        backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-surface)',
                        borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                        color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                      }}
                    >
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]"
                        style={{
                          backgroundColor: selected
                            ? 'var(--app-accent-badge-bg)'
                            : 'var(--app-accent-soft)',
                          color: selected ? 'var(--app-on-accent)' : 'var(--app-accent)',
                        }}
                      >
                        {item.icon}
                      </span>
                      <span className="text-sm font-bold leading-snug">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 5: Skill Level */}
            {step === 5 && (
              <div className="space-y-3">
                {skillOptions.map((item) => {
                  const selected = skillLevel === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`onboarding-skill-${item.id}`}
                      aria-pressed={selected}
                      onClick={() => {
                        triggerTapFeedback(soundEnabled, hapticsEnabled);
                        setSkillLevel(item.id);
                      }}
                      className="interactive-card flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-3.5 rounded-[16px] border p-4 text-left"
                      style={{
                        backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-surface)',
                        borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                        color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]"
                          style={{
                            backgroundColor: selected
                              ? 'var(--app-accent-badge-bg)'
                              : 'var(--app-bg)',
                          }}
                        >
                          <SkillLevelBars bars={item.bars} selected={selected} />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold leading-tight">{item.title}</div>
                          <div
                            className="mt-0.5 text-xs leading-snug"
                            style={{
                              color: selected ? 'var(--app-on-accent)' : 'var(--app-text-muted)',
                              opacity: selected ? 0.88 : 1,
                            }}
                          >
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      {selected && <Check className="h-5 w-5 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 6: Daily Goal (Target Harian) */}
            {step === 6 && (
              <div className="space-y-3" data-testid="onboarding-daily-goal-step">
                {dailyGoalOptions.map((item) => {
                  const selected = dailyGoalMinutes === item.minutes;
                  return (
                    <button
                      key={item.minutes}
                      type="button"
                      data-testid={`onboarding-daily-goal-${item.minutes}`}
                      aria-pressed={selected}
                      onClick={() => {
                        triggerTapFeedback(soundEnabled, hapticsEnabled);
                        setDailyGoalMinutes(item.minutes);
                      }}
                      className="interactive-card flex min-h-[68px] w-full cursor-pointer items-center justify-between gap-3.5 rounded-[16px] border p-4 text-left"
                      style={{
                        backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-surface)',
                        borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                        color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px]"
                          style={{
                            backgroundColor: selected
                              ? 'var(--app-accent-badge-bg)'
                              : 'var(--app-accent-soft)',
                            color: selected ? 'var(--app-on-accent)' : 'var(--app-accent)',
                          }}
                        >
                          <Clock className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-extrabold leading-tight">
                              {item.minutes} {strings.minutesShort}
                            </span>
                            <span
                              className="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
                              style={{
                                backgroundColor: selected
                                  ? 'var(--app-accent-badge-bg)'
                                  : 'var(--app-bg)',
                                color: selected ? 'var(--app-on-accent)' : 'var(--app-accent)',
                              }}
                            >
                              {item.title}
                            </span>
                          </div>
                          <div
                            className="mt-1 text-xs leading-snug"
                            style={{
                              color: selected ? 'var(--app-on-accent)' : 'var(--app-text-muted)',
                              opacity: selected ? 0.9 : 1,
                            }}
                          >
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      {selected && <Check className="h-5 w-5 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 7: Focus Language */}
            {step === 7 && (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {catalog.map((course) => {
                  const selected = selectedCourseId === course.id;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      data-testid={`onboarding-course-${course.id}`}
                      aria-pressed={selected}
                      onClick={() => {
                        triggerTapFeedback(soundEnabled, hapticsEnabled);
                        setSelectedCourseId(course.id);
                      }}
                      className="interactive-card flex min-h-[64px] cursor-pointer items-center justify-between gap-3 rounded-[16px] border px-4 py-3 text-left"
                      style={{
                        backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-surface)',
                        borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                        color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px]"
                          style={{
                            backgroundColor: selected
                              ? 'var(--app-accent-badge-bg)'
                              : 'var(--app-accent-soft)',
                            color: selected ? 'var(--app-on-accent)' : 'var(--app-accent)',
                          }}
                        >
                          <LanguageIcon languageKey={course.languageKey} size={20} />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold leading-tight">
                            {pickText(course.title, locale)}
                          </div>
                          <div
                            className="mt-0.5 truncate text-[11px]"
                            style={{
                              color: selected ? 'var(--app-on-accent)' : 'var(--app-text-muted)',
                              opacity: selected ? 0.85 : 1,
                            }}
                          >
                            {course.unitCount} {locale === 'id' ? 'unit' : 'units'}
                          </div>
                        </div>
                      </div>
                      {selected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}

            {/* STEP 8: Celebration Summary */}
            {step === 8 && selectedCourse && (
              <div
                className="rounded-[20px] border p-5"
                style={{
                  backgroundColor: 'var(--app-surface)',
                  borderColor: 'var(--app-border)',
                }}
              >
                <div className="flex items-center gap-3.5">
                  <UserAvatar config={avatar} size={56} label={displayPreviewName} />
                  <div className="min-w-0 flex-1">
                    <p
                      className="text-xs font-bold tracking-wide uppercase"
                      style={{ color: 'var(--app-accent)' }}
                    >
                      {strings.activeCourseLabel}
                    </p>
                    <h2 className="mt-0.5 truncate text-lg font-extrabold">
                      {selectedCourseName}
                    </h2>
                    <p
                      className="mt-0.5 text-xs"
                      style={{ color: 'var(--app-text-muted)' }}
                    >
                      {strings.onboardingSummaryReady} ({strings.bittyPersonalityNames[bittyPersonality]} · {dailyGoalMinutes} {strings.minutesShort})
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky-feeling Primary Action Footer */}
        <div className="pb-safe mt-8 pt-4">
          <button
            type="button"
            disabled={!canProceed}
            onClick={handleContinue}
            data-testid={step === 8 ? 'onboarding-start-btn' : 'onboarding-next-btn'}
            className="tactile-btn flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-[16px] border px-5 text-sm font-extrabold disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              backgroundColor: 'var(--app-accent)',
              borderColor: 'var(--app-accent-depth)',
              color: 'var(--app-on-accent)',
            }}
          >
            <span>{step === 8 ? strings.onboardingStartNow : strings.onboardingContinue}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </main>
    </div>
  );
};
