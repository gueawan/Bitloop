import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../context/ThemeContext';

interface ToggleSwitchProps {
  value: boolean;
  onValueChange: (nextValue: boolean) => void;
  disabled?: boolean;
  accessibilityLabel?: string;
}

const TRACK_W = 44;
const TRACK_H = 24;
const TRACK_PAD = 3;
const THUMB_SIZE = 18;
const TRAVEL_X = TRACK_W - TRACK_PAD * 2 - THUMB_SIZE; // 20px

/**
 * Clean 1:1 custom Reanimated toggle switch replacing Android's split-looking native `<Switch>`:
 * - Solid `theme.accent` when ON, clean muted neutral when OFF (zero border gap).
 * - Solid `#FFFFFF` 18px thumb animated strictly via UI-thread `translateX` (0 -> 20, 160ms).
 */
export const ToggleSwitch: React.FC<ToggleSwitchProps> = React.memo(
  ({ value, onValueChange, disabled = false, accessibilityLabel }) => {
    const { theme } = useTheme();
    const tx = useSharedValue(value ? TRAVEL_X : 0);

    useEffect(() => {
      tx.value = withTiming(value ? TRAVEL_X : 0, {
        duration: 160,
        easing: Easing.out(Easing.cubic),
      });
    }, [value, tx]);

    const thumbStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: tx.value }],
    }));

    const offTrackColor =
      theme.brightness === 'light'
        ? 'rgba(15, 23, 42, 0.22)'
        : 'rgba(255, 255, 255, 0.20)';

    return (
      <Pressable
        accessibilityRole="switch"
        accessibilityState={{ checked: value, disabled }}
        accessibilityLabel={accessibilityLabel}
        disabled={disabled}
        hitSlop={8}
        onPress={() => {
          if (!disabled) onValueChange(!value);
        }}
        style={[
          styles.track,
          {
            backgroundColor: value ? theme.accent : offTrackColor,
            opacity: disabled ? 0.45 : 1,
          },
        ]}
      >
        <Animated.View style={[styles.thumb, thumbStyle]} />
      </Pressable>
    );
  }
);

const styles = StyleSheet.create({
  track: {
    width: TRACK_W,
    height: TRACK_H,
    borderRadius: 999,
    padding: TRACK_PAD,
    justifyContent: 'center',
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#FFFFFF',
  },
});
