import React from 'react';
import { Pressable, StyleProp, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

interface TactilePressableProps {
  onPress?: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  containerStyle?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  accessibilityRole?: 'button' | 'tab';
  pressScale?: number;
  pressTranslateY?: number;
  children: React.ReactNode;
}

/**
 * UI-thread tactile press spring matching web `.tactile-btn` & `.interactive-card` physics:
 * snappy 85ms compress + elastic spring rebound (60/120fps, transform + opacity only).
 * Always pass outer positioning (e.g., `position: 'absolute'`) via `containerStyle` so
 * the `<Pressable>` hit box stays 100% aligned with the visible button.
 */
export const TactilePressable: React.FC<TactilePressableProps> = ({
  onPress,
  disabled = false,
  style,
  containerStyle,
  accessibilityLabel,
  accessibilityRole = 'button',
  pressScale = 0.965,
  pressTranslateY = 2,
  children,
}) => {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      onPressIn={() => {
        if (disabled) return;
        scale.value = withTiming(pressScale, { duration: 85 });
        translateY.value = withTiming(pressTranslateY, { duration: 85 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 14, stiffness: 320 });
        translateY.value = withSpring(0, { damping: 14, stiffness: 320 });
      }}
      style={containerStyle}
    >
      <Animated.View style={[style, animStyle]}>{children}</Animated.View>
    </Pressable>
  );
};
