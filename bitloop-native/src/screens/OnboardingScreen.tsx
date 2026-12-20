import React, { useEffect, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  LayoutChangeEvent,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  Easing,
  FadeInRight,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Rect } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { getStrings } from '../l10n/strings';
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
import {
  getOnboardingLanguageClipId,
  isBittyVoiceSupportedForLocale,
  playBittyVoice,
  stopBittyVoice,
  triggerNativeHaptic,
} from '../services/audioService';
import { resolveTextFontStyle } from '../theme/typography';
import { getBittyLine } from '../utils/bittyDialogue';
import {
  clampAvatarConfig,
  DEFAULT_AVATAR_CONFIG,
  randomizeAvatarConfig,
} from '../utils/leagueEngine';
import { AppText } from '../components/AppText';
import { BittyMascot } from '../components/BittyMascot';
import { TactilePressable } from '../components/TactileButton';
import {
  AVATAR_BG_PALETTE,
  AVATAR_FEMALE_SHIRT_PALETTE,
  AVATAR_SHIRT_PALETTE,
  AVATAR_SKIN_PALETTE,
  UserAvatar,
} from '../components/UserAvatar';
import {
  CheckIcon,
  ChevronIcon,
  ClockIcon,
  LanguageIcon,
  ShuffleIcon,
  VolumeIcon,
} from '../components/Icons';

export interface NativeOnboardingResult {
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
  bittyVoiceEnabled: boolean;
  sfxVolume: number;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  onToggleBittyVoice: () => void;
  onComplete: (result: NativeOnboardingResult) => void;
}

const TOTAL_STEPS = 8;

