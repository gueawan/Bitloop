import React, { useId } from 'react';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { AvatarConfig } from '../models/types';
import { clampAvatarConfig } from '../utils/leagueEngine';

export const AVATAR_BG_PALETTE = [
  { id: 'rose', fill: '#3B252C', ring: '#FF8FA3' },
  { id: 'slate', fill: '#1F2C3D', ring: '#7DD3FC' },
  { id: 'mint', fill: '#1B3127', ring: '#6EE7B7' },
  { id: 'amber', fill: '#362A1B', ring: '#FCD34D' },
  { id: 'violet', fill: '#2B233D', ring: '#C4B5FD' },
  { id: 'coral', fill: '#3B2321', ring: '#FDA4AF' },
  { id: 'teal', fill: '#163336', ring: '#5EEAD4' },
  { id: 'indigo', fill: '#202546', ring: '#818CF8' },
] as const;

export const AVATAR_SKIN_PALETTE = [
  '#FDE2CB',
  '#F4CAA4',
  '#DDA77B',
  '#B67C56',
  '#8B573C',
  '#5E3927',
] as const;

export const AVATAR_HAIR_COLOR_PALETTE = [
  { id: 'black', fill: '#231C22', highlight: '#423640' },
  { id: 'dark_brown', fill: '#4A2E20', highlight: '#6D4633' },
  { id: 'light_brown', fill: '#7E5233', highlight: '#A36F4A' },
  { id: 'blonde', fill: '#D8A959', highlight: '#EECA89' },
  { id: 'gray', fill: '#7C8594', highlight: '#A4AEBD' },
  { id: 'navy', fill: '#243A6B', highlight: '#3E5EA3' },
  { id: 'pastel_pink', fill: '#E38BA7', highlight: '#F6B6CB' },
] as const;

export const AVATAR_SHIRT_PALETTE = [
  '#FF8FA3',
  '#60A5FA',
  '#34D399',
  '#FBBF24',
  '#A78BFA',
  '#FB7185',
  '#2DD4BF',
  '#818CF8',
] as const;

export const AVATAR_FEMALE_SHIRT_PALETTE = [
  '#F9A8D4',
  '#93C5FD',
  '#6EE7B7',
  '#FDE68A',
  '#C4B5FD',
  '#FDA4AF',
  '#5EEAD4',
  '#A5B4FC',
] as const;

interface UserAvatarProps {
  config: AvatarConfig;
  size?: number;
  shape?: 'squircle' | 'circle';
  hideRing?: boolean;
}

/**
 * Exact 1:1 native port of `../src/components/UserAvatar.tsx`
 * (2-gender studio SVG avatar with 8 hair/headwear styles, 8 accessories,
 * 6 expressions, 4 outfits, 6 skin tones, 8 bg rings, 8 shirt colors).
 */
