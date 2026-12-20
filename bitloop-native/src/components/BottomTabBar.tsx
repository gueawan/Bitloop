import React, { useRef, useState } from 'react';
import { LayoutChangeEvent, Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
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
  activeTabIndexSv: SharedValue<number>;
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
const DEFAULT_ROW_WIDTH = 248;
const PILL_PAD_H = 7;

const NavHomeIcon: React.FC<{ active: boolean; color: string }> = React.memo(
  ({ active, color }) => (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 10.8L11.25 4.65C11.68 4.28 12.32 4.28 12.75 4.65L20 10.8V19C20 19.83 19.33 20.5 18.5 20.5H14.75V15.25C14.75 14.42 14.08 13.75 13.25 13.75H10.75C9.92 13.75 9.25 14.42 9.25 15.25V20.5H5.5C4.67 20.5 4 19.83 4 19V10.8Z"
        fill={color}
        fillOpacity={active ? 1 : 0}
        stroke={color}
        strokeWidth={active ? 1.6 : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
);

const NavLearnIcon: React.FC<{ active: boolean; color: string }> = React.memo(
  ({ active, color }) => (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 6.8C12 5.25 10.75 4 9.2 4H4.8C4.08 4 3.5 4.58 3.5 5.3V17.2C3.5 17.92 4.08 18.5 4.8 18.5H9.4C10.84 18.5 12 19.66 12 21.1V6.8Z"
        fill={color}
        fillOpacity={active ? 1 : 0}
        stroke={color}
        strokeWidth={active ? 1.5 : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M12 6.8C12 5.25 13.25 4 14.8 4H19.2C19.92 4 20.5 4.58 20.5 5.3V17.2C20.5 17.92 19.92 18.5 19.2 18.5H14.6C13.16 18.5 12 19.66 12 21.1V6.8Z"
        fill={color}
        fillOpacity={active ? 0.82 : 0}
        stroke={color}
        strokeWidth={active ? 1.5 : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  )
);

const NavLeagueIcon: React.FC<{ active: boolean; color: string }> = React.memo(
  ({ active, color }) => (
    <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
      <Path
        d="M7.5 4.25H16.5V9.25C16.5 11.74 14.49 13.75 12 13.75C9.51 13.75 7.5 11.74 7.5 9.25V4.25Z"
        fill={color}
        fillOpacity={active ? 1 : 0}
        stroke={color}
        strokeWidth={active ? 1.6 : 2}
        strokeLinejoin="round"
      />
      <Path d="M7.5 5.75H5C4.45 5.75 4 6.2 4 6.75V7.75C4 9.48 5.28 10.9 6.96 11.15" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path d="M16.5 5.75H19C19.55 5.75 20 6.2 20 6.75V7.75C20 9.48 18.72 10.9 17.04 11.15" stroke={color} strokeWidth={2} strokeLinecap="round" />
      <Path d="M12 13.75V17.75M8.5 20.25H15.5" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  )
);

const NavTabItem: React.FC<{
  tabId: MainTabId;
  active: boolean;
  label: string;
  fgColor: string;
  navBg: string;
  accent: string;
  border: string;
  avatar: AvatarConfig;
  hasUnjoinedLeague: boolean;
  onPress: () => void;
}> = React.memo(
  ({
    tabId,
    active,
    label,
    fgColor,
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
        hitSlop={10}
        onPress={onPress}
        onPressIn={() => {
          scale.value = withTiming(0.92, { duration: 65 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 16, stiffness: 360 });
        }}
        style={styles.tabButton}
      >
        <Animated.View style={[styles.tabInner, animStyle]}>
          {tabId === 'home' && <NavHomeIcon active={active} color={fgColor} />}
          {tabId === 'learn' && <NavLearnIcon active={active} color={fgColor} />}
          {tabId === 'league' && (
            <View style={styles.iconWrap}>
              <NavLeagueIcon active={active} color={fgColor} />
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
                  borderColor: active ? fgColor : border,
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
  }
);

/**
 * Zero-desync, zero-overlap Floating Pill Bottom Nav:
 * - Active pill `translateX` is derived strictly from the exact same `activeTabIndexSv`
 *   shared value that switches tabs on the UI thread (`200ms`, `Easing.out(Easing.cubic)`),
 *   so the pill can NEVER desync from the active screen.
 * - `slidingPill` renders FIRST (`zIndex: 1, elevation: 0, pointerEvents="none"`).
 * - `tabsRow` renders SECOND inside an `<Animated.View>` wrapper (`zIndex: 20, elevation: 0`)
 *   so Android hardware display-list ordering NEVER paints the green pill over an icon.
 */
export const BottomTabBar: React.FC<BottomTabBarProps> = React.memo(
  ({
    activeTab,
    activeTabIndexSv,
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

    const [rowWidth, setRowWidth] = useState(DEFAULT_ROW_WIDTH);
    const slotWidth = rowWidth / 4;
    const slotWidthSv = useSharedValue(slotWidth);
    const animOnSv = useSharedValue(animationsEnabled);
    animOnSv.value = animationsEnabled;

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

    const handleTabsRowLayout = (e: LayoutChangeEvent) => {
      const w = e.nativeEvent.layout.width;
      if (w > 40 && Math.abs(w - rowWidth) > 0.5) {
        setRowWidth(w);
        slotWidthSv.value = w / 4;
      }
    };

    const handleAccountLayout = (e: LayoutChangeEvent) => {
      const { x, y, width, height } = e.nativeEvent.layout;
      accountLayoutRef.current = { x, y, width, height };
      emitRects();
    };

    // Derived directly from `activeTabIndexSv` on the UI thread (0ms sync, impossible to desync)
    const pillX = useDerivedValue(() => {
      const target = activeTabIndexSv.value * slotWidthSv.value;
      if (!animOnSv.value) return target;
      return withTiming(target, {
        duration: 200,
        easing: Easing.out(Easing.cubic),
      });
    });

    const indicatorStyle = useAnimatedStyle(() => ({
      width: slotWidthSv.value,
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
              elevation: 0,
              shadowOpacity: Platform.OS === 'ios' ? (isLight ? 0.06 : 0.16) : 0,
            },
          ]}
        >
          {/* Layer 1 (FIRST in JSX): sliding pill strictly behind all icons */}
          <Animated.View
            pointerEvents="none"
            style={[
              styles.slidingPill,
              indicatorStyle,
              { backgroundColor: activePillBg },
            ]}
          />

          {/* Layer 2 (AFTER sliding pill, Animated.View at zIndex 20, elevation 0): icons always on top */}
          <Animated.View
            collapsable={false}
            onLayout={handleTabsRowLayout}
            style={styles.tabsRow}
          >
            {TAB_ORDER.map((tabId) => {
              const active = activeTab === tabId;
              const item = (
                <NavTabItem
                  key={tabId}
                  tabId={tabId}
                  active={active}
                  label={labels[tabId]}
                  fgColor={active ? activeFg : inactiveFg}
                  navBg={navBg}
                  accent={theme.accent}
                  border={theme.border}
                  avatar={avatar}
                  hasUnjoinedLeague={hasUnjoinedLeague}
                  onPress={() => {
                    if (tabId !== activeTab) {
                      onSelectTab(tabId);
                      if (hapticsEnabled) {
                        queueMicrotask(() => {
                          void triggerNativeHaptic('selection', true);
                        });
                      }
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
          </Animated.View>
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
    elevation: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 8,
  },
  slidingPill: {
    position: 'absolute',
    left: PILL_PAD_H,
    top: 7,
    height: 44,
    borderRadius: 999,
    zIndex: 1,
    elevation: 0,
  },
  tabsRow: {
    width: DEFAULT_ROW_WIDTH,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    zIndex: 20,
    elevation: 0,
    transform: [{ translateY: 0 }],
  },
  tabSlotWrapper: {
    flex: 1,
    height: 44,
    zIndex: 20,
    elevation: 0,
  },
  tabButton: {
    flex: 1,
    height: 44,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 20,
    elevation: 0,
  },
  tabInner: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 21,
    elevation: 0,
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