const SkillLevelBars: React.FC<{
  bars: 1 | 2 | 3 | 4;
  selected: boolean;
  accent: string;
  onAccent: string;
  border: string;
}> = ({ bars, selected, accent, onAccent, border }) => (
  <Svg width={28} height={24} viewBox="0 0 28 24" fill="none">
    {[1, 2, 3, 4].map((level) => {
      const active = level <= bars;
      const height = 5 + level * 4;
      const x = 2 + (level - 1) * 6.5;
      const y = 22 - height;
      return (
        <Rect
          key={level}
          x={x}
          y={y}
          width={4.5}
          height={height}
          rx={1.8}
          fill={active ? (selected ? onAccent : accent) : selected ? onAccent : border}
          fillOpacity={active ? 1 : selected ? 0.28 : 0.7}
        />
      );
    })}
  </Svg>
);

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  catalog,
  locale,
  bittyVoiceEnabled,
  sfxVolume,
  hapticsEnabled,
  animationsEnabled,
  onToggleBittyVoice,
  onComplete,
}) => {
  const { theme, fonts } = useTheme();
  const strings = useMemo(() => getStrings(locale), [locale]);
  const voiceSupported = isBittyVoiceSupportedForLocale(locale);

  const [step, setStep] = useState(1);
  const [nameInput, setNameInput] = useState('');
  const [avatar, setAvatar] = useState<AvatarConfig>(() => ({ ...DEFAULT_AVATAR_CONFIG }));
  const [personality, setPersonality] = useState<BittyPersonality>('normal');
  const [goal, setGoal] = useState<OnboardingGoal | null>(null);
  const [skillLevel, setSkillLevel] = useState<SkillLevel | null>(null);
  const [dailyGoalMinutes, setDailyGoalMinutes] = useState<DailyGoalMinutes>(10);
  const [selectedCourseId, setSelectedCourseId] = useState(
    catalog[0]?.id ?? 'python_basics'
  );
  const [bounceTick, setBounceTick] = useState(1);
  const [trackWidth, setTrackWidth] = useState(0);

  const selectedCourse = useMemo(
    () => catalog.find((c) => c.id === selectedCourseId) ?? catalog[0],
    [catalog, selectedCourseId]
  );

  const activePersonality: BittyPersonality = step >= 3 ? personality : 'normal';
  const trimmedName = nameInput.trim();
  const displayPreviewName = trimmedName || (locale === 'id' ? 'Teman' : 'Coder');

  const progressFillW = useSharedValue(0);

  useEffect(() => {
    if (trackWidth <= 0) return;
    const target = (step / TOTAL_STEPS) * trackWidth;
    if (animationsEnabled) {
      progressFillW.value = withTiming(target, {
        duration: 280,
        easing: Easing.out(Easing.cubic),
      });
    } else {
      progressFillW.value = target;
    }
  }, [step, trackWidth, animationsEnabled, progressFillW]);

  const progressBarStyle = useAnimatedStyle(() => ({
    width: progressFillW.value,
  }));

  const handleTrackLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    setTrackWidth(w);
    progressFillW.value = (step / TOTAL_STEPS) * w;
  };

  useEffect(() => {
    if (!bittyVoiceEnabled || !voiceSupported) {
      stopBittyVoice();
      return;
    }
    const opts = {
      locale,
      personality: activePersonality,
      enabled: true,
      volumePercent: sfxVolume,
    };
    switch (step) {
      case 1:
        void playBittyVoice('onboarding_01_intro', opts);
        break;
      case 2:
        void playBittyVoice('onboarding_02_avatar', opts);
        break;
      case 3:
        void playBittyVoice('onboarding_03_preview', opts);
        break;
      case 4:
        void playBittyVoice('onboarding_04_goal', opts);
        break;
      case 5:
        void playBittyVoice('onboarding_05_level', opts);
        break;
      case 6:
        void playBittyVoice('onboarding_06_daily_goal', opts);
        break;
      case 7:
        void playBittyVoice(
          getOnboardingLanguageClipId(selectedCourse?.languageKey ?? 'python'),
          opts
        );
        break;
      case 8:
        void playBittyVoice('onboarding_08_ready', opts);
        break;
    }
  }, [
    step,
    bittyVoiceEnabled,
    voiceSupported,
    locale,
    activePersonality,
    sfxVolume,
    selectedCourse?.languageKey,
  ]);

  useEffect(() => {
    return () => {
      stopBittyVoice();
    };
  }, []);

  const bittyMood =
    step === 8
      ? 'happy'
      : step === 3 && personality === 'sinis'
      ? 'diagnose'
      : step === 3 && personality === 'menggoda'
      ? 'happy'
      : 'welcome';

  const bittySpeech = (() => {
    switch (step) {
      case 1:
        return strings.onboardingStep1Bubble;
      case 2:
        return strings.onboardingGenderBubble(displayPreviewName);
      case 3:
        return getBittyLine(personality, 'preview', locale, displayPreviewName);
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
      default:
        return strings.onboardingStep5Bubble(
          displayPreviewName,
          selectedCourse ? selectedCourse.title[locale] : 'Python'
        );
    }
  })();

  const canProceed =
    step === 1
      ? trimmedName.length >= 1
      : step === 4
      ? goal !== null
      : step === 5
      ? skillLevel !== null
      : step === 7
      ? Boolean(selectedCourseId)
      : true;

  const updateAvatar = (patch: Partial<AvatarConfig>) => {
    void triggerNativeHaptic('selection', hapticsEnabled);
    setAvatar((prev) => clampAvatarConfig({ ...prev, ...patch }));
  };

  const handleBack = () => {
    if (step > 1) {
      void triggerNativeHaptic('selection', hapticsEnabled);
      setStep((s) => s - 1);
      setBounceTick((n) => n + 1);
    }
  };

  const handleNext = () => {
    if (!canProceed) return;
    if (step < TOTAL_STEPS) {
      void triggerNativeHaptic('tap', hapticsEnabled);
      setStep((s) => s + 1);
      setBounceTick((n) => n + 1);
      return;
    }
    void triggerNativeHaptic('levelUp', hapticsEnabled);
    stopBittyVoice();
    onComplete({
      displayName: trimmedName,
      avatar: clampAvatarConfig(avatar),
      bittyPersonality: personality,
      goal: goal ?? 'projects',
      skillLevel: skillLevel ?? 'beginner',
      dailyGoalMinutes,
      courseId: selectedCourseId,
    });
  };

  const hairLabels =
    avatar.gender === 'female' ? strings.avatarFemaleHairLabels : strings.avatarMaleHairLabels;
  const accessoryLabels =
    avatar.gender === 'female'
      ? strings.avatarFemaleAccessoryLabels
      : strings.avatarMaleAccessoryLabels;
  const shirtPalette =
    avatar.gender === 'female' ? AVATAR_FEMALE_SHIRT_PALETTE : AVATAR_SHIRT_PALETTE;

  const goalOptions: { id: OnboardingGoal; label: string }[] = [
    { id: 'school', label: strings.onboardingGoalSchool },
    { id: 'career', label: strings.onboardingGoalCareer },
    { id: 'projects', label: strings.onboardingGoalProjects },
    { id: 'hobby', label: strings.onboardingGoalHobby },
  ];

  const skillOptions: { id: SkillLevel; title: string; desc: string; bars: 1 | 2 | 3 | 4 }[] = [
    { id: 'beginner', title: strings.onboardingSkillBeginnerTitle, desc: strings.onboardingSkillBeginnerDesc, bars: 1 },
    { id: 'basic', title: strings.onboardingSkillBasicTitle, desc: strings.onboardingSkillBasicDesc, bars: 2 },
    { id: 'intermediate', title: strings.onboardingSkillIntermediateTitle, desc: strings.onboardingSkillIntermediateDesc, bars: 3 },
    { id: 'advanced', title: strings.onboardingSkillAdvancedTitle, desc: strings.onboardingSkillAdvancedDesc, bars: 4 },
  ];

  const dailyGoalOptions: { minutes: DailyGoalMinutes; title: string; desc: string }[] =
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

  const inputFontStyle = resolveTextFontStyle(fonts, 'semiBold', false);

  return (
    <SafeAreaView style={styles.safeRoot}>
      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Strictly vertically centered top bar */}
        <View style={styles.headerWrap}>
          <View style={styles.headerRow}>
            {step > 1 ? (
              <TactilePressable
                onPress={handleBack}
                accessibilityLabel={strings.back}
                style={[styles.iconBtn, { backgroundColor: theme.surface, borderColor: theme.border }]}
              >
                <ChevronIcon direction="left" size={20} color={theme.text} />
              </TactilePressable>
            ) : (
              <View style={styles.iconSpacer} />
            )}

            <View
              onLayout={handleTrackLayout}
              style={[
                styles.progressTrack,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <Animated.View
                style={[
                  styles.progressFill,
                  progressBarStyle,
                  { backgroundColor: theme.accent },
                ]}
              />
            </View>

            {voiceSupported ? (
              <TactilePressable
                onPress={() => {
                  void triggerNativeHaptic('selection', hapticsEnabled);
                  if (bittyVoiceEnabled) stopBittyVoice();
                  onToggleBittyVoice();
                }}
                accessibilityLabel={
                  bittyVoiceEnabled ? strings.bittyVoiceOnLabel : strings.bittyVoiceOffLabel
                }
                style={[
                  styles.iconBtn,
                  {
                    backgroundColor: bittyVoiceEnabled ? theme.surface : theme.surfaceElevated,
                    borderColor: bittyVoiceEnabled ? theme.border : theme.accent,
                  },
                ]}
              >
                <VolumeIcon
                  size={20}
                  color={bittyVoiceEnabled ? theme.accent : theme.textMuted}
                  muted={!bittyVoiceEnabled}
                />
              </TactilePressable>
            ) : (
              <View style={styles.iconSpacer} />
            )}
          </View>

          <AppText weight="bold" tabular style={[styles.stepCounter, { color: theme.textMuted }]}>
            {strings.onboardingStepLabel(step, TOTAL_STEPS)}
          </AppText>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Bitty Mascot + Speech Bubble */}
          <View style={styles.bittyRow}>
            <View
              style={[
                styles.bittyFrame,
                {
                  backgroundColor: theme.surface,
                  borderColor: step === 3 || step === 8 ? theme.accent : theme.border,
                },
              ]}
            >
              <BittyMascot
                mood={bittyMood}
                personality={activePersonality}
                size={60}
                animationsEnabled={animationsEnabled}
                bounceTrigger={bounceTick}
              />
            </View>

            <Animated.View
              key={`bubble-${step}-${personality}`}
              entering={animationsEnabled ? ZoomIn.duration(200) : undefined}
              style={[
                styles.speechBubble,
                {
                  backgroundColor: theme.surface,
                  borderColor: step === 3 || step === 8 ? theme.accent : theme.border,
                },
              ]}
            >
              <AppText weight="semiBold" style={[styles.speechText, { color: theme.text }]}>
                {bittySpeech}
              </AppText>
            </Animated.View>
          </View>

          {/* Animated Step Stage */}
          <Animated.View
            key={`step-${step}`}
            entering={animationsEnabled ? FadeInRight.duration(220) : undefined}
            style={styles.stageWrap}
          >
            {/* STEP 1: Name */}
            {step === 1 && (
              <View style={styles.cardStack}>
                <AppText weight="bold" style={[styles.inputLabel, { color: theme.textMuted }]}>
                  {strings.onboardingNameLabel.toUpperCase()}
                </AppText>
                <TextInput
                  value={nameInput}
                  onChangeText={setNameInput}
                  maxLength={32}
                  placeholder={strings.onboardingNamePlaceholder}
                  placeholderTextColor={theme.textMuted}
                  returnKeyType="done"
                  onSubmitEditing={handleNext}
                  style={[
                    styles.textInput,
                    inputFontStyle,
                    {
                      backgroundColor: theme.surface,
                      borderColor: trimmedName ? theme.accent : theme.border,
                      color: theme.text,
                    },
                  ]}
                />
              </View>
            )}

            {/* STEP 2: Full 2-Gender SVG Avatar Studio */}
            {step === 2 && (
              <View style={[styles.avatarCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <View style={styles.avatarPreviewRow}>
                  <UserAvatar config={avatar} size={74} />
                  <View style={styles.flexOne}>
                    <AppText weight="extraBold" style={[styles.avatarName, { color: theme.text }]} numberOfLines={1}>
                      {displayPreviewName}
                    </AppText>
                    <AppText weight="medium" style={[styles.avatarGenderSub, { color: theme.textMuted }]}>
                      {avatar.gender === 'female' ? strings.genderFemale : strings.genderMale}
                    </AppText>
                  </View>
                  <TactilePressable
                    onPress={() => {
                      void triggerNativeHaptic('tap', hapticsEnabled);
                      setAvatar((prev) => randomizeAvatarConfig(prev.gender));
                    }}
                    accessibilityLabel={strings.profileRandomizeBtn}
                    style={[styles.shuffleBtn, { backgroundColor: theme.bg, borderColor: theme.border }]}
                  >
                    <ShuffleIcon size={17} color={theme.accent} />
                  </TactilePressable>
                </View>

                {/* Gender Segmented Picker */}
                <View style={[styles.genderWrap, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                  {(['male', 'female'] as AvatarGender[]).map((g) => {
                    const active = avatar.gender === g;
                    return (
                      <Pressable
                        key={g}
                        onPress={() => updateAvatar({ gender: g })}
                        style={[
                          styles.genderBtn,
                          { backgroundColor: active ? theme.accent : 'transparent' },
                        ]}
                      >
                        <AppText
                          weight="extraBold"
                          style={[styles.genderText, { color: active ? theme.onAccent : theme.text }]}
                        >
                          {g === 'male' ? strings.genderMale : strings.genderFemale}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </View>

                {/* Hair / Headwear */}
                <View style={styles.avatarSection}>
                  <AppText weight="bold" style={[styles.swatchHeading, { color: theme.textMuted }]}>
                    {strings.profileHairLabel}
                  </AppText>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipStrip}>
                    {hairLabels.map((label, idx) => {
                      const selected = avatar.hairStyle === idx;
                      return (
                        <Pressable
                          key={label}
                          onPress={() => updateAvatar({ hairStyle: idx })}
                          style={[
                            styles.miniChip,
                            {
                              backgroundColor: selected ? theme.accent : theme.bg,
                              borderColor: selected ? theme.accentDepth : theme.border,
                            },
                          ]}
                        >
                          <AppText
                            weight="bold"
                            style={[styles.miniChipText, { color: selected ? theme.onAccent : theme.text }]}
                          >
                            {label}
                          </AppText>
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>

                {/* Accessories */}
                <View style={styles.avatarSection}>
                  <AppText weight="bold" style={[styles.swatchHeading, { color: theme.textMuted }]}>
                    {strings.profileAccessoryLabel}
                  </AppText>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipStrip}>
                    {accessoryLabels.map((label, idx) => {
                      const selected = avatar.accessory === idx;
                      return (
                        <Pressable
                          key={label}
                          onPress={() => updateAvatar({ accessory: idx })}
                          style={[
                            styles.miniChip,
                            {
                              backgroundColor: selected ? theme.accent : theme.bg,
                              borderColor: selected ? theme.accentDepth : theme.border,
                            },
                          ]}
                        >
                          <AppText
                            weight="bold"
                            style={[styles.miniChipText, { color: selected ? theme.onAccent : theme.text }]}
                          >
                            {label}
                          </AppText>
                        </Pressable>
                      );
                    })}
                  </ScrollView>
                </View>

                {/* Skin / Bg / Shirt Swatches */}
                <View style={[styles.swatchDivider, { borderTopColor: theme.border }]}>
                  <AppText weight="bold" style={[styles.swatchHeading, { color: theme.textMuted }]}>
                    {strings.profileBaseToneLabel}
                  </AppText>
                  <View style={styles.swatchRow}>
                    {AVATAR_SKIN_PALETTE.map((tone, idx) => {
                      const selected = avatar.skinIndex === idx;
                      return (
                        <Pressable
                          key={tone}
                          onPress={() => updateAvatar({ skinIndex: idx })}
                          style={[
                            styles.swatchCircle,
                            {
                              backgroundColor: tone,
                              borderColor: selected ? theme.accent : theme.border,
                              borderWidth: selected ? 2.5 : 1.5,
                            },
                          ]}
                        >
                          {selected && <CheckIcon size={13} color={idx >= 4 ? '#FFFFFF' : '#1C171A'} />}
                        </Pressable>
                      );
                    })}
                  </View>

                  <AppText weight="bold" style={[styles.swatchHeading, { color: theme.textMuted, marginTop: 8 }]}>
                    {strings.profileBgLabel}
                  </AppText>
                  <View style={styles.swatchRow}>
                    {AVATAR_BG_PALETTE.map((sw, idx) => {
                      const selected = avatar.bgIndex === idx;
                      return (
                        <Pressable
                          key={sw.id}
                          onPress={() => updateAvatar({ bgIndex: idx })}
                          style={[
                            styles.swatchCircle,
                            {
                              backgroundColor: sw.fill,
                              borderColor: selected ? theme.accent : sw.ring,
                              borderWidth: selected ? 2.5 : 1.5,
                            },
                          ]}
                        >
                          {selected && <CheckIcon size={13} color="#FFFFFF" />}
                        </Pressable>
                      );
                    })}
                  </View>

                  <AppText weight="bold" style={[styles.swatchHeading, { color: theme.textMuted, marginTop: 8 }]}>
                    {strings.profileShirtLabel}
                  </AppText>
                  <View style={styles.swatchRow}>
                    {shirtPalette.map((color, idx) => {
                      const selected = avatar.shirtIndex === idx;
                      return (
                        <Pressable
                          key={color}
                          onPress={() => updateAvatar({ shirtIndex: idx })}
                          style={[
                            styles.swatchCircle,
                            {
                              backgroundColor: color,
                              borderColor: selected ? theme.text : theme.border,
                              borderWidth: selected ? 2.5 : 1.5,
                            },
                          ]}
                        >
                          {selected && <CheckIcon size={13} color="#1C171A" />}
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              </View>
            )}

            {/* STEP 3: Bitty Personality */}
            {step === 3 && (
              <View style={styles.cardStack}>
                {(['normal', 'sinis', 'menggoda'] as BittyPersonality[]).map((mode) => {
                  const selected = personality === mode;
                  const previewMood =
                    mode === 'sinis' ? 'diagnose' : mode === 'menggoda' ? 'happy' : 'welcome';
                  return (
                    <TactilePressable
                      key={mode}
                      onPress={() => {
                        void triggerNativeHaptic('selection', hapticsEnabled);
                        setPersonality(mode);
                        setBounceTick((n) => n + 1);
                      }}
                      style={[
                        styles.optionCard,
                        {
                          backgroundColor: selected ? theme.accent : theme.surface,
                          borderColor: selected ? theme.accentDepth : theme.border,
                          borderBottomWidth: selected ? 3.5 : 1,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.optionIconBox,
                          {
                            backgroundColor: selected ? 'rgba(0,0,0,0.14)' : theme.bg,
                            borderColor: selected ? 'transparent' : theme.border,
                          },
                        ]}
                      >
                        <BittyMascot
                          mood={previewMood}
                          personality={mode}
                          size={38}
                          animationsEnabled={false}
                        />
                      </View>
                      <View style={styles.flexOne}>
                        <AppText
                          weight="extraBold"
                          style={[styles.optionTitle, { color: selected ? theme.onAccent : theme.text }]}
                        >
                          {strings.bittyPersonalityNames[mode]}
                        </AppText>
                        <AppText
                          weight="medium"
                          style={[
                            styles.optionDesc,
                            { color: selected ? theme.onAccent : theme.textMuted, opacity: selected ? 0.9 : 1 },
                          ]}
                        >
                          {strings.bittyPersonalityDescs[mode]}
                        </AppText>
                      </View>
                      {selected && <CheckIcon size={18} color={theme.onAccent} />}
                    </TactilePressable>
                  );
                })}
              </View>
            )}

            {/* STEP 4: Goal */}
            {step === 4 && (
              <View style={styles.cardStack}>
                {goalOptions.map((item) => {
                  const selected = goal === item.id;
                  return (
                    <TactilePressable
                      key={item.id}
                      onPress={() => {
                        void triggerNativeHaptic('selection', hapticsEnabled);
                        setGoal(item.id);
                      }}
                      style={[
                        styles.optionCard,
                        {
                          backgroundColor: selected ? theme.accent : theme.surface,
                          borderColor: selected ? theme.accentDepth : theme.border,
                          borderBottomWidth: selected ? 3.5 : 1,
                        },
                      ]}
                    >
                      <AppText
                        weight="bold"
                        style={[styles.optionTitle, styles.flexOne, { color: selected ? theme.onAccent : theme.text }]}
                      >
                        {item.label}
                      </AppText>
                      {selected && <CheckIcon size={18} color={theme.onAccent} />}
                    </TactilePressable>
                  );
                })}
              </View>
            )}

            {/* STEP 5: Skill Level with exact SkillLevelBars */}
            {step === 5 && (
              <View style={styles.cardStack}>
                {skillOptions.map((item) => {
                  const selected = skillLevel === item.id;
                  return (
                    <TactilePressable
                      key={item.id}
                      onPress={() => {
                        void triggerNativeHaptic('selection', hapticsEnabled);
                        setSkillLevel(item.id);
                      }}
                      style={[
                        styles.optionCard,
                        {
                          backgroundColor: selected ? theme.accent : theme.surface,
                          borderColor: selected ? theme.accentDepth : theme.border,
                          borderBottomWidth: selected ? 3.5 : 1,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.optionIconBox,
                          {
                            backgroundColor: selected ? 'rgba(0,0,0,0.14)' : theme.bg,
                            borderColor: 'transparent',
                          },
                        ]}
                      >
                        <SkillLevelBars
                          bars={item.bars}
                          selected={selected}
                          accent={theme.accent}
                          onAccent={theme.onAccent}
                          border={theme.border}
                        />
                      </View>
                      <View style={styles.flexOne}>
                        <AppText
                          weight="bold"
                          style={[styles.optionTitle, { color: selected ? theme.onAccent : theme.text }]}
                        >
                          {item.title}
                        </AppText>
                        <AppText
                          weight="regular"
                          style={[
                            styles.optionDesc,
                            { color: selected ? theme.onAccent : theme.textMuted, opacity: selected ? 0.9 : 1 },
                          ]}
                        >
                          {item.desc}
                        </AppText>
                      </View>
                      {selected && <CheckIcon size={18} color={theme.onAccent} />}
                    </TactilePressable>
                  );
                })}
              </View>
            )}

            {/* STEP 6: Daily Goal */}
            {step === 6 && (
              <View style={styles.cardStack}>
                {dailyGoalOptions.map((item) => {
                  const selected = dailyGoalMinutes === item.minutes;
                  return (
                    <TactilePressable
                      key={item.minutes}
                      onPress={() => {
                        void triggerNativeHaptic('selection', hapticsEnabled);
                        setDailyGoalMinutes(item.minutes);
                      }}
                      style={[
                        styles.optionCard,
                        {
                          backgroundColor: selected ? theme.accent : theme.surface,
                          borderColor: selected ? theme.accentDepth : theme.border,
                          borderBottomWidth: selected ? 3.5 : 1,
                        },
                      ]}
                    >
                      <View
                        style={[
                          styles.optionIconBox,
                          {
                            backgroundColor: selected ? 'rgba(0,0,0,0.14)' : theme.accentSoft,
                            borderColor: 'transparent',
                          },
                        ]}
                      >
                        <ClockIcon size={20} color={selected ? theme.onAccent : theme.accent} />
                      </View>
                      <View style={styles.flexOne}>
                        <View style={styles.goalHeaderRow}>
                          <AppText
                            weight="extraBold"
                            tabular
                            style={[styles.optionTitle, { color: selected ? theme.onAccent : theme.text }]}
                          >
                            {item.minutes} {strings.minutesShort}
                          </AppText>
                          <View
                            style={[
                              styles.goalPill,
                              { backgroundColor: selected ? 'rgba(0,0,0,0.14)' : theme.bg },
                            ]}
                          >
                            <AppText
                              weight="bold"
                              style={[styles.goalPillText, { color: selected ? theme.onAccent : theme.accent }]}
                            >
                              {item.title.toUpperCase()}
                            </AppText>
                          </View>
                        </View>
                        <AppText
                          weight="regular"
                          style={[
                            styles.optionDesc,
                            { color: selected ? theme.onAccent : theme.textMuted, opacity: selected ? 0.9 : 1 },
                          ]}
                        >
                          {item.desc}
                        </AppText>
                      </View>
                      {selected && <CheckIcon size={18} color={theme.onAccent} />}
                    </TactilePressable>
                  );
                })}
              </View>
            )}

            {/* STEP 7: Focus Language (All 8 including Go) */}
            {step === 7 && (
              <View style={styles.langGrid}>
                {catalog.map((course) => {
                  const selected = selectedCourseId === course.id;
                  return (
                    <View key={course.id} style={styles.langCol}>
                      <TactilePressable
                        onPress={() => {
                          void triggerNativeHaptic('selection', hapticsEnabled);
                          setSelectedCourseId(course.id);
                        }}
                        style={[
                          styles.langCard,
                          {
                            backgroundColor: selected ? theme.accent : theme.surface,
                            borderColor: selected ? theme.accentDepth : theme.border,
                            borderBottomWidth: selected ? 3.5 : 1,
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.langIconWrap,
                            { backgroundColor: selected ? 'rgba(0,0,0,0.14)' : theme.accentSoft },
                          ]}
                        >
                          <LanguageIcon
                            languageKey={course.languageKey}
                            size={18}
                            color={selected ? theme.onAccent : theme.accent}
                          />
                        </View>
                        <View style={styles.flexOne}>
                          <AppText
                            weight="bold"
                            style={[styles.langTitle, { color: selected ? theme.onAccent : theme.text }]}
                            numberOfLines={1}
                          >
                            {course.title[locale]}
                          </AppText>
                          <AppText
                            weight="medium"
                            tabular
                            style={[
                              styles.langUnits,
                              { color: selected ? theme.onAccent : theme.textMuted, opacity: selected ? 0.85 : 1 },
                            ]}
                          >
                            {course.unitCount} {locale === 'id' ? 'unit' : 'units'}
                          </AppText>
                        </View>
                      </TactilePressable>
                    </View>
                  );
                })}
              </View>
            )}

            {/* STEP 8: Celebration Summary with UserAvatar */}
            {step === 8 && selectedCourse && (
              <View style={[styles.summaryCard, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                <UserAvatar config={avatar} size={60} />
                <View style={styles.flexOne}>
                  <AppText weight="bold" style={[styles.summaryEyebrow, { color: theme.accent }]}>
                    {strings.activeCourseLabel.toUpperCase()}
                  </AppText>
                  <AppText weight="extraBold" style={[styles.summaryTitle, { color: theme.text }]} numberOfLines={1}>
                    {selectedCourse.title[locale]}
                  </AppText>
                  <AppText weight="regular" style={[styles.summarySub, { color: theme.textMuted }]}>
                    {strings.onboardingSummaryReady} ({strings.bittyPersonalityNames[personality]} ·{' '}
                    {dailyGoalMinutes} {strings.minutesShort})
                  </AppText>
                </View>
              </View>
            )}
          </Animated.View>
        </ScrollView>

        {/* Bottom Primary CTA */}
        <View style={[styles.footer, { borderTopColor: theme.border, backgroundColor: theme.bg }]}>
          <TactilePressable
            onPress={handleNext}
            disabled={!canProceed}
            style={[
              styles.primaryBtn,
              {
                backgroundColor: theme.accent,
                borderColor: theme.accentDepth,
                opacity: canProceed ? 1 : 0.45,
              },
            ]}
          >
            <AppText weight="extraBold" style={[styles.primaryBtnText, { color: theme.onAccent }]}>
              {step === TOTAL_STEPS ? strings.onboardingStartNow : strings.onboardingContinue}
            </AppText>
          </TactilePressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeRoot: { flex: 1 },
  flexOne: { flex: 1 },
  headerWrap: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 6,
    gap: 6,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSpacer: { width: 44, height: 44 },
  progressTrack: {
    flex: 1,
    height: 12,
    borderRadius: 999,
    borderWidth: 1,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
  },
  stepCounter: {
    textAlign: 'center',
    fontSize: 11,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 10,
    paddingBottom: 28,
    gap: 18,
  },
  bittyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bittyFrame: {
    width: 74,
    height: 74,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  speechBubble: {
    flex: 1,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  speechText: { fontSize: 13.5, lineHeight: 20 },
  stageWrap: { gap: 12 },
  cardStack: { gap: 10 },
  inputLabel: { fontSize: 11.5, letterSpacing: 0.7 },
  textInput: {
    minHeight: 54,
    borderRadius: 16,
    borderWidth: 1.5,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  avatarCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 15,
    gap: 12,
  },
  avatarPreviewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarName: { fontSize: 16 },
  avatarGenderSub: { fontSize: 12, marginTop: 2 },
  shuffleBtn: {
    width: 44,
    height: 44,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  genderWrap: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    padding: 4,
    gap: 6,
  },
  genderBtn: {
    flex: 1,
    minHeight: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  genderText: { fontSize: 12.5 },
  avatarSection: { gap: 6 },
  swatchHeading: { fontSize: 11 },
  chipStrip: { gap: 7, paddingRight: 8 },
  miniChip: {
    minHeight: 38,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniChipText: { fontSize: 12 },
  swatchDivider: { borderTopWidth: 1, paddingTop: 10, gap: 6 },
  swatchRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  swatchCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 68,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  optionIconBox: {
    width: 46,
    height: 46,
    borderRadius: 13,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionTitle: { fontSize: 14.5 },
  optionDesc: { fontSize: 12, marginTop: 2, lineHeight: 17 },
  goalHeaderRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  goalPill: { borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  goalPillText: { fontSize: 9.5, letterSpacing: 0.6 },
  langGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -5, rowGap: 10 },
  langCol: { width: '50%', paddingHorizontal: 5 },
  langCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 62,
    borderRadius: 15,
    borderWidth: 1,
    paddingHorizontal: 11,
    paddingVertical: 10,
  },
  langIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  langTitle: { fontSize: 13 },
  langUnits: { fontSize: 11, marginTop: 1 },
  summaryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: 20,
    borderWidth: 1,
    padding: 16,
  },
  summaryEyebrow: { fontSize: 10.5, letterSpacing: 0.7 },
  summaryTitle: { fontSize: 17, marginTop: 2 },
  summarySub: { fontSize: 12, marginTop: 3, lineHeight: 17 },
  footer: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  primaryBtn: {
    minHeight: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderBottomWidth: 3.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { fontSize: 14.5 },
});
