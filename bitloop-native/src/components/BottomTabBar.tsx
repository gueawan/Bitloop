import React, { useEffect, useRef } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { AvatarConfig } from '../models/types';
import { triggerNativeHaptic } from '../services/audioService';
import { UserAvatar } from './UserAvatar';

export type MainTabId = 'home' | 'learn' | 'league' | 'profile';

export interface BottomNavTourRects {
  navPill: { left: number; top: number; width: number; height: number } | null;
  accountTab: { left: number; top: number; width: number; height: number } | null;
}

interface BottomTabBarProps {
  activeTab: MainTabId;
  onSelectTab: (tab: MainTabId) => void;
  labels: Record<MainTabId, string>;
  avatar: AvatarConfig;
  hasUnjoinedLeague?: boolean;
  hapticsEnabled: boolean;
  animationsEnabled?: boolean;
  onMeasureNavRects?: (rects: BottomNavTourRects) => void;
  onRegisterTourTarget?: (targetId: string, node: React.ComponentRef<typeof View> | null) => void;
}

const TAB_ORDER: MainTabId[] = ['home', 'learn', 'league', 'profile'];
const TAB_WIDTH = 56;
const TAB_GAP = 6;
const PILL_PAD_H = 8;

/**
 * Dual-layer permanently mounted SVG icons:
 * Both active (filled) and inactive (outline) layers stay mounted at all times and flip ONLY
 * opacity (`1`/`0`) synchronously on tap so Android Fabric NEVER blanks out an icon during tab switch.
 */
