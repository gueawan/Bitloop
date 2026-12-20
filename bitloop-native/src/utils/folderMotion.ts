export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface FolderSlotGeometry {
  dx: number;
  dy: number;
  sx: number;
  sy: number;
  hasOrigin: boolean;
}

export interface FolderFlightFrame {
  tx: number;
  ty: number;
  scaleX: number;
  scaleY: number;
  panelOpacity: number;
  paperOpacity: number;
  contentOpacity: number;
  scrimOpacity: number;
}

export const FOLDER_OPEN_STAGGER_MS = 55;
export const FOLDER_TOUCHDOWN_THRESHOLD = 0.06;

export const FOLDER_OPEN_SPRING = {
  stiffness: 240,
  damping: 30,
  mass: 1,
} as const;

export const FOLDER_CLOSE_SPRING = {
  stiffness: 420,
  damping: 39,
  mass: 1,
} as const;

// Exact paper mouth slot inside FolderIcon3D's 48x48 SVG wrapper (strictly on the icon mouth,
// never down over the "Daftar Kursus" / "Ringkasan Sintaks" label underneath).
const SLOT_CENTER_X_RATIO = 0.5;
const SLOT_CENTER_Y_RATIO = 0.36;
const SLOT_WIDTH_RATIO = 36 / 64;
const SLOT_HEIGHT_RATIO = 24 / 64;

function clampWorklet(value: number, min: number, max: number): number {
  'worklet';
  return value < min ? min : value > max ? max : value;
}

function smoothstepWorklet(edge0: number, edge1: number, x: number): number {
  'worklet';
  const t = clampWorklet((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes exact center-to-center delta (dx, dy) and pocket slot scales (sx, sy)
 * from the 48x48 `FolderIcon3D` mouth to the centered resting popup card.
 */
export function computeFolderSlotGeometry(
  originRect: RectLike | null | undefined,
  panelRect: RectLike
): FolderSlotGeometry {
  if (
    !originRect ||
    originRect.width <= 0 ||
    originRect.height <= 0 ||
    panelRect.width <= 0 ||
    panelRect.height <= 0
  ) {
    return { dx: 0, dy: 20, sx: 0.92, sy: 0.92, hasOrigin: false };
  }

  const slotCenterX = originRect.left + originRect.width * SLOT_CENTER_X_RATIO;
  const slotCenterY = originRect.top + originRect.height * SLOT_CENTER_Y_RATIO;
  const slotWidth = originRect.width * SLOT_WIDTH_RATIO;
  const slotHeight = originRect.height * SLOT_HEIGHT_RATIO;

  const panelCenterX = panelRect.left + panelRect.width * 0.5;
  const panelCenterY = panelRect.top + panelRect.height * 0.5;

  return {
    dx: slotCenterX - panelCenterX,
    dy: slotCenterY - panelCenterY,
    sx: Math.min(0.16, Math.max(0.04, slotWidth / panelRect.width)),
    sy: Math.min(0.1, Math.max(0.03, slotHeight / panelRect.height)),
    hasOrigin: true,
  };
}

/**
 * Exact 1:1 content-to-paper crossfade & 2-stage pocket trajectory matching `../src/`:
 * - NEVER shows miniature shrunken text/buttons hovering over the folder icon:
 *   - On OPEN: inner modal content stays at `opacity: 0` until `u >= 0.36`, while a clean
 *     blank `theme.surface` paper sheet emerges straight UP from the folder mouth and crossfades
 *     into the modal content as it reaches full size (`0.36 -> 0.70`).
 *   - On CLOSE: inner modal content fades cleanly to `0` BEFORE `u` drops below `0.55`
 *     (`0.88 -> 0.55`), leaving ONLY a clean blank paper sheet gliding back to hover above
 *     the folder mouth and dropping straight DOWN into the icon slot.
 */
export function evaluateFolderFlightFrame(
  progress: number,
  dx: number,
  dy: number,
  sx: number,
  sy: number,
  hasOrigin: boolean,
  isClosing: boolean,
  isCompactViewport: boolean
): FolderFlightFrame {
  'worklet';
  const u = clampWorklet(progress, 0, 1);

  let tx: number;
  let ty: number;
  let scaleX: number;
  let scaleY: number;

  if (hasOrigin) {
    const hoverLiftPx = isCompactViewport ? 22 : 28;
    const hoverY = dy - hoverLiftPx;

    if (!isClosing) {
      const riseT = smoothstepWorklet(0.0, 0.28, u);
      const expandT = smoothstepWorklet(0.2, 1.0, u);

      tx = dx * (1 - expandT);
      const verticalBaseY = dy + (hoverY - dy) * riseT;
      ty = verticalBaseY * (1 - expandT);

      const scaleProgress = clampWorklet(progress, 0, 1.01);
      scaleX = sx + (1 - sx) * clampWorklet(expandT * 0.92 + scaleProgress * 0.08, 0, 1.01);
      scaleY = sy + (1 - sy) * clampWorklet(expandT * 0.9 + scaleProgress * 0.1, 0, 1.01);
    } else {
      const glideFromCenter = smoothstepWorklet(0.24, 1.0, u);
      const dropIntoSlot = smoothstepWorklet(0.0, 0.26, u);

      tx = dx * (1 - glideFromCenter);
      const slotToHoverY = dy + (hoverY - dy) * dropIntoSlot;
      ty = slotToHoverY * (1 - glideFromCenter);

      const hoverScaleX = Math.min(0.2, sx * 1.18);
      const hoverScaleY = Math.min(0.14, sy * 1.24);
      const slotToHoverSX = sx + (hoverScaleX - sx) * dropIntoSlot;
      const slotToHoverSY = sy + (hoverScaleY - sy) * dropIntoSlot;
      scaleX = slotToHoverSX + (1 - slotToHoverSX) * glideFromCenter;
      scaleY = slotToHoverSY + (1 - slotToHoverSY) * glideFromCenter;
    }
  } else {
    const scaleProgress = clampWorklet(progress, 0, 1.01);
    tx = dx * (1 - u);
    ty = dy * (1 - u);
    scaleX = sx + (1 - sx) * scaleProgress;
    scaleY = sy + (1 - sy) * scaleProgress;
  }

  // Keep the paper card 100% solid across the entire shrink/expand flight right up to the folder mouth
  // (u <= 0.03) so there is zero awkward mid-flight fade-in or fade-out.
  const panelOpacity = u <= 0.03 ? clampWorklet(u / 0.03, 0, 1) : 1;

  let contentOpacity: number;
  let paperOpacity: number;
  if (isClosing) {
    // Content completely gone by u = 0.56 so ONLY a crisp solid blank paper sheet shrinks into the folder
    contentOpacity = smoothstepWorklet(0.56, 0.88, u);
    paperOpacity = 1 - smoothstepWorklet(0.5, 0.82, u);
  } else {
    // Solid blank paper emerges first; content smoothly reveals only after u >= 0.36
    contentOpacity = smoothstepWorklet(0.36, 0.7, u);
    paperOpacity = 1 - smoothstepWorklet(0.3, 0.62, u);
  }

  const scrimOpacity = Math.sin(clampWorklet(u * 1.22, 0, 1) * Math.PI * 0.5);

  return {
    tx,
    ty,
    scaleX,
    scaleY,
    panelOpacity,
    paperOpacity,
    contentOpacity,
    scrimOpacity,
  };
}
