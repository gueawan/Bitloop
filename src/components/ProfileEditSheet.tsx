import React, { useEffect, useState } from 'react';
import { Check, Shuffle, X } from 'lucide-react';
import { AvatarConfig, AvatarGender, UserProfile } from '../models/types';
import { AppStrings } from '../l10n/strings';
import { BottomSheet } from './BottomSheet';
import {
  AVATAR_BG_PALETTE,
  AVATAR_FEMALE_SHIRT_PALETTE,
  AVATAR_HAIR_COLOR_PALETTE,
  AVATAR_SHIRT_PALETTE,
  AVATAR_SKIN_PALETTE,
  UserAvatar,
} from './UserAvatar';
import {
  clampAvatarConfig,
  generateUsernameFromName,
  randomizeAvatarConfig,
  sanitizeUsernameInput,
} from '../utils/leagueEngine';
import {
  triggerFolderPopFeedback,
  triggerTapFeedback,
} from '../services/audioHapticService';

interface ProfileEditSheetProps {
  isOpen: boolean;
  profile: UserProfile;
  strings: AppStrings;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onSaveProfile: (patch: {
    displayName: string;
    username: string;
    avatar: AvatarConfig;
  }) => void;
  onClose: () => void;
}

export const ProfileEditSheet: React.FC<ProfileEditSheetProps> = ({
  isOpen,
  profile,
  strings,
  soundEnabled,
  hapticsEnabled,
  onSaveProfile,
  onClose,
}) => {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [username, setUsername] = useState(profile.username);
  const [avatar, setAvatar] = useState<AvatarConfig>(() => clampAvatarConfig(profile.avatar));

  useEffect(() => {
    if (isOpen) {
      setDisplayName(profile.displayName);
      setUsername(profile.username);
      setAvatar(clampAvatarConfig(profile.avatar));
    }
  }, [isOpen, profile]);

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
    triggerTapFeedback(soundEnabled, hapticsEnabled);
    setAvatar((prev) => clampAvatarConfig({ ...prev, ...patch }));
  };

  const handleRandomizeAvatar = () => {
    triggerFolderPopFeedback(soundEnabled, hapticsEnabled);
    setAvatar((prev) => randomizeAvatarConfig(prev.gender));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    triggerTapFeedback(soundEnabled, hapticsEnabled);
    const cleanUser = sanitizeUsernameInput(username) || generateUsernameFromName(trimmedName);
    onSaveProfile({
      displayName: trimmedName.slice(0, 32),
      username: cleanUser,
      avatar,
    });
    onClose();
  };

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      closeOnEscape
      testId="profile-edit-sheet"
      ariaLabelledBy="profile-edit-title"
      maxWidthClass="max-w-[580px]"
      zIndexClass="z-40"
    >
      {/* Header */}
      <div
        className="flex shrink-0 items-center justify-between gap-3 border-b px-5 pb-4 pt-2"
        style={{ borderColor: 'var(--app-border)' }}
      >
        <h2
          id="profile-edit-title"
          className="min-w-0 truncate text-lg font-extrabold"
          style={{ color: 'var(--app-text)' }}
        >
          {strings.profileEditTitle}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={strings.close}
          className="interactive-card flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
            color: 'var(--app-text)',
          }}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Scrollable Body (Strictly Profile & Avatar Studio ONLY; Export & Wipe live in Settings) */}
      <form
        onSubmit={handleSave}
        className="pb-safe flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-5"
      >
        {/* Live Avatar Preview + Acak Avatar Button */}
        <div
          className="flex flex-col items-center gap-4 rounded-[20px] border p-5 sm:flex-row sm:justify-between"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
          }}
        >
          <div className="flex w-full min-w-0 flex-col items-center text-center sm:w-auto sm:flex-1 sm:flex-row sm:gap-4 sm:text-left">
            <UserAvatar config={avatar} size={86} label={trimmedName || profile.displayName} />
            <div className="mt-2.5 w-full min-w-0 sm:mt-0 sm:w-auto sm:flex-1">
              <p className="truncate text-base font-extrabold" style={{ color: 'var(--app-text)' }}>
                {trimmedName || profile.displayName}
              </p>
              <p className="truncate text-xs font-medium" style={{ color: 'var(--app-text-muted)' }}>
                @{sanitizeUsernameInput(username) || generateUsernameFromName(trimmedName || 'coder')}
              </p>
            </div>
          </div>

          <button
            type="button"
            data-testid="avatar-randomize-btn"
            onClick={handleRandomizeAvatar}
            className="interactive-card inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[12px] border px-3.5 text-xs font-extrabold whitespace-nowrap"
            style={{
              backgroundColor: 'var(--app-surface)',
              borderColor: 'var(--app-border)',
              color: 'var(--app-text)',
            }}
          >
            <Shuffle className="h-4 w-4 shrink-0" style={{ color: 'var(--app-accent)' }} aria-hidden="true" />
            <span>{strings.profileRandomizeBtn}</span>
          </button>
        </div>

        {/* Name & Username Fields */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="profile-edit-name"
              className="mb-1.5 block text-xs font-bold"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {strings.profileDisplayNameLabel}
            </label>
            <input
              id="profile-edit-name"
              data-testid="profile-edit-name-input"
              type="text"
              maxLength={32}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="min-h-[46px] w-full rounded-[12px] border px-3.5 text-sm font-semibold outline-none"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
                color: 'var(--app-text)',
              }}
            />
          </div>

          <div>
            <label
              htmlFor="profile-edit-username"
              className="mb-1.5 block text-xs font-bold"
              style={{ color: 'var(--app-text-muted)' }}
            >
              {strings.profileUsernameLabel}
            </label>
            <div
              className="flex min-h-[46px] items-center rounded-[12px] border px-3"
              style={{
                backgroundColor: 'var(--app-bg)',
                borderColor: 'var(--app-border)',
              }}
            >
              <span className="text-sm font-bold" style={{ color: 'var(--app-text-muted)' }}>
                @
              </span>
              <input
                id="profile-edit-username"
                data-testid="profile-edit-username-input"
                type="text"
                maxLength={20}
                value={username}
                onChange={(e) => setUsername(sanitizeUsernameInput(e.target.value))}
                className="min-w-0 flex-1 bg-transparent pl-1 text-sm font-semibold outline-none"
                style={{ color: 'var(--app-text)' }}
              />
            </div>
          </div>
        </div>

        {/* Expanded Geometric Avatar Customizer Controls */}
        <div
          className="space-y-4 rounded-[18px] border p-4"
          style={{
            backgroundColor: 'var(--app-bg)',
            borderColor: 'var(--app-border)',
          }}
        >
          <h3
            className="text-xs font-bold tracking-wider uppercase"
            style={{ color: 'var(--app-text-muted)' }}
          >
            {strings.profileAvatarSection}
          </h3>

          {/* Gender Style Selector */}
          <div>
            <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--app-text)' }}>
              {strings.genderLabel}
            </p>
            <div
              className="grid grid-cols-2 gap-1.5 rounded-[12px] border p-1"
              style={{
                backgroundColor: 'var(--app-surface)',
                borderColor: 'var(--app-border)',
              }}
            >
              {(['male', 'female'] as AvatarGender[]).map((g) => {
                const selected = avatar.gender === g;
                return (
                  <button
                    key={g}
                    type="button"
                    data-testid={`avatar-gender-${g}`}
                    aria-pressed={selected}
                    onClick={() => updateAvatar({ gender: g })}
                    className="flex min-h-[44px] cursor-pointer items-center justify-center rounded-[9px] text-xs font-extrabold transition-colors"
                    style={{
                      backgroundColor: selected ? 'var(--app-accent)' : 'transparent',
                      color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                    }}
                  >
                    {g === 'male' ? strings.genderMale : strings.genderFemale}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 1. Backdrop Tint (8 Swatches) */}
          <div>
            <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--app-text)' }}>
              {strings.profileBgLabel}
            </p>
            <div className="horizontal-tab-strip flex items-center gap-1 px-0.5 py-0.5">
              {AVATAR_BG_PALETTE.map((swatch, idx) => {
                const selected = avatar.bgIndex === idx;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    data-testid={`avatar-bg-${idx}`}
                    aria-label={`${strings.profileBgLabel} ${idx + 1}`}
                    aria-pressed={selected}
                    onClick={() => updateAvatar({ bgIndex: idx })}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 sm:h-9 sm:w-9"
                      style={{
                        backgroundColor: swatch.fill,
                        borderColor: selected ? 'var(--app-accent)' : swatch.ring,
                        boxShadow: selected ? '0 0 0 2px var(--app-accent)' : 'none',
                      }}
                    >
                      {selected && <Check className="h-3.5 w-3.5 text-white sm:h-4 sm:w-4" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Skin Tone (6 Natural Swatches) */}
          <div>
            <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--app-text)' }}>
              {strings.profileBaseToneLabel}
            </p>
            <div className="horizontal-tab-strip flex items-center gap-1 px-0.5 py-0.5">
              {AVATAR_SKIN_PALETTE.map((tone, idx) => {
                const selected = avatar.skinIndex === idx;
                return (
                  <button
                    key={tone}
                    type="button"
                    data-testid={`avatar-skin-${idx}`}
                    aria-label={`${strings.profileBaseToneLabel} ${idx + 1}`}
                    aria-pressed={selected}
                    onClick={() => updateAvatar({ skinIndex: idx })}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 sm:h-9 sm:w-9"
                      style={{
                        backgroundColor: tone,
                        borderColor: selected ? 'var(--app-accent)' : 'var(--app-border)',
                        boxShadow: selected ? '0 0 0 2px var(--app-accent)' : 'none',
                      }}
                    >
                      {selected && (
                        <Check
                          className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${idx >= 4 ? 'text-white' : 'text-[#1C171A]'}`}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Facial Expression (6 Pills) */}
          <div>
            <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--app-text)' }}>
              {strings.profileExpressionLabel}
            </p>
            <div className="horizontal-tab-strip flex items-center gap-2 pb-0.5">
              {strings.avatarExpressionLabels.map((exprName, idx) => {
                const selected = avatar.expression === idx;
                return (
                  <button
                    key={exprName}
                    type="button"
                    data-testid={`avatar-expression-${idx}`}
                    aria-pressed={selected}
                    onClick={() => updateAvatar({ expression: idx })}
                    className="min-h-[44px] shrink-0 cursor-pointer rounded-[10px] border px-3 text-xs font-bold whitespace-nowrap"
                    style={{
                      backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-surface)',
                      borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                      color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                    }}
                  >
                    {exprName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Hair Style (8 Per Gender) */}
          <div>
            <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--app-text)' }}>
              {strings.profileHairLabel}
            </p>
            <div className="horizontal-tab-strip flex items-center gap-2 pb-0.5">
              {hairLabels.map((styleName, idx) => {
                const selected = avatar.hairStyle === idx;
                return (
                  <button
                    key={styleName}
                    type="button"
                    data-testid={`avatar-hair-${idx}`}
                    aria-pressed={selected}
                    onClick={() => updateAvatar({ hairStyle: idx })}
                    className="min-h-[44px] shrink-0 cursor-pointer rounded-[10px] border px-3 text-xs font-bold whitespace-nowrap"
                    style={{
                      backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-surface)',
                      borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                      color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                    }}
                  >
                    {styleName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5. Hair Color (7 Swatches) */}
          <div>
            <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--app-text)' }}>
              {strings.profileHairColorLabel}
            </p>
            <div className="horizontal-tab-strip flex items-center gap-1 px-0.5 py-0.5">
              {AVATAR_HAIR_COLOR_PALETTE.map((swatch, idx) => {
                const selected = avatar.hairColor === idx;
                const isLight = idx === 3 || idx === 6;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    data-testid={`avatar-hair-color-${idx}`}
                    aria-label={`${strings.profileHairColorLabel} ${idx + 1}`}
                    aria-pressed={selected}
                    onClick={() => updateAvatar({ hairColor: idx })}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 sm:h-9 sm:w-9"
                      style={{
                        backgroundColor: swatch.fill,
                        borderColor: selected ? 'var(--app-accent)' : 'var(--app-border)',
                        boxShadow: selected ? '0 0 0 2px var(--app-accent)' : 'none',
                      }}
                    >
                      {selected && (
                        <Check
                          className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${isLight ? 'text-[#1C171A]' : 'text-white'}`}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6. Accessory (8 Options) */}
          <div>
            <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--app-text)' }}>
              {strings.profileAccessoryLabel}
            </p>
            <div className="horizontal-tab-strip flex items-center gap-2 pb-0.5">
              {accessoryLabels.map((accName, idx) => {
                const selected = avatar.accessory === idx;
                return (
                  <button
                    key={accName}
                    type="button"
                    data-testid={`avatar-accessory-${idx}`}
                    aria-pressed={selected}
                    onClick={() => updateAvatar({ accessory: idx })}
                    className="min-h-[44px] shrink-0 cursor-pointer rounded-[10px] border px-3 text-xs font-bold whitespace-nowrap"
                    style={{
                      backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-surface)',
                      borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                      color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                    }}
                  >
                    {accName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 7. Outfit Style (4 Styles) */}
          <div>
            <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--app-text)' }}>
              {strings.profileOutfitLabel}
            </p>
            <div className="horizontal-tab-strip flex items-center gap-2 pb-0.5">
              {strings.avatarOutfitLabels.map((outfitName, idx) => {
                const selected = avatar.outfitStyle === idx;
                return (
                  <button
                    key={outfitName}
                    type="button"
                    data-testid={`avatar-outfit-${idx}`}
                    aria-pressed={selected}
                    onClick={() => updateAvatar({ outfitStyle: idx })}
                    className="min-h-[44px] shrink-0 cursor-pointer rounded-[10px] border px-3 text-xs font-bold whitespace-nowrap"
                    style={{
                      backgroundColor: selected ? 'var(--app-accent)' : 'var(--app-surface)',
                      borderColor: selected ? 'var(--app-accent-depth)' : 'var(--app-border)',
                      color: selected ? 'var(--app-on-accent)' : 'var(--app-text)',
                    }}
                  >
                    {outfitName}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 8. Shirt Accent Color (8 Swatches) */}
          <div>
            <p className="mb-2 text-xs font-semibold" style={{ color: 'var(--app-text)' }}>
              {strings.profileShirtLabel}
            </p>
            <div className="horizontal-tab-strip flex items-center gap-1 px-0.5 py-0.5">
              {shirtPalette.map((color, idx) => {
                const selected = avatar.shirtIndex === idx;
                return (
                  <button
                    key={color}
                    type="button"
                    data-testid={`avatar-shirt-${idx}`}
                    aria-label={`${strings.profileShirtLabel} ${idx + 1}`}
                    aria-pressed={selected}
                    onClick={() => updateAvatar({ shirtIndex: idx })}
                    className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full"
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full border-2 sm:h-9 sm:w-9"
                      style={{
                        backgroundColor: color,
                        borderColor: selected ? 'var(--app-text)' : 'var(--app-border)',
                        boxShadow: selected ? '0 0 0 2px var(--app-accent)' : 'none',
                      }}
                    >
                      {selected && <Check className="h-3.5 w-3.5 text-[#1C171A] sm:h-4 sm:w-4" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Single Save Changes Button */}
        <button
          type="submit"
          disabled={!canSave}
          data-testid="profile-save-btn"
          className="tactile-btn flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-[14px] border px-5 text-sm font-extrabold disabled:cursor-not-allowed disabled:opacity-45"
          style={{
            backgroundColor: 'var(--app-accent)',
            borderColor: 'var(--app-accent-depth)',
            color: 'var(--app-on-accent)',
          }}
        >
          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{strings.profileSaveBtn}</span>
        </button>
      </form>
    </BottomSheet>
  );
};