export const UserAvatar: React.FC<UserAvatarProps> = React.memo(
  ({ config, size = 56, shape = 'squircle', hideRing = false }) => {
    const uid = useId().replace(/:/g, '');
    const safe = clampAvatarConfig(config);
    const bg = AVATAR_BG_PALETTE[safe.bgIndex] ?? AVATAR_BG_PALETTE[0];
    const skin = AVATAR_SKIN_PALETTE[safe.skinIndex] ?? AVATAR_SKIN_PALETTE[1];
    const hairPalette =
      AVATAR_HAIR_COLOR_PALETTE[safe.hairColor] ?? AVATAR_HAIR_COLOR_PALETTE[0];
    const shirtPalette =
      safe.gender === 'female' ? AVATAR_FEMALE_SHIRT_PALETTE : AVATAR_SHIRT_PALETTE;
    const shirt = shirtPalette[safe.shirtIndex] ?? shirtPalette[0];

    const hairFill = hairPalette.fill;
    const hairHi = hairPalette.highlight;
    const isFemale = safe.gender === 'female';
    const isHijab = isFemale && safe.hairStyle === 5;
    const isHoodieHead = !isFemale && safe.hairStyle === 7;
    const isHoodieOutfit = safe.outfitStyle === 1 || isHoodieHead;
    const isCircle = shape === 'circle';
    const clipId = `avatar-clip-${uid}`;

    return (
      <Svg width={size} height={size} viewBox="0 0 80 80" fill="none">
        <Defs>
          <ClipPath id={clipId}>
            {isCircle ? (
              <Circle cx="40" cy="40" r="39" />
            ) : (
              <Rect x="2" y="2" width="76" height="76" rx="24" />
            )}
          </ClipPath>
        </Defs>

        {isCircle ? (
          <Circle
            cx="40"
            cy="40"
            r="39"
            fill={bg.fill}
            stroke={hideRing ? 'none' : bg.ring}
            strokeWidth={hideRing ? 0 : 2.5}
          />
        ) : (
          <Rect
            x="2"
            y="2"
            width="76"
            height="76"
            rx="24"
            fill={bg.fill}
            stroke={hideRing ? 'none' : bg.ring}
            strokeWidth={hideRing ? 0 : 2.5}
          />
        )}

        <G clipPath={`url(#${clipId})`}>
          <Circle cx="40" cy="68" r="28" fill={bg.ring} fillOpacity={0.14} />

          {/* Back hair / headwear silhouettes */}
          {isFemale && safe.hairStyle === 0 && (
            <Path
              d="M19 34C19 19 28 13 40 13C52 13 61 19 61 34V51C61 55 58 57 54 57H26C22 57 19 55 19 51V34Z"
              fill={hairFill}
            />
          )}
          {isFemale && safe.hairStyle === 1 && (
            <Path
              d="M17 34C17 18 27 12 40 12C53 12 63 18 63 34V68C63 73 58 76 53 76H27C22 76 17 73 17 68V34Z"
              fill={hairFill}
            />
          )}
          {isFemale && safe.hairStyle === 2 && (
            <Path
              d="M18 35C18 19 28 13 40 13C52 13 62 19 62 35C64 46 59 57 55 62H25C21 57 16 46 18 35Z"
              fill={hairFill}
            />
          )}
          {isFemale && safe.hairStyle === 3 && (
            <G>
              <Circle cx="56" cy="24" r="10" fill={hairFill} />
              <Path d="M58 22C66 26 67 42 61 52C56 46 54 35 55 24Z" fill={hairFill} />
              <Circle cx="52" cy="23" r="3" fill={shirt} />
            </G>
          )}
          {isFemale && safe.hairStyle === 4 && (
            <G fill={hairFill}>
              <Path d="M20 33C20 19 29 13 40 13C51 13 60 19 60 33V44H20V33Z" />
              <Circle cx="22" cy="48" r="5" />
              <Circle cx="21" cy="56" r="4.5" />
              <Circle cx="22" cy="63" r="3.8" />
              <Circle cx="58" cy="48" r="5" />
              <Circle cx="59" cy="56" r="4.5" />
              <Circle cx="58" cy="63" r="3.8" />
              <Rect x="19" y="65" width="6" height="2.4" rx="1.2" fill={bg.ring} />
              <Rect x="55" y="65" width="6" height="2.4" rx="1.2" fill={bg.ring} />
            </G>
          )}
          {isHijab && (
            <Path
              d="M17 35C17 17 27 11 40 11C53 11 63 17 63 35V62C63 66 59 69 54 69H26C21 69 17 66 17 62V35Z"
              fill={shirt}
            />
          )}
          {isFemale && (safe.hairStyle === 6 || safe.hairStyle === 7) && (
            <Path
              d="M18 35C18 20 28 14 40 14C52 14 62 20 62 35V57C62 61 58 63 54 63H26C22 63 18 61 18 57V35Z"
              fill={hairFill}
            />
          )}
          {isHoodieHead && (
            <Path
              d="M16 36C16 17 26 11 40 11C54 11 64 17 64 36V64H16V36Z"
              fill={shirt}
            />
          )}

          {/* Shoulders & Outfits */}
          <Path d="M14 82C14 64 25 57 40 57C55 57 66 64 66 82H14Z" fill={shirt} />

          {!isHoodieOutfit && safe.outfitStyle === 0 && (
            isFemale ? (
              <Path
                d="M32 58C35 63 45 63 48 58"
                stroke="#1A1418"
                strokeOpacity={0.28}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            ) : (
              <Path
                d="M33 58L40 65L47 58"
                stroke="#1A1418"
                strokeOpacity={0.34}
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )
          )}

          {isHoodieOutfit && (
            <G stroke="#1A1418" strokeOpacity={0.45} strokeWidth={2.1} strokeLinecap="round">
              <Path d="M29 59C33 63 47 63 51 59" fill="none" />
              <Line x1="34" y1="62" x2="34" y2="73" />
              <Line x1="46" y1="62" x2="46" y2="73" />
              <Circle cx="34" cy="74" r="1.4" fill="#1A1418" fillOpacity={0.45} stroke="none" />
              <Circle cx="46" cy="74" r="1.4" fill="#1A1418" fillOpacity={0.45} stroke="none" />
            </G>
          )}

          {!isHoodieOutfit && safe.outfitStyle === 2 && (
            <G>
              <Path d="M32 57L38 66L40 62L42 66L48 57" fill="#FFFFFF" fillOpacity={0.35} />
              <Path
                d="M32 57L38 66L40 62L42 66L48 57"
                stroke="#1A1418"
                strokeOpacity={0.32}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
              <Line x1="40" y1="62" x2="40" y2="80" stroke="#1A1418" strokeOpacity={0.24} strokeWidth={1.6} />
              <Circle cx="40" cy="69" r="1.2" fill="#1A1418" fillOpacity={0.4} />
              <Circle cx="40" cy="75" r="1.2" fill="#1A1418" fillOpacity={0.4} />
            </G>
          )}

          {!isHoodieOutfit && safe.outfitStyle === 3 && (
            <G>
              <Path d="M33 57H47L45 82H35L33 57Z" fill="#1C171A" fillOpacity={0.72} />
              <Path
                d="M31 58L35 82M49 58L45 82"
                stroke="#FFFFFF"
                strokeOpacity={0.35}
                strokeWidth={1.7}
                strokeLinecap="round"
              />
            </G>
          )}

          {!isHijab && <Rect x="34" y="48" width="12" height="12" rx="5" fill={skin} />}

          {isHijab && (
            <Path
              d="M21 53C27 61 53 61 59 53L63 72C53 76 27 76 17 72L21 53Z"
              fill={shirt}
              stroke="#1A1418"
              strokeOpacity={0.16}
              strokeWidth={1.5}
            />
          )}

          {!isHijab && !isHoodieHead && (
            <>
              <Circle cx="22" cy="37" r="4" fill={skin} />
              <Circle cx="58" cy="37" r="4" fill={skin} />
            </>
          )}

          <Rect x="23.5" y="19.5" width="33" height="33.5" rx="16" fill={skin} />

          {isFemale && (
            <>
              <Ellipse cx="29.5" cy="41" rx="3.2" ry="1.8" fill="#F472B6" fillOpacity={0.34} />
              <Ellipse cx="50.5" cy="41" rx="3.2" ry="1.8" fill="#F472B6" fillOpacity={0.34} />
            </>
          )}

          {/* Expressions 0..5 */}
          {safe.expression === 0 && (
            <>
              <Circle cx="33.5" cy="36" r="2.4" fill="#1C171A" />
              <Circle cx="46.5" cy="36" r="2.4" fill="#1C171A" />
              <Circle cx="34.2" cy="35.2" r="0.85" fill="#FFFFFF" />
              <Circle cx="47.2" cy="35.2" r="0.85" fill="#FFFFFF" />
              <Path d="M35.5 43.5C37 45.6 43 45.6 44.5 43.5" stroke="#1C171A" strokeWidth={2.1} strokeLinecap="round" />
            </>
          )}
          {safe.expression === 1 && (
            <>
              <Path d="M30.5 36.5C31.8 34 35.2 34 36.5 36.5" stroke="#1C171A" strokeWidth={2.2} strokeLinecap="round" />
              <Path d="M43.5 36.5C44.8 34 48.2 34 49.5 36.5" stroke="#1C171A" strokeWidth={2.2} strokeLinecap="round" />
              <Path d="M34.5 42.8C36.3 46.8 43.7 46.8 45.5 42.8Z" fill="#1C171A" stroke="#1C171A" strokeWidth={1.2} strokeLinejoin="round" />
              <Path d="M37.5 45.3C39 46.2 41 46.2 42.5 45.3" stroke="#FF8FA3" strokeWidth={1.3} strokeLinecap="round" />
            </>
          )}
          {safe.expression === 2 && (
            <>
              <Path d="M30.5 35.8H36.5" stroke="#1C171A" strokeWidth={2.2} strokeLinecap="round" />
              <Path d="M43.5 35.8H49.5" stroke="#1C171A" strokeWidth={2.2} strokeLinecap="round" />
              <Circle cx="33.5" cy="37" r="1.4" fill="#1C171A" />
              <Circle cx="46.5" cy="37" r="1.4" fill="#1C171A" />
              <Path d="M36.5 44C38.5 44.8 41.5 44.8 43.5 44" stroke="#1C171A" strokeWidth={2} strokeLinecap="round" />
            </>
          )}
          {safe.expression === 3 && (
            <>
              <Line x1="30.5" y1="32.2" x2="36.2" y2="31.5" stroke="#1C171A" strokeWidth={1.7} strokeLinecap="round" />
              <Line x1="43.8" y1="31.5" x2="49.5" y2="30.2" stroke="#1C171A" strokeWidth={1.7} strokeLinecap="round" />
              <Circle cx="33.5" cy="36" r="2.3" fill="#1C171A" />
              <Circle cx="46.5" cy="36" r="2.3" fill="#1C171A" />
              <Circle cx="34.2" cy="35.3" r="0.8" fill="#FFFFFF" />
              <Circle cx="47.2" cy="35.3" r="0.8" fill="#FFFFFF" />
              <Path d="M36 44.2C39 45 43 44.5 45 42.4" stroke="#1C171A" strokeWidth={2.1} strokeLinecap="round" />
            </>
          )}
          {safe.expression === 4 && (
            <>
              <Circle cx="33.5" cy="36" r="2.4" fill="#1C171A" />
              <Circle cx="34.2" cy="35.2" r="0.85" fill="#FFFFFF" />
              <Path d="M43.5 36.2C45 34.2 48 34.2 49.5 36.2" stroke="#1C171A" strokeWidth={2.2} strokeLinecap="round" />
              <Path d="M35.5 43.5C37.2 45.7 42.8 45.7 44.5 43.5" stroke="#1C171A" strokeWidth={2.1} strokeLinecap="round" />
            </>
          )}
          {safe.expression === 5 && (
            <>
              <Line x1="30.2" y1="31.2" x2="36.5" y2="32.6" stroke="#1C171A" strokeWidth={1.9} strokeLinecap="round" />
              <Line x1="49.8" y1="31.2" x2="43.5" y2="32.6" stroke="#1C171A" strokeWidth={1.9} strokeLinecap="round" />
              <Circle cx="33.5" cy="36.2" r="2.3" fill="#1C171A" />
              <Circle cx="46.5" cy="36.2" r="2.3" fill="#1C171A" />
              <Circle cx="34.1" cy="35.5" r="0.8" fill="#FFFFFF" />
              <Circle cx="47.1" cy="35.5" r="0.8" fill="#FFFFFF" />
              <Line x1="36.5" y1="44.2" x2="43.5" y2="44.2" stroke="#1C171A" strokeWidth={2.1} strokeLinecap="round" />
            </>
          )}

          {isFemale && safe.expression !== 1 && safe.expression !== 2 && (
            <G stroke="#1C171A" strokeWidth={1.4} strokeLinecap="round">
              <Line x1="30.6" y1="34.5" x2="29.4" y2="33.4" />
              {safe.expression !== 4 && <Line x1="49.4" y1="34.5" x2="50.6" y2="33.4" />}
            </G>
          )}

          {/* Male Hair 0..7 */}
          {!isFemale && safe.hairStyle === 0 && (
            <Path d="M23 31C23 21 30 16 40 16C50 16 57 21 57 31C53 26 47 24 40 24C33 24 27 26 23 31Z" fill={hairFill} />
          )}
          {!isFemale && safe.hairStyle === 1 && (
            <G>
              <Path d="M24 29C24 20 31 15 40 15C49 15 56 20 56 29C52 25 46 23 40 23C34 23 28 25 24 29Z" fill={hairFill} />
              <Path d="M30 20C34 17 44 17 49 20" stroke={hairHi} strokeWidth={2.2} strokeLinecap="round" />
            </G>
          )}
          {!isFemale && safe.hairStyle === 2 && (
            <Path d="M22 31L25 18L33 23L40 13L47 23L55 18L58 31C52 26 46 24 40 24C34 24 28 26 22 31Z" fill={hairFill} />
          )}
          {!isFemale && safe.hairStyle === 3 && (
            <Path d="M22 32C22 19 30 15 40 15C50 15 58 19 58 32C53 27 45 26 40 22C35 26 27 27 22 32Z" fill={hairFill} />
          )}
          {!isFemale && safe.hairStyle === 4 && (
            <G fill={hairFill}>
              <Circle cx="27" cy="24" r="6.2" />
              <Circle cx="34" cy="19.5" r="6.8" />
              <Circle cx="43" cy="19" r="6.8" />
              <Circle cx="51" cy="23.5" r="6.2" />
              <Circle cx="24" cy="29" r="4.2" />
              <Circle cx="55.5" cy="29" r="4.2" />
            </G>
          )}
          {!isFemale && safe.hairStyle === 5 && (
            <G>
              <Path d="M21 29C21 19 29 14 40 14C51 14 59 19 59 29H21Z" fill={bg.ring} />
              <Rect x="19" y="26" width="46" height="5" rx="2.5" fill={shirt} />
              <Circle cx="40" cy="21" r="2.4" fill={bg.fill} />
            </G>
          )}
          {!isFemale && safe.hairStyle === 6 && (
            <G>
              <Path d="M22 29C22 17 30 12 40 12C50 12 58 17 58 29H22Z" fill={shirt} />
              <Rect x="20.5" y="24.5" width="39" height="6.2" rx="3" fill={bg.ring} />
              <Line x1="30" y1="15.5" x2="30" y2="24.5" stroke="#1A1418" strokeOpacity={0.18} strokeWidth={1.5} />
              <Line x1="40" y1="13" x2="40" y2="24.5" stroke="#1A1418" strokeOpacity={0.18} strokeWidth={1.5} />
              <Line x1="50" y1="15.5" x2="50" y2="24.5" stroke="#1A1418" strokeOpacity={0.18} strokeWidth={1.5} />
            </G>
          )}
          {!isFemale && safe.hairStyle === 7 && (
            <G>
              <Path d="M24 29C25 22 32 19 40 19C48 19 55 22 56 29C51 25 45 24 40 24C35 24 29 25 24 29Z" fill={hairFill} />
              <Path d="M20 52C18 42 19 20 40 15C61 20 62 42 60 52" stroke="#1A1418" strokeOpacity={0.24} strokeWidth={2.5} strokeLinecap="round" />
            </G>
          )}

          {/* Female Hair 0..7 */}
          {isFemale && safe.hairStyle === 0 && (
            <Path d="M22 31C24 21 31 17 40 17C49 17 56 21 58 31C52 27 46 26 40 26C34 26 28 27 22 31Z" fill={hairFill} />
          )}
          {isFemale && safe.hairStyle === 1 && (
            <Path d="M21 33C22 20 30 16 40 16C50 16 58 20 59 33C53 28 45 26 40 23C35 26 27 28 21 33Z" fill={hairFill} />
          )}
          {isFemale && safe.hairStyle === 2 && (
            <Path d="M21 32C22 19 31 15 41 15C51 15 58 21 59 32C52 27 46 26 39 26C32 26 27 29 21 32Z" fill={hairFill} />
          )}
          {isFemale && safe.hairStyle === 3 && (
            <Path d="M23 31C23 20 31 16 40 16C49 16 57 20 57 31C52 26 46 24 40 24C34 24 28 26 23 31Z" fill={hairFill} />
          )}
          {isFemale && safe.hairStyle === 4 && (
            <Path d="M21 32C22 19 30 15 40 15C50 15 58 19 59 32C53 27 45 25 40 22C35 25 27 27 21 32Z" fill={hairFill} />
          )}
          {isHijab && (
            <G>
              <Path d="M22 32C23 21 31 17 40 17C49 17 57 21 58 32C53 26 47 23 40 23C33 23 27 26 22 32Z" fill={bg.fill} fillOpacity={0.88} />
              <Path d="M20 35C20 18 29 13 40 13C51 13 60 18 60 35C60 44 54 53 40 53C26 53 20 44 20 35Z" stroke={shirt} strokeWidth={4.2} />
            </G>
          )}
          {isFemale && safe.hairStyle === 6 && (
            <G>
              <Path d="M22 31C23 20 31 16 40 16C49 16 57 20 58 31C52 27 46 25 40 25C34 25 28 27 22 31Z" fill={hairFill} />
              <Path d="M22 26C28 20.5 52 20.5 58 26" stroke={bg.ring} strokeWidth={4.5} strokeLinecap="round" />
              <Circle cx="49" cy="21.5" r="3" fill={shirt} />
            </G>
          )}
          {isFemale && safe.hairStyle === 7 && (
            <G>
              <Path d="M21 29C21 19 29 14 40 14C51 14 59 19 59 29H21Z" fill={bg.ring} />
              <Rect x="19" y="26" width="46" height="5" rx="2.5" fill={shirt} />
              <Circle cx="40" cy="21" r="2.2" fill={bg.fill} />
            </G>
          )}

          {/* Accessories 1..7 */}
          {safe.accessory === 1 && (
            <G stroke="#1C171A" strokeWidth={2} fill="#FFFFFF" fillOpacity={0.2}>
              <Circle cx="33.5" cy="36" r="5.2" />
              <Circle cx="46.5" cy="36" r="5.2" />
              <Line x1="38.7" y1="36" x2="41.3" y2="36" />
            </G>
          )}
          {safe.accessory === 2 && (
            <G stroke="#1C171A" strokeWidth={2.1} fill="#FFFFFF" fillOpacity={0.18}>
              <Rect x="27" y="31.5" width="11" height="9" rx="3" />
              <Rect x="42" y="31.5" width="11" height="9" rx="3" />
              <Line x1="38" y1="36" x2="42" y2="36" />
            </G>
          )}
          {safe.accessory === 3 && (
            <G>
              <Rect x="26.5" y="31.5" width="12" height="9" rx="3.2" fill="#181318" stroke="#1C171A" strokeWidth={1.6} />
              <Rect x="41.5" y="31.5" width="12" height="9" rx="3.2" fill="#181318" stroke="#1C171A" strokeWidth={1.6} />
              <Line x1="38.5" y1="35" x2="41.5" y2="35" stroke="#1C171A" strokeWidth={2.2} />
              <Line x1="29.5" y1="34" x2="32.5" y2="34" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={1.4} strokeLinecap="round" />
              <Line x1="44.5" y1="34" x2="47.5" y2="34" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={1.4} strokeLinecap="round" />
            </G>
          )}
          {safe.accessory === 4 && (
            <G>
              <Path d="M19 36C19 21 28 13 40 13C52 13 61 21 61 36" stroke={bg.ring} strokeWidth={3.2} strokeLinecap="round" />
              <Rect x="15.5" y="31" width="6.5" height="12" rx="3" fill={bg.ring} />
              <Rect x="58" y="31" width="6.5" height="12" rx="3" fill={bg.ring} />
            </G>
          )}
          {safe.accessory === 5 && (
            <G>
              <Rect x="25.5" y="31.5" width="29" height="9" rx="4.5" fill={bg.ring} fillOpacity={0.88} stroke="#1C171A" strokeWidth={1.8} />
              <Line x1="30" y1="36" x2="36" y2="36" stroke="#1C171A" strokeWidth={2} strokeLinecap="round" />
              <Line x1="44" y1="36" x2="50" y2="36" stroke="#1C171A" strokeWidth={2} strokeLinecap="round" />
            </G>
          )}
          {safe.accessory === 6 && (
            <G>
              <Line x1="23.5" y1="41" x2="29" y2="42" stroke="#E5E7EB" strokeWidth={1.5} />
              <Line x1="56.5" y1="41" x2="51" y2="42" stroke="#E5E7EB" strokeWidth={1.5} />
              <Path d="M28.5 41.5C32 40 48 40 51.5 41.5L50 50.5C46 53 34 53 30 50.5L28.5 41.5Z" fill="#F4F0F2" stroke="#1C171A" strokeOpacity={0.24} strokeWidth={1.4} />
              <Line x1="34" y1="45.5" x2="46" y2="45.5" stroke="#C9C1C6" strokeWidth={1.3} strokeLinecap="round" />
            </G>
          )}
          {safe.accessory === 7 && !isHijab && (
            <G>
              <Circle cx="21.5" cy="42.5" r="2.6" fill="#FDE68A" stroke="#1C171A" strokeWidth={1.2} />
              <Circle cx="58.5" cy="42.5" r="2.6" fill="#FDE68A" stroke="#1C171A" strokeWidth={1.2} />
            </G>
          )}
          {safe.accessory === 7 && isHijab && (
            <Circle cx="40" cy="56" r="2.8" fill="#FDE68A" stroke="#1C171A" strokeWidth={1.2} />
          )}
        </G>
      </Svg>
    );
  }
);
