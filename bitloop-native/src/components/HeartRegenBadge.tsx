import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import {
  formatCountdownMMSS,
  getRemainingHeartRegenMs,
  MAX_HEARTS,
} from '../utils/lessonEngine';
import { AppText } from './AppText';
import { HeartIcon } from './Icons';

interface HeartRegenBadgeProps {
  hearts: number;
  maxHearts?: number;
  lastHeartRegenAt?: number | null;
  onTickRegen?: () => void;
}

/**
 * Isolated 1-second leaf timer component so heart countdown ticks
 * never re-render parent screens.
 */
export const HeartRegenBadge: React.FC<HeartRegenBadgeProps> = React.memo(
  ({ hearts, maxHearts = MAX_HEARTS, lastHeartRegenAt, onTickRegen }) => {
    const { theme } = useTheme();
    const [remainingMs, setRemainingMs] = useState<number>(() =>
      getRemainingHeartRegenMs(hearts, maxHearts, lastHeartRegenAt, Date.now())
    );

    useEffect(() => {
      if (hearts >= maxHearts) {
        setRemainingMs(0);
        return;
      }
      const update = () => {
        const ms = getRemainingHeartRegenMs(hearts, maxHearts, lastHeartRegenAt, Date.now());
        setRemainingMs(ms);
        if (ms <= 0) {
          onTickRegen?.();
        }
      };
      update();
      const id = setInterval(update, 1000);
      return () => clearInterval(id);
    }, [hearts, maxHearts, lastHeartRegenAt, onTickRegen]);

    return (
      <View
        style={[
          styles.pill,
          {
            backgroundColor: hearts <= 1 ? theme.errorBg : theme.surfaceElevated,
            borderColor: hearts <= 1 ? theme.errorBorder : theme.border,
          },
        ]}
      >
        <HeartIcon
          size={15}
          color={hearts > 0 ? theme.error : theme.textMuted}
          filled={hearts > 0}
        />
        <AppText weight="extraBold" tabular style={[styles.countText, { color: theme.text }]}>
          {hearts}/{maxHearts}
        </AppText>
        {hearts < maxHearts && remainingMs > 0 && (
          <AppText mono weight="semiBold" tabular style={[styles.timerText, { color: theme.textMuted }]}>
            {formatCountdownMMSS(remainingMs)}
          </AppText>
        )}
      </View>
    );
  }
);

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  countText: {
    fontSize: 12,
  },
  timerText: {
    fontSize: 11,
  },
});
