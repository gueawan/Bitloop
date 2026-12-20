import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { BittyPersonality } from '../models/types';
import { useTheme } from '../context/ThemeContext';
import { isBittySpeakingNow, subscribeBittySpeaking } from '../services/audioService';

export type BittyMood =
  | 'idle'
  | 'welcome'
  | 'thinking'
  | 'happy'
  | 'diagnose'
  | 'easterEgg';

interface BittyMascotProps {
  mood: BittyMood;
  personality?: BittyPersonality;
  size?: number;
  animationsEnabled?: boolean;
  bounceTrigger?: number;
}

/**
 * Exact 1:1 port of web `BittyCompanion` with UI-thread Reanimated:
 * - Idle gentle float (-3.5px) & periodic eye blink (~3.8s cadence)
 * - Smooth organic talking mouth animation synced reactively to Bitty `.mp3` voice playback
 *   (GPU `mouthOpen` crossfade + rounded cavity `scaleY`/`scaleX`, gentle speech bounce & head tilt)
 * - Antenna/body tap wiggle, happy bounce, diagnose head shake, thinking pulse
 */
export const BittyMascot: React.FC<BittyMascotProps> = React.memo(
  ({
    mood,
    personality = 'normal',
    size = 64,
    animationsEnabled = true,
    bounceTrigger = 0,
  }) => {
    const { theme } = useTheme();
    const translateY = useSharedValue(0);
    const scale = useSharedValue(1);
    const rotateDeg = useSharedValue(0);

    // Organic talking mouth + subtle speech cadence bounce & head tilt (100% UI thread)
    const mouthOpen = useSharedValue(0);
    const talkBounceY = useSharedValue(0);
    const talkTiltDeg = useSharedValue(0);

    const [isBlinking, setIsBlinking] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(() => isBittySpeakingNow());

    useEffect(() => {
      setIsSpeaking(isBittySpeakingNow());
      return subscribeBittySpeaking(setIsSpeaking);
    }, []);

    // Smooth organic syllable-like mouth loop while Bitty's voice `.mp3` is actively playing
    useEffect(() => {
      cancelAnimation(mouthOpen);
      cancelAnimation(talkBounceY);
      cancelAnimation(talkTiltDeg);

      if (isSpeaking && animationsEnabled) {
        mouthOpen.value = withRepeat(
          withSequence(
            withTiming(0.28, { duration: 95, easing: Easing.inOut(Easing.sin) }),
            withTiming(0.86, { duration: 125, easing: Easing.inOut(Easing.sin) }),
            withTiming(0.32, { duration: 100, easing: Easing.inOut(Easing.sin) }),
            withTiming(0.95, { duration: 140, easing: Easing.inOut(Easing.sin) }),
            withTiming(0.22, { duration: 105, easing: Easing.inOut(Easing.sin) }),
            withTiming(0.72, { duration: 120, easing: Easing.inOut(Easing.sin) })
          ),
          -1,
          false
        );

        talkBounceY.value = withRepeat(
          withSequence(
            withTiming(-1.5, { duration: 185, easing: Easing.inOut(Easing.sin) }),
            withTiming(0, { duration: 195, easing: Easing.inOut(Easing.sin) })
          ),
          -1,
          true
        );

        talkTiltDeg.value = withRepeat(
          withSequence(
            withTiming(-1.5, { duration: 310, easing: Easing.inOut(Easing.sin) }),
            withTiming(1.5, { duration: 330, easing: Easing.inOut(Easing.sin) })
          ),
          -1,
          true
        );
      } else {
        // Ease smoothly back to resting smile (`0`) with zero abrupt snap
        mouthOpen.value = animationsEnabled
          ? withTiming(0, { duration: 180, easing: Easing.out(Easing.cubic) })
          : 0;
        talkBounceY.value = animationsEnabled
          ? withTiming(0, { duration: 180, easing: Easing.out(Easing.cubic) })
          : 0;
        talkTiltDeg.value = animationsEnabled
          ? withTiming(0, { duration: 180, easing: Easing.out(Easing.cubic) })
          : 0;
      }

      return () => {
        cancelAnimation(mouthOpen);
        cancelAnimation(talkBounceY);
        cancelAnimation(talkTiltDeg);
      };
    }, [isSpeaking, animationsEnabled, mouthOpen, talkBounceY, talkTiltDeg]);

    // Subtle periodic eye blink matching web `bitty-eye-blink`
    useEffect(() => {
      if (!animationsEnabled || (mood !== 'welcome' && mood !== 'idle')) {
        setIsBlinking(false);
        return;
      }
      let unblinkTimer: ReturnType<typeof setTimeout> | null = null;
      const interval = setInterval(() => {
        setIsBlinking(true);
        unblinkTimer = setTimeout(() => setIsBlinking(false), 130);
      }, 3800);
      return () => {
        clearInterval(interval);
        if (unblinkTimer) clearTimeout(unblinkTimer);
      };
    }, [animationsEnabled, mood]);

    useEffect(() => {
      cancelAnimation(translateY);
      cancelAnimation(scale);
      cancelAnimation(rotateDeg);

      if (!animationsEnabled) {
        translateY.value = 0;
        scale.value = 1;
        rotateDeg.value = 0;
        return;
      }

      if (mood === 'welcome' || mood === 'idle') {
        rotateDeg.value = withTiming(0, { duration: 160 });
        translateY.value = withRepeat(
          withSequence(
            withTiming(-3.5, { duration: 1350, easing: Easing.inOut(Easing.ease) }),
            withTiming(0, { duration: 1350, easing: Easing.inOut(Easing.ease) })
          ),
          -1,
          true
        );
      } else if (mood === 'happy' || mood === 'easterEgg') {
        rotateDeg.value = withTiming(0, { duration: 120 });
        translateY.value = withSequence(
          withSpring(-6, { damping: 10, stiffness: 280 }),
          withSpring(1, { damping: 12, stiffness: 260 }),
          withSpring(0, { damping: 14, stiffness: 240 })
        );
      } else if (mood === 'diagnose') {
        translateY.value = withTiming(0, { duration: 120 });
        rotateDeg.value = withSequence(
          withTiming(-8, { duration: 110, easing: Easing.out(Easing.cubic) }),
          withTiming(5, { duration: 90 }),
          withTiming(-4, { duration: 120 })
        );
      } else if (mood === 'thinking') {
        rotateDeg.value = withTiming(0, { duration: 140 });
        scale.value = withRepeat(
          withSequence(
            withDelay(200, withTiming(1.04, { duration: 600, easing: Easing.inOut(Easing.ease) })),
            withTiming(0.97, { duration: 600, easing: Easing.inOut(Easing.ease) })
          ),
          -1,
          true
        );
      }

      return () => {
        cancelAnimation(translateY);
        cancelAnimation(scale);
        cancelAnimation(rotateDeg);
      };
    }, [mood, animationsEnabled, translateY, scale, rotateDeg]);

    // Tap wiggle + squash-rebound matching web `bitty-antenna-wiggle`
    useEffect(() => {
      if (!animationsEnabled || bounceTrigger <= 0) return;
      scale.value = withSequence(
        withSpring(1.1, { damping: 9, stiffness: 340 }),
        withSpring(1, { damping: 12, stiffness: 260 })
      );
      rotateDeg.value = withSequence(
        withTiming(-10, { duration: 75 }),
        withTiming(9, { duration: 85 }),
        withTiming(-5, { duration: 80 }),
        withSpring(0, { damping: 12, stiffness: 280 })
      );
    }, [bounceTrigger, animationsEnabled, scale, rotateDeg]);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [
        { translateY: translateY.value + talkBounceY.value },
        { scale: scale.value },
        { rotate: `${rotateDeg.value + talkTiltDeg.value}deg` },
      ],
    }));

    const restingMouthStyle = useAnimatedStyle(() => ({
      opacity: Math.max(0, 1 - mouthOpen.value * 2.2),
    }));

    const talkingMouthStyle = useAnimatedStyle(() => {
      const m = mouthOpen.value;
      return {
        opacity: Math.min(1, m * 2.4),
        transform: [
          { scaleX: 0.86 + m * 0.16 },
          { scaleY: 0.16 + m * 0.84 },
        ],
      };
    });

    const accentColor =
      mood === 'easterEgg' && personality === 'sinis'
        ? theme.error
        : mood === 'easterEgg' && personality === 'menggoda'
        ? '#FB7185'
        : mood === 'happy' || mood === 'easterEgg'
        ? theme.success
        : mood === 'diagnose'
        ? theme.error
        : mood === 'thinking'
        ? theme.warning
        : theme.accent;

    const renderEyes = () => {
      if (mood === 'easterEgg') {
        if (personality === 'sinis') {
          return (
            <G>
              <Line x1="20.5" y1="25.5" x2="29.5" y2="29" stroke={accentColor} strokeWidth={2.5} strokeLinecap="round" />
              <Line x1="43.5" y1="25.5" x2="34.5" y2="29" stroke={accentColor} strokeWidth={2.5} strokeLinecap="round" />
              <Path d="M22 30.5L27.5 33L22 35.5" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
              <Path d="M42 30.5L36.5 33L42 35.5" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            </G>
          );
        }
        if (personality === 'menggoda') {
          return (
            <G>
              <Ellipse cx="21" cy="36.8" rx="4" ry="2.2" fill="#FB7185" fillOpacity={0.72} />
              <Ellipse cx="43" cy="36.8" rx="4" ry="2.2" fill="#FB7185" fillOpacity={0.72} />
              <Path d="M22.5 29.5L27.5 32L22.5 34.5" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
              <Path d="M41.5 29.5L36.5 32L41.5 34.5" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
            </G>
          );
        }
        return (
          <G>
            <Path d="M21.5 32.5C23.2 29.2 26.8 29.2 28.5 32.5" stroke={accentColor} strokeWidth={2.8} strokeLinecap="round" />
            <Path d="M35.5 32.5C37.2 29.2 40.8 29.2 42.5 32.5" stroke={accentColor} strokeWidth={2.8} strokeLinecap="round" />
            <Circle cx="19.5" cy="26.5" r="1.4" fill={accentColor} />
            <Circle cx="44.5" cy="26.5" r="1.4" fill={accentColor} />
          </G>
        );
      }

      if (personality === 'sinis') {
        if (mood === 'diagnose') {
          return (
            <G>
              <Line x1="21" y1="26.5" x2="29" y2="30" stroke={accentColor} strokeWidth={2.5} strokeLinecap="round" />
              <Line x1="43" y1="26.5" x2="35" y2="30" stroke={accentColor} strokeWidth={2.5} strokeLinecap="round" />
              <Circle cx="25.5" cy="33" r="2.3" fill={accentColor} />
              <Circle cx="38.5" cy="33" r="2.3" fill={accentColor} />
            </G>
          );
        }
        if (mood === 'happy') {
          return (
            <G>
              <Line x1="21" y1="30" x2="29" y2="30" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" />
              <Line x1="35" y1="30" x2="43" y2="30" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" />
              <Circle cx="26.2" cy="32.8" r="2.1" fill={accentColor} />
              <Circle cx="40.2" cy="32.8" r="2.1" fill={accentColor} />
            </G>
          );
        }
        return (
          <G>
            <Line x1="21" y1="29" x2="29" y2="30" stroke={accentColor} strokeWidth={2.2} strokeLinecap="round" />
            <Line x1="35" y1="30" x2="43" y2="29" stroke={accentColor} strokeWidth={2.2} strokeLinecap="round" />
            {isBlinking ? (
              <>
                <Line x1="24" y1="33" x2="29" y2="33" stroke={accentColor} strokeWidth={2} strokeLinecap="round" />
                <Line x1="38.5" y1="33" x2="43.5" y2="33" stroke={accentColor} strokeWidth={2} strokeLinecap="round" />
              </>
            ) : (
              <>
                <Rect x="24.5" y="31" width="4" height="4.5" rx="1.6" fill={accentColor} />
                <Rect x="39" y="31" width="4" height="4.5" rx="1.6" fill={accentColor} />
              </>
            )}
          </G>
        );
      }

      if (personality === 'menggoda') {
        return (
          <G>
            <Ellipse cx="21.5" cy="37.8" rx="3.1" ry="1.7" fill="#FB7185" fillOpacity={0.55} />
            <Ellipse cx="42.5" cy="37.8" rx="3.1" ry="1.7" fill="#FB7185" fillOpacity={0.55} />
            {isBlinking ? (
              <>
                <Path d="M22.5 32C24 30.2 27 30.2 28.5 32" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" />
                <Path d="M35.5 32C37 30.2 40 30.2 41.5 32" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" />
              </>
            ) : (
              <>
                <Circle cx="25.5" cy="31.5" r="2.8" fill={accentColor} />
                <Circle cx="26.5" cy="30.4" r="1" fill="#FFFFFF" />
                {mood === 'happy' || mood === 'welcome' ? (
                  <Path d="M35.5 32C37.2 29.8 40.2 29.8 42 32" stroke={accentColor} strokeWidth={2.6} strokeLinecap="round" />
                ) : (
                  <>
                    <Circle cx="38.5" cy="31.5" r="2.8" fill={accentColor} />
                    <Circle cx="39.5" cy="30.4" r="1" fill="#FFFFFF" />
                  </>
                )}
              </>
            )}
          </G>
        );
      }

      if (mood === 'happy') {
        return (
          <G>
            <Path d="M22 33C23.5 30.5 26.5 30.5 28 33" stroke={accentColor} strokeWidth={2.8} strokeLinecap="round" />
            <Path d="M36 33C37.5 30.5 40.5 30.5 42 33" stroke={accentColor} strokeWidth={2.8} strokeLinecap="round" />
          </G>
        );
      }
      if (mood === 'diagnose') {
        return (
          <G>
            <Rect x="22" y="29" width="6" height="4.5" rx="1.5" fill={accentColor} />
            <Circle cx="39" cy="31.5" r="3.4" stroke={accentColor} strokeWidth={2.4} />
          </G>
        );
      }
      if (mood === 'thinking') {
        return (
          <G>
            <Circle cx="25" cy="31" r="2.8" fill={accentColor} />
            <Circle cx="39" cy="29.5" r="2.8" fill={accentColor} />
          </G>
        );
      }
      return (
        <G>
          {isBlinking ? (
            <>
              <Line x1="22.5" y1="32" x2="27" y2="32" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" />
              <Line x1="37" y1="32" x2="41.5" y2="32" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" />
            </>
          ) : (
            <>
              <Rect x="22.5" y="29" width="4.5" height="6" rx="2" fill={accentColor} />
              <Rect x="37" y="29" width="4.5" height="6" rx="2" fill={accentColor} />
            </>
          )}
        </G>
      );
    };

    const renderRestingMouth = () => {
      if (mood === 'easterEgg') {
        if (personality === 'sinis') {
          return <Path d="M25.5 40.5L28.5 38.5L31.5 40.5L34.5 38.5L37.5 40.5" stroke={accentColor} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />;
        }
        if (personality === 'menggoda') {
          return <Path d="M27.5 39C29 41.2 31 41.2 32 39.4C33 41.2 35 41.2 36.5 39" stroke={accentColor} strokeWidth={2.2} strokeLinecap="round" />;
        }
        return <Path d="M26 37.5H38C37.4 42.2 26.6 42.2 26 37.5Z" fill={accentColor} />;
      }

      if (personality === 'sinis') {
        if (mood === 'diagnose') {
          return <Path d="M26 41C28.5 38.2 35.5 38.2 38 41" stroke={accentColor} strokeWidth={2.3} strokeLinecap="round" />;
        }
        if (mood === 'happy') {
          return <Path d="M27 39.8C31.5 41.2 35.5 39.5 39 37.2" stroke={accentColor} strokeWidth={2.3} strokeLinecap="round" />;
        }
        return <Path d="M27.5 39.8L37 38.4" stroke={accentColor} strokeWidth={2.2} strokeLinecap="round" />;
      }

      if (personality === 'menggoda') {
        return (
          <Path
            d={mood === 'diagnose' ? 'M29 40.5C30.8 39 33.2 39 35 40.5' : 'M27.5 38.8C30 41.8 34.5 41.8 37 38.8'}
            stroke={accentColor}
            strokeWidth={2.3}
            strokeLinecap="round"
          />
        );
      }

      if (mood === 'happy') {
        return <Path d="M27 39C29.5 41.5 34.5 41.5 37 39" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" />;
      }
      if (mood === 'diagnose') {
        return <Path d="M27 40.5C29.5 38.2 34.5 38.2 37 40.5" stroke={accentColor} strokeWidth={2.2} strokeLinecap="round" />;
      }
      if (mood === 'thinking') {
        return <Line x1="28" y1="39.5" x2="37" y2="38.5" stroke={accentColor} strokeWidth={2.4} strokeLinecap="round" />;
      }
      return <Path d="M27.5 39.2C29.8 41.4 34.2 41.4 36.5 39.2" stroke={accentColor} strokeWidth={2.3} strokeLinecap="round" />;
    };

    const mouthW = (size * 10.6) / 64;
    const mouthH = (size * 6.8) / 64;
    const mouthLeft = (size - mouthW) / 2;
    const mouthTop = (size * 36.4) / 64;

    return (
      <Animated.View style={[{ width: size, height: size }, animatedStyle]}>
        {/* Base Body + Eyes */}
        <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
          <Line x1="32" y1="8" x2="32" y2="16" stroke={theme.textMuted} strokeWidth={3.5} strokeLinecap="round" />
          <Circle cx="32" cy="7" r="4" fill={accentColor} />
          <Rect
            x="10"
            y="16"
            width="44"
            height="38"
            rx="12"
            fill={theme.surfaceElevated}
            stroke={accentColor}
            strokeWidth={2.8}
          />
          <Rect
            x="16"
            y="22"
            width="32"
            height="24"
            rx="7"
            fill={theme.codeBg}
            stroke={theme.border}
            strokeWidth={1.5}
          />
          {renderEyes()}
          <Rect x="19" y="54" width="8" height="3.5" rx="1.75" fill={theme.textMuted} />
          <Rect x="37" y="54" width="8" height="3.5" rx="1.75" fill={theme.textMuted} />
        </Svg>

        {/* Resting Mouth Layer (crossfades smoothly out as `mouthOpen` rises) */}
        <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, restingMouthStyle]}>
          <Svg width={size} height={size} viewBox="0 0 64 64" fill="none">
            {renderRestingMouth()}
          </Svg>
        </Animated.View>

        {/* GPU Talking Mouth Cavity (smooth organic scaleY/scaleX driven by `mouthOpen`) */}
        <Animated.View
          pointerEvents="none"
          style={[
            styles.talkingMouth,
            {
              left: mouthLeft,
              top: mouthTop,
              width: mouthW,
              height: mouthH,
              borderRadius: mouthH * 0.52,
              backgroundColor: accentColor,
            },
            talkingMouthStyle,
          ]}
        >
          <View
            style={[
              styles.mouthInnerHighlight,
              {
                width: mouthW * 0.56,
                height: mouthH * 0.34,
                borderRadius: mouthH * 0.25,
                backgroundColor: theme.codeBg,
              },
            ]}
          />
        </Animated.View>
      </Animated.View>
    );
  }
);

const styles = StyleSheet.create({
  talkingMouth: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'flex-end',
    overflow: 'hidden',
    paddingBottom: 1,
  },
  mouthInnerHighlight: {
    opacity: 0.32,
  },
});