const NavHomeIcon: React.FC<{ active: boolean; activeColor: string; inactiveColor: string }> = React.memo(
  ({ active, activeColor, inactiveColor }) => (
    <View style={styles.svgStack}>
      <View style={[styles.svgLayer, { opacity: active ? 0 : 1 }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Path
            d="M4 10.8L11.25 4.65C11.68 4.28 12.32 4.28 12.75 4.65L20 10.8V19C20 19.83 19.33 20.5 18.5 20.5H14.75V15.25C14.75 14.42 14.08 13.75 13.25 13.75H10.75C9.92 13.75 9.25 14.42 9.25 15.25V20.5H5.5C4.67 20.5 4 19.83 4 19V10.8Z"
            stroke={inactiveColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </View>
      <View style={[styles.svgLayer, { opacity: active ? 1 : 0 }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Path
            d="M3.6 10.6L11.15 4.25C11.64 3.84 12.36 3.84 12.85 4.25L20.4 10.6C20.78 10.92 21 11.39 21 11.89V19.2C21 20.19 20.19 21 19.2 21H15.2C14.65 21 14.2 20.55 14.2 20V15.4C14.2 14.63 13.57 14 12.8 14H11.2C10.43 14 9.8 14.63 9.8 15.4V20C9.8 20.55 9.35 21 8.8 21H4.8C3.81 21 3 20.19 3 19.2V11.89C3 11.39 3.22 10.92 3.6 10.6Z"
            fill={activeColor}
          />
        </Svg>
      </View>
    </View>
  )
);

const NavLearnIcon: React.FC<{ active: boolean; activeColor: string; inactiveColor: string }> = React.memo(
  ({ active, activeColor, inactiveColor }) => (
    <View style={styles.svgStack}>
      <View style={[styles.svgLayer, { opacity: active ? 0 : 1 }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Path
            d="M12 6.8C12 5.25 10.75 4 9.2 4H4.8C4.08 4 3.5 4.58 3.5 5.3V17.2C3.5 17.92 4.08 18.5 4.8 18.5H9.4C10.84 18.5 12 19.66 12 21.1"
            stroke={inactiveColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <Path
            d="M12 6.8C12 5.25 13.25 4 14.8 4H19.2C19.92 4 20.5 4.58 20.5 5.3V17.2C20.5 17.92 19.92 18.5 19.2 18.5H14.6C13.16 18.5 12 19.66 12 21.1V6.8Z"
            stroke={inactiveColor}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </View>
      <View style={[styles.svgLayer, { opacity: active ? 1 : 0 }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Path
            d="M3.5 5.6C3.5 4.72 4.22 4 5.1 4H8.6C10.04 4 11.28 4.9 11.75 6.18V19.6C11.12 18.78 10.08 18.25 8.9 18.25H5.1C4.22 18.25 3.5 17.53 3.5 16.65V5.6Z"
            fill={activeColor}
          />
          <Path
            d="M20.5 5.6C20.5 4.72 19.78 4 18.9 4H15.4C13.96 4 12.72 4.9 12.25 6.18V19.6C12.88 18.78 13.92 18.25 15.1 18.25H18.9C19.78 18.25 20.5 17.53 20.5 16.65V5.6Z"
            fill={activeColor}
            fillOpacity={0.82}
          />
        </Svg>
      </View>
    </View>
  )
);

const NavLeagueIcon: React.FC<{ active: boolean; activeColor: string; inactiveColor: string }> = React.memo(
  ({ active, activeColor, inactiveColor }) => (
    <View style={styles.svgStack}>
      <View style={[styles.svgLayer, { opacity: active ? 0 : 1 }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Path d="M7.5 4.25H16.5V9.25C16.5 11.74 14.49 13.75 12 13.75C9.51 13.75 7.5 11.74 7.5 9.25V4.25Z" stroke={inactiveColor} strokeWidth={2} strokeLinejoin="round" />
          <Path d="M7.5 5.75H5C4.45 5.75 4 6.2 4 6.75V7.75C4 9.48 5.28 10.9 6.96 11.15" stroke={inactiveColor} strokeWidth={2} strokeLinecap="round" />
          <Path d="M16.5 5.75H19C19.55 5.75 20 6.2 20 6.75V7.75C20 9.48 18.72 10.9 17.04 11.15" stroke={inactiveColor} strokeWidth={2} strokeLinecap="round" />
          <Path d="M12 13.75V17.75M8.5 20.25H15.5" stroke={inactiveColor} strokeWidth={2} strokeLinecap="round" />
        </Svg>
      </View>
      <View style={[styles.svgLayer, { opacity: active ? 1 : 0 }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
          <Path
            d="M7 4.25C7 3.84 7.34 3.5 7.75 3.5H16.25C16.66 3.5 17 3.84 17 4.25V9.5C17 12.26 14.76 14.5 12 14.5C9.24 14.5 7 12.26 7 9.5V4.25Z"
            fill={activeColor}
          />
          <Path d="M7 5.5H4.8C4.36 5.5 4 5.86 4 6.3V7.6C4 9.35 5.25 10.8 6.95 11.1" stroke={activeColor} strokeWidth={2} strokeLinecap="round" />
          <Path d="M17 5.5H19.2C19.64 5.5 20 5.86 20 6.3V7.6C20 9.35 18.75 10.8 17.05 11.1" stroke={activeColor} strokeWidth={2} strokeLinecap="round" />
          <Path d="M12 14.5V18M8.5 20.25H15.5" stroke={activeColor} strokeWidth={2} strokeLinecap="round" />
        </Svg>
      </View>
    </View>
  )
);

const NavTabItem: React.FC<{
  tabId: MainTabId;
  active: boolean;
  label: string;
  activeFg: string;
  inactiveFg: string;
  navBg: string;
  accent: string;
  border: string;
  avatar: AvatarConfig;
  hasUnjoinedLeague: boolean;
  onPress: () => void;
}> = ({
  tabId,
  active,
  label,
  activeFg,
  inactiveFg,
  navBg,
  accent,
  border,
  avatar,
  hasUnjoinedLeague,
  onPress,
}) => {
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: active }}
      accessibilityLabel={label}
      onPress={onPress}
      onPressIn={() => {
        scale.value = withTiming(0.9, { duration: 80 });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, { damping: 14, stiffness: 320 });
      }}
      style={styles.tabButton}
    >
      <Animated.View style={[styles.tabInner, animStyle]}>
        {tabId === 'home' && (
          <NavHomeIcon active={active} activeColor={activeFg} inactiveColor={inactiveFg} />
        )}
        {tabId === 'learn' && (
          <NavLearnIcon active={active} activeColor={activeFg} inactiveColor={inactiveFg} />
        )}
        {tabId === 'league' && (
          <View style={styles.iconWrap}>
            <NavLeagueIcon active={active} activeColor={activeFg} inactiveColor={inactiveFg} />
            {hasUnjoinedLeague && !active && (
              <View
                style={[
                  styles.unjoinedDot,
                  { backgroundColor: accent, borderColor: navBg },
                ]}
              />
            )}
          </View>
        )}
        {tabId === 'profile' && (
          <View
            style={[
              styles.avatarRing,
              {
                borderColor: active ? activeFg : border,
                borderWidth: active ? 2 : 1.5,
              },
            ]}
          >
            <UserAvatar config={avatar} size={28} shape="circle" hideRing />
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
};

/**
 * Exact 1:1 native port of `../src/components/BottomNavBar.tsx`:
 * - Clean 1px tonal border + whisper-soft shadow (elevation 2 max on Light themes — zero black smudge)
 * - Dual-layer SVG icons stay permanently mounted at zIndex 20 above the sliding pill (`zIndex: 1`)
 *   so icons NEVER blink or disappear during tab switches
 * - Registers live native refs + onLayout rects for pixel-exact Guided Tour steps 5/6 & 6/6
 */
export const BottomTabBar: React.FC<BottomTabBarProps> = React.memo(
  ({
    activeTab,
    onSelectTab,
    labels,
    avatar,
    hasUnjoinedLeague = false,
    hapticsEnabled,
    animationsEnabled = true,
    onMeasureNavRects,
    onRegisterTourTarget,
  }) => {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();
    const isLight = theme.brightness === 'light';

    const hostLayoutRef = useRef<{ x: number; y: number } | null>(null);
    const pillLayoutRef = useRef<{ x: number; y: number; width: number; height: number } | null>(null);
    const accountLayoutRef = useRef<{ x: number; y: number; width: number; height: number } | null>(null);

    const emitRects = () => {
      if (!onMeasureNavRects || !hostLayoutRef.current || !pillLayoutRef.current) return;
      const hx = hostLayoutRef.current.x;
      const hy = hostLayoutRef.current.y;
      const p = pillLayoutRef.current;
      const navPill = {
        left: hx + p.x,
        top: hy + p.y,
        width: p.width,
        height: p.height,
      };
      const acc = accountLayoutRef.current;
      const accountTab = acc
        ? {
            left: navPill.left + PILL_PAD_H + acc.x,
            top: navPill.top + 7 + acc.y,
            width: acc.width,
            height: acc.height,
          }
        : null;
      onMeasureNavRects({ navPill, accountTab });
    };

    const handleHostLayout = (e: LayoutChangeEvent) => {
      hostLayoutRef.current = { x: e.nativeEvent.layout.x, y: e.nativeEvent.layout.y };
      emitRects();
    };

    const handlePillLayout = (e: LayoutChangeEvent) => {
      const { x, y, width, height } = e.nativeEvent.layout;
      pillLayoutRef.current = { x, y, width, height };
      emitRects();
    };

    const handleAccountLayout = (e: LayoutChangeEvent) => {
      const { x, y, width, height } = e.nativeEvent.layout;
      accountLayoutRef.current = { x, y, width, height };
      emitRects();
    };

    const activeIdx = TAB_ORDER.indexOf(activeTab);
    const pillX = useSharedValue(activeIdx * (TAB_WIDTH + TAB_GAP));

    useEffect(() => {
      const targetX = activeIdx * (TAB_WIDTH + TAB_GAP);
      if (animationsEnabled) {
        pillX.value = withSpring(targetX, { damping: 22, stiffness: 260, mass: 0.8 });
      } else {
        pillX.value = targetX;
      }
    }, [activeIdx, animationsEnabled, pillX]);

    const indicatorStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: pillX.value }],
    }));

    const navBg = isLight ? '#FFFFFF' : theme.surfaceElevated;
    const activePillBg = isLight ? theme.accent : theme.accentSoft;
    const activeFg = isLight ? theme.onAccent : theme.accent;
    const inactiveFg = theme.textMuted;

    return (
      <View
        onLayout={handleHostLayout}
        pointerEvents="box-none"
        style={[
          styles.floatingHost,
          { paddingBottom: Math.max(insets.bottom, 12) },
        ]}
      >
        <View
          ref={(el) => onRegisterTourTarget?.('tour-bottom-nav', el)}
          collapsable={false}
          onLayout={handlePillLayout}
          style={[
            styles.pillBar,
            {
              backgroundColor: navBg,
              borderColor: theme.border,
              elevation: isLight ? 2 : 3,
              shadowOpacity: isLight ? 0.06 : 0.16,
            },
          ]}
        >
          <Animated.View
            pointerEvents="none"
            style={[
              styles.slidingPill,
              indicatorStyle,
              { backgroundColor: activePillBg },
            ]}
          />

          <View style={styles.tabsRow}>
            {TAB_ORDER.map((tabId) => {
              const active = activeTab === tabId;
              const item = (
                <NavTabItem
                  key={tabId}
                  tabId={tabId}
                  active={active}
                  label={labels[tabId]}
                  activeFg={activeFg}
                  inactiveFg={inactiveFg}
                  navBg={navBg}
                  accent={theme.accent}
                  border={theme.border}
                  avatar={avatar}
                  hasUnjoinedLeague={hasUnjoinedLeague}
                  onPress={() => {
                    if (tabId !== activeTab) {
                      void triggerNativeHaptic('selection', hapticsEnabled);
                      onSelectTab(tabId);
                    }
                  }}
                />
              );
              if (tabId === 'profile') {
                return (
                  <View
                    key={tabId}
                    ref={(el) => onRegisterTourTarget?.('tour-nav-account', el)}
                    collapsable={false}
                    onLayout={handleAccountLayout}
                    style={styles.tabSlotWrapper}
                  >
                    {item}
                  </View>
                );
              }
              return item;
            })}
          </View>
        </View>
      </View>
    );
  }
);

const styles = StyleSheet.create({
  floatingHost: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    zIndex: 30,
  },
  pillBar: {
    position: 'relative',
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: PILL_PAD_H,
    paddingVertical: 7,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
  },
  slidingPill: {
    position: 'absolute',
    left: PILL_PAD_H,
    top: 7,
    width: TAB_WIDTH,
    height: 44,
    borderRadius: 999,
    zIndex: 1,
    elevation: 0,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: TAB_GAP,
    zIndex: 20,
    elevation: 0,
  },
  tabSlotWrapper: {
    width: TAB_WIDTH,
    height: 44,
    zIndex: 20,
  },
  tabButton: {
    width: TAB_WIDTH,
    height: 44,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
  },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 21,
  },
  svgStack: {
    width: 22,
    height: 22,
    position: 'relative',
  },
  svgLayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unjoinedDot: {
    position: 'absolute',
    top: -2,
    right: -4,
    width: 9,
    height: 9,
    borderRadius: 5,
    borderWidth: 2,
  },
  avatarRing: {
    width: 31,
    height: 31,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
