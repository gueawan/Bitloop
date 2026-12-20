import React from 'react';
import Svg, { Circle, Line, Path, Polygon, Polyline } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { AchievementId } from '../utils/leagueEngine';

interface AchievementBadgeIconProps {
  id: AchievementId;
  unlocked: boolean;
  size?: number;
}

/**
 * Exact 1:1 native SVG port of `AchievementIcon` from `../src/screens/AccountScreen.tsx`
 * covering all 19 mission badges with exact locked/unlocked accent & warning color mapping.
 */
export const AchievementBadgeIcon: React.FC<AchievementBadgeIconProps> = React.memo(
  ({ id, unlocked, size = 20 }) => {
    const { theme } = useTheme();
    const color = unlocked ? theme.accent : theme.textMuted;
    const warm = unlocked ? theme.warning : color;

    switch (id) {
      case 'first_step':
        // Award
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="8.5" r="5.5" stroke={color} strokeWidth={2} />
            <Path
              d="M8.5 13.5L7 21L12 18.5L17 21L15.5 13.5"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        );

      case 'streak_5':
      case 'streak_7':
      case 'streak_30':
        // Flame
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 2.5C12 2.5 17 7 17 12.5C17 16.5 14.5 19.5 12 20.5C9.5 19.5 7 16.5 7 12.5C7 10.6 7.8 8.8 8.8 7.5C8.8 9.2 9.9 10.3 11 10.3C10.5 8 10.9 5 12 2.5Z"
              stroke={warm}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        );

      case 'flawless_5':
        // ShieldCheck
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 3L4.5 6.2V11.8C4.5 16.4 7.7 20.2 12 21.5C16.3 20.2 19.5 16.4 19.5 11.8V6.2L12 3Z"
              stroke={color}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <Polyline
              points="9 12.2 11.2 14.4 15.4 10.2"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        );

      case 'code_sniper_15':
        // Crosshair
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="8" stroke={color} strokeWidth={2} />
            <Line x1="22" y1="12" x2="18" y2="12" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="6" y1="12" x2="2" y2="12" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="12" y1="6" x2="12" y2="2" stroke={color} strokeWidth={2} strokeLinecap="round" />
            <Line x1="12" y1="22" x2="12" y2="18" stroke={color} strokeWidth={2} strokeLinecap="round" />
          </Svg>
        );

      case 'no_clue_10':
        // Sparkles
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 3L13.9 8.6L19.5 10.5L13.9 12.4L12 18L10.1 12.4L4.5 10.5L10.1 8.6L12 3Z"
              stroke={color}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <Path d="M19 3V6M17.5 4.5H20.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
            <Path d="M5 17V20M3.5 18.5H6.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
          </Svg>
        );

      case 'combo_15':
        // Zap
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Polygon
              points="13 2 4 14 11.5 14 10.5 22 20 10 12.5 10 13 2"
              stroke={warm}
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </Svg>
        );

      case 'stars_15':
      case 'stars_50':
      case 'stars_150':
        // Star (filled when unlocked)
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Polygon
              points="12 2.8 14.9 8.7 21.4 9.6 16.7 14.2 17.8 20.6 12 17.6 6.2 20.6 7.3 14.2 2.6 9.6 9.1 8.7 12 2.8"
              fill={warm}
              fillOpacity={unlocked ? 1 : 0}
              stroke={warm}
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </Svg>
        );

      case 'unit_master':
        // Crown
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path
              d="M3.5 17.5L5.2 7.5L9.8 11.5L12 5.5L14.2 11.5L18.8 7.5L20.5 17.5H3.5Z"
              stroke={warm}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <Line x1="4" y1="20.2" x2="20" y2="20.2" stroke={warm} strokeWidth={2} strokeLinecap="round" />
          </Svg>
        );

      case 'section_conqueror':
        // Layers
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Polygon points="12 3 3 7.5 12 12 21 7.5 12 3" stroke={color} strokeWidth={2} strokeLinejoin="round" />
            <Polyline points="3 12 12 16.5 21 12" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            <Polyline points="3 16.5 12 21 21 16.5" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        );

      case 'final_exam_grad':
        // GraduationCap
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Polygon points="12 4 2.5 9 12 14 21.5 9 12 4" stroke={warm} strokeWidth={2} strokeLinejoin="round" />
            <Path d="M6.5 11.4V16.2C6.5 17.8 9 19.2 12 19.2C15 19.2 17.5 17.8 17.5 16.2V11.4" stroke={warm} strokeWidth={2} strokeLinecap="round" />
            <Line x1="21" y1="9.5" x2="21" y2="15.5" stroke={warm} strokeWidth={2} strokeLinecap="round" />
          </Svg>
        );

      case 'polyglot_3':
        // Compass
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={2} />
            <Polygon
              points="15.6 8.4 13.7 13.7 8.4 15.6 10.3 10.3 15.6 8.4"
              stroke={color}
              strokeWidth={1.8}
              strokeLinejoin="round"
            />
          </Svg>
        );

      case 'polyglot_all_8':
        // Globe
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={2} />
            <Path d="M3.5 12H20.5" stroke={color} strokeWidth={1.8} />
            <Path d="M12 3C14.5 5.6 15.8 8.7 15.8 12C15.8 15.3 14.5 18.4 12 21C9.5 18.4 8.2 15.3 8.2 12C8.2 8.7 9.5 5.6 12 3Z" stroke={color} strokeWidth={1.8} />
          </Svg>
        );

      case 'daily_goal_7':
        // Target
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Circle cx="12" cy="12" r="9" stroke={color} strokeWidth={2} />
            <Circle cx="12" cy="12" r="5" stroke={color} strokeWidth={2} />
            <Circle cx="12" cy="12" r="1.6" fill={color} />
          </Svg>
        );

      case 'syntax_explorer_20':
        // BookOpen
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Path
              d="M12 6.5C12 5 10.6 4 9 4H4.5C3.95 4 3.5 4.45 3.5 5V17.5C3.5 18.05 3.95 18.5 4.5 18.5H9.2C10.7 18.5 12 19.6 12 21"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Path
              d="M12 6.5C12 5 13.4 4 15 4H19.5C20.05 4 20.5 4.45 20.5 5V17.5C20.5 18.05 20.05 18.5 19.5 18.5H14.8C13.3 18.5 12 19.6 12 21V6.5Z"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        );

      case 'sandbox_architect_15':
        // Terminal
        return (
          <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
            <Polyline points="4.5 17 10 11.5 4.5 6" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
            <Line x1="12" y1="18.5" x2="19.5" y2="18.5" stroke={color} strokeWidth={2.2} strokeLinecap="round" />
          </Svg>
        );
    }
  }
);
