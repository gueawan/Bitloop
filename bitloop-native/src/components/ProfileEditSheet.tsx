import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { AvatarConfig, AvatarGender, UserProfile } from '../models/types';
import { AppStrings } from '../l10n/strings';
import { useTheme } from '../context/ThemeContext';
import { resolveTextFontStyle } from '../theme/typography';
import {
  clampAvatarConfig,
  generateUsernameFromName,
  randomizeAvatarConfig,
  sanitizeUsernameInput,
} from '../utils/leagueEngine';
import { triggerNativeHaptic } from '../services/audioService';
import { AppText } from './AppText';
import { SlideUpSheet } from './SlideUpSheet';
import { TactilePressable } from './TactileButton';
import {
  AVATAR_BG_PALETTE,
  AVATAR_FEMALE_SHIRT_PALETTE,
  AVATAR_HAIR_COLOR_PALETTE,
  AVATAR_SHIRT_PALETTE,
  AVATAR_SKIN_PALETTE,
  UserAvatar,
} from './UserAvatar';
import { CheckIcon, CloseIcon, ShuffleIcon } from './Icons';

interface ProfileEditSheetProps {
  visible: boolean;
  profile: UserProfile;
  strings: AppStrings;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  animationsEnabled: boolean;
  onSaveProfile: (patch: {
    displayName: string;
    username: string;
    avatar: AvatarConfig;
  }) => void;
  onClose: () => void;
}

/**
 * Exact 1:1 native port of `../src/components/ProfileEditSheet.tsx`
 * inside `SlideUpSheet` ("card ke atas") with rounded-square `UserAvatar`.
 */
export const ProfileEditSheet: React.FC<ProfileEditSheetProps> = ({
  visible,
  profile,
  strings,
  hapticsEnabled,
  animationsEnabled,
  onSaveProfile,
  onClose,
}) => {
  const { theme, fonts } = useTheme();
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [username, setUsername] = useState(profile.username);
  const [avatar, setAvatar] = useState<AvatarConfig>(() => clampAvatarConfig(profile.avatar));

  const sansInputFont = resolveTextFontStyle(fonts, 'semiBold', false);

  useEffect(() => {
    if (visible) {
      setDisplayName(profile.displayName);
      setUsername(profile.username);
      setAvatar(clampAvatarConfig(profile.avatar));
    }
  }, [visible, profile]);

  const trimmedName = displayName.trim();
  const canSave = trimmedName.length >= 1;

  const hairLabels =
    avatar.gender === 'female' ? strings.avatarFemaleHairLabels : strings.avatarMaleHairLabels;
  const accessoryLabels =
    avatar.gender === 'female'
      ? strings.avatarFemaleAccessoryLabels
      : strings.avatarMaleAccessoryLabels;
  const shirtPalette =
    avatar.gender === 'female' ? AVATAR_FEMALE_SHIRT_PALETTE : AVATAR_SHIRT_PALETTE;

  const updateAvatar = (patch: Partial<AvatarConfig>) => {
    void triggerNativeHaptic('selection', hapticsEnabled);
    setAvatar((prev) => clampAvatarConfig({ ...prev, ...patch }));
  };

  const handleRandomize = () => {
    void triggerNativeHaptic('tap', hapticsEnabled);
    setAvatar((prev) => randomizeAvatarConfig(prev.gender));
  };

  const handleSave = () => {
    if (!canSave) return;
    void triggerNativeHaptic('correct', hapticsEnabled);
    const cleanUser = sanitizeUsernameInput(username) || generateUsernameFromName(trimmedName);
    onSaveProfile({
      displayName: trimmedName.slice(0, 32),
      username: cleanUser,
      avatar,
    });
    onClose();
  };

  return (
    <SlideUpSheet
      visible={visible}
      onClose={onClose}
      animationsEnabled={animationsEnabled}
      maxHeightRatio={0.9}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flexShrink: 1 }}
      >
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <AppText weight="extraBold" numberOfLines={1} style={{ flex: 1, fontSize: 18, color: theme.text }}>
            {strings.profileEditTitle}
          </AppText>
          <Pressable
            onPress={() => {
              void triggerNativeHaptic('selection', hapticsEnabled);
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
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollBody}
        >
          {/* Live Squircle Avatar Preview + Acak Avatar */}
          <View
            style={[
              styles.previewCard,
              { backgroundColor: theme.bg, borderColor: theme.border },
            ]}
          >
            <UserAvatar config={avatar} size={86} shape="squircle" />
            <AppText
              weight="extraBold"
              numberOfLines={1}
              style={{ fontSize: 16, color: theme.text, marginTop: 10 }}
            >
              {trimmedName || profile.displayName}
            </AppText>
            <AppText
              weight="semiBold"
              numberOfLines={1}
              style={{ fontSize: 12.5, color: theme.textMuted, marginTop: 2 }}
            >
              @{sanitizeUsernameInput(username) || generateUsernameFromName(trimmedName || 'coder')}
            </AppText>

            <Pressable
              onPress={handleRandomize}
              style={[
                styles.randomizeBtn,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <ShuffleIcon size={15} color={theme.accent} />
              <AppText weight="extraBold" style={{ fontSize: 12.5, color: theme.text }}>
                {strings.profileRandomizeBtn}
              </AppText>
            </Pressable>
          </View>

          {/* Nama Tampilan & Username */}
          <View style={styles.inputsWrap}>
            <View>
              <AppText weight="bold" style={[styles.fieldLabel, { color: theme.textMuted }]}>
                {strings.profileDisplayNameLabel}
              </AppText>
              <TextInput
                value={displayName}
                onChangeText={setDisplayName}
                maxLength={32}
                placeholderTextColor={theme.textMuted}
                maxFontSizeMultiplier={1.15}
                style={[
                  styles.textInput,
                  sansInputFont,
                  {
                    backgroundColor: theme.bg,
                    borderColor: theme.border,
                    color: theme.text,
                  },
                ]}
              />
            </View>

            <View>
              <AppText weight="bold" style={[styles.fieldLabel, { color: theme.textMuted }]}>
                {strings.profileUsernameLabel}
              </AppText>
              <View
                style={[
                  styles.usernameWrap,
                  { backgroundColor: theme.bg, borderColor: theme.border },
                ]}
              >
                <AppText weight="bold" style={{ fontSize: 14, color: theme.textMuted }}>
                  @
                </AppText>
                <TextInput
                  value={username}
                  onChangeText={(t) => setUsername(sanitizeUsernameInput(t))}
                  maxLength={20}
                  autoCapitalize="none"
                  autoCorrect={false}
                  placeholderTextColor={theme.textMuted}
                  maxFontSizeMultiplier={1.15}
                  style={[
                    styles.usernameInput,
                    sansInputFont,
                    { color: theme.text },
                  ]}
                />
              </View>
            </View>
          </View>

          {/* Studio Avatar Customizer Box */}
          <View
            style={[
              styles.studioBox,
              { backgroundColor: theme.bg, borderColor: theme.border },
            ]}
          >
            <AppText
              weight="extraBold"
              style={{
                fontSize: 11,
                letterSpacing: 0.9,
                textTransform: 'uppercase',
                color: theme.textMuted,
              }}
            >
              {strings.profileAvatarSection}
            </AppText>

            {/* Gender */}
            <View>
              <AppText weight="bold" style={[styles.sectionLabel, { color: theme.text }]}>
                {strings.genderLabel}
              </AppText>
              <View
                style={[
                  styles.genderToggle,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                {(['male', 'female'] as AvatarGender[]).map((g) => {
                  const selected = avatar.gender === g;
                  return (
                    <Pressable
                      key={g}
                      onPress={() => updateAvatar({ gender: g })}
                      style={[
                        styles.genderBtn,
                        { backgroundColor: selected ? theme.accent : 'transparent' },
                      ]}
                    >
                      <AppText
                        weight="extraBold"
                        style={{
                          fontSize: 12.5,
                          color: selected ? theme.onAccent : theme.text,
                        }}
                      >
                        {g === 'male' ? strings.genderMale : strings.genderFemale}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* 1. Warna Latar */}
            <View>
              <AppText weight="bold" style={[styles.sectionLabel, { color: theme.text }]}>
                {strings.profileBgLabel}
              </AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.swatchRow}
              >
                {AVATAR_BG_PALETTE.map((swatch, idx) => {
                  const selected = avatar.bgIndex === idx;
                  return (
                    <Pressable
                      key={swatch.id}
                      onPress={() => updateAvatar({ bgIndex: idx })}
                      style={[
                        styles.swatchHit,
                        selected && { borderColor: theme.accent, borderWidth: 2 },
                      ]}
                    >
                      <View
                        style={[
                          styles.swatchDot,
                          {
                            backgroundColor: swatch.fill,
                            borderColor: selected ? theme.accent : swatch.ring,
                          },
                        ]}
                      >
                        {selected && <CheckIcon size={14} color="#FFFFFF" />}
                      </View>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* 2. Warna Kulit */}
            <View>
              <AppText weight="bold" style={[styles.sectionLabel, { color: theme.text }]}>
                {strings.profileBaseToneLabel}
              </AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.swatchRow}
              >
                {AVATAR_SKIN_PALETTE.map((tone, idx) => {
                  const selected = avatar.skinIndex === idx;
                  return (
                    <Pressable
                      key={tone}
                      onPress={() => updateAvatar({ skinIndex: idx })}
                      style={[
                        styles.swatchHit,
                        selected && { borderColor: theme.accent, borderWidth: 2 },
                      ]}
                    >
                      <View
                        style={[
                          styles.swatchDot,
                          {
                            backgroundColor: tone,
                            borderColor: selected ? theme.accent : theme.border,
                          },
                        ]}
                      >
                        {selected && (
                          <CheckIcon size={14} color={idx >= 4 ? '#FFFFFF' : '#1C171A'} />
                        )}
                      </View>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* 3. Ekspresi Wajah */}
            <View>
              <AppText weight="bold" style={[styles.sectionLabel, { color: theme.text }]}>
                {strings.profileExpressionLabel}
              </AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pillRow}
              >
                {strings.avatarExpressionLabels.map((label, idx) => {
                  const selected = avatar.expression === idx;
                  return (
                    <Pressable
                      key={label}
                      onPress={() => updateAvatar({ expression: idx })}
                      style={[
                        styles.optionPill,
                        {
                          backgroundColor: selected ? theme.accent : theme.surface,
                          borderColor: selected ? theme.accentDepth : theme.border,
                        },
                      ]}
                    >
                      <AppText
                        weight="bold"
                        style={{
                          fontSize: 12,
                          color: selected ? theme.onAccent : theme.text,
                        }}
                      >
                        {label}
                      </AppText>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* 4. Gaya Rambut */}
            <View>
              <AppText weight="bold" style={[styles.sectionLabel, { color: theme.text }]}>
                {strings.profileHairLabel}
              </AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pillRow}
              >
                {hairLabels.map((label, idx) => {
                  const selected = avatar.hairStyle === idx;
                  return (
                    <Pressable
                      key={label}
                      onPress={() => updateAvatar({ hairStyle: idx })}
                      style={[
                        styles.optionPill,
                        {
                          backgroundColor: selected ? theme.accent : theme.surface,
                          borderColor: selected ? theme.accentDepth : theme.border,
                        },
                      ]}
                    >
                      <AppText
                        weight="bold"
                        style={{
                          fontSize: 12,
                          color: selected ? theme.onAccent : theme.text,
                        }}
                      >
                        {label}
                      </AppText>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* 5. Warna Rambut */}
            <View>
              <AppText weight="bold" style={[styles.sectionLabel, { color: theme.text }]}>
                {strings.profileHairColorLabel}
              </AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.swatchRow}
              >
                {AVATAR_HAIR_COLOR_PALETTE.map((swatch, idx) => {
                  const selected = avatar.hairColor === idx;
                  const isLight = idx === 3 || idx === 6;
                  return (
                    <Pressable
                      key={swatch.id}
                      onPress={() => updateAvatar({ hairColor: idx })}
                      style={[
                        styles.swatchHit,
                        selected && { borderColor: theme.accent, borderWidth: 2 },
                      ]}
                    >
                      <View
                        style={[
                          styles.swatchDot,
                          {
                            backgroundColor: swatch.fill,
                            borderColor: selected ? theme.accent : theme.border,
                          },
                        ]}
                      >
                        {selected && (
                          <CheckIcon size={14} color={isLight ? '#1C171A' : '#FFFFFF'} />
                        )}
                      </View>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* 6. Aksesori */}
            <View>
              <AppText weight="bold" style={[styles.sectionLabel, { color: theme.text }]}>
                {strings.profileAccessoryLabel}
              </AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pillRow}
              >
                {accessoryLabels.map((label, idx) => {
                  const selected = avatar.accessory === idx;
                  return (
                    <Pressable
                      key={label}
                      onPress={() => updateAvatar({ accessory: idx })}
                      style={[
                        styles.optionPill,
                        {
                          backgroundColor: selected ? theme.accent : theme.surface,
                          borderColor: selected ? theme.accentDepth : theme.border,
                        },
                      ]}
                    >
                      <AppText
                        weight="bold"
                        style={{
                          fontSize: 12,
                          color: selected ? theme.onAccent : theme.text,
                        }}
                      >
                        {label}
                      </AppText>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* 7. Gaya Pakaian */}
            <View>
              <AppText weight="bold" style={[styles.sectionLabel, { color: theme.text }]}>
                {strings.profileOutfitLabel}
              </AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.pillRow}
              >
                {strings.avatarOutfitLabels.map((label, idx) => {
                  const selected = avatar.outfitStyle === idx;
                  return (
                    <Pressable
                      key={label}
                      onPress={() => updateAvatar({ outfitStyle: idx })}
                      style={[
                        styles.optionPill,
                        {
                          backgroundColor: selected ? theme.accent : theme.surface,
                          borderColor: selected ? theme.accentDepth : theme.border,
                        },
                      ]}
                    >
                      <AppText
                        weight="bold"
                        style={{
                          fontSize: 12,
                          color: selected ? theme.onAccent : theme.text,
                        }}
                      >
                        {label}
                      </AppText>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>

            {/* 8. Warna Baju */}
            <View>
              <AppText weight="bold" style={[styles.sectionLabel, { color: theme.text }]}>
                {strings.profileShirtLabel}
              </AppText>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.swatchRow}
              >
                {shirtPalette.map((color, idx) => {
                  const selected = avatar.shirtIndex === idx;
                  return (
                    <Pressable
                      key={color}
                      onPress={() => updateAvatar({ shirtIndex: idx })}
                      style={[
                        styles.swatchHit,
                        selected && { borderColor: theme.accent, borderWidth: 2 },
                      ]}
                    >
                      <View
                        style={[
                          styles.swatchDot,
                          {
                            backgroundColor: color,
                            borderColor: selected ? theme.text : theme.border,
                          },
                        ]}
                      >
                        {selected && <CheckIcon size={14} color="#1C171A" />}
                      </View>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          </View>

          {/* Save Changes CTA */}
          <TactilePressable
            disabled={!canSave}
            onPress={handleSave}
            style={[
              styles.saveBtn,
              {
                backgroundColor: theme.accent,
                borderColor: theme.accentDepth,
                opacity: canSave ? 1 : 0.45,
              },
            ]}
          >
            <CheckIcon size={16} color={theme.onAccent} />
            <AppText weight="extraBold" style={{ fontSize: 14, color: theme.onAccent }}>
              {strings.profileSaveBtn}
            </AppText>
          </TactilePressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SlideUpSheet>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 20,
    paddingTop: 4,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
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
    paddingBottom: 26,
    gap: 16,
  },
  previewCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 18,
    alignItems: 'center',
  },
  randomizeBtn: {
    marginTop: 14,
    minHeight: 42,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  inputsWrap: {
    gap: 12,
  },
  fieldLabel: {
    fontSize: 12,
    marginBottom: 6,
  },
  textInput: {
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 14,
  },
  usernameWrap: {
    minHeight: 46,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  usernameInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 10,
  },
  studioBox: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    gap: 16,
  },
  sectionLabel: {
    fontSize: 12.5,
    marginBottom: 8,
  },
  genderToggle: {
    flexDirection: 'row',
    gap: 6,
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
  },
  genderBtn: {
    flex: 1,
    minHeight: 42,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 2,
  },
  swatchHit: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  swatchDot: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 2,
  },
  optionPill: {
    minHeight: 42,
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveBtn: {
    minHeight: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderBottomWidth: 3.5,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
