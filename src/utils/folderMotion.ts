export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface FolderFlipDelta {
  dx: number;
  dy: number;
  scale: number;
}

export interface FolderSlotGeometry {
  dx: number;
  dy: number;
  sx: number;
  sy: number;
  hasOrigin: boolean;
}

export interface FolderSpringConfig {
  stiffness: number;
  damping: number;
  mass: number;
}

export interface FolderSpringState {
  value: number;
  velocity: number;
}

export interface FolderFlightFrame {
  panelTransform: string;
  panelOpacity: number;
  paperOpacity: number;
  contentOpacity: number;
  scrimOpacity: number;
}

export const FOLDER_OPEN_DURATION_MS = 460;
export const FOLDER_CLOSE_DURATION_MS = 360;
export const FOLDER_OPEN_STAGGER_MS = 60;
export const FOLDER_REDUCED_DURATION_MS = 150;
export const FOLDER_SCRIM_DURATION_MS = 260;
export const FOLDER_COLLAPSED_SCALE = 0.08;

// Deliberate, silky damped springs (~460ms open settle + 60ms flap stagger, ~360ms close settle).
export const FOLDER_OPEN_SPRING: FolderSpringConfig = {
  stiffness: 240,
  damping: 30,
  mass: 1,
};

export const FOLDER_CLOSE_SPRING: FolderSpringConfig = {
  stiffness: 420,
  damping: 39,
  mass: 1,
};

// Folder top-pocket center and footprint inside FolderIcon3D's 64x64 viewBox:
// sits tucked slightly inside the top lip of the 3D folder pocket (x=32, y=28, w=40, h=28).
const SLOT_CENTER_X_RATIO = 0.5;
const SLOT_CENTER_Y_RATIO = 28 / 64;
const SLOT_WIDTH_RATIO = 40 / 64;
const SLOT_HEIGHT_RATIO = 28 / 64;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Computes exact center-to-center translation and per-axis scale from the
 * inner paper slot of FolderIcon3D to the resting centered modal card.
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
    sx: clamp(slotWidth / panelRect.width, 0.035, 0.25),
    sy: clamp(slotHeight / panelRect.height, 0.03, 0.25),
    hasOrigin: true,
  };
}

const MAX_SPRING_SUBSTEP_SECONDS = 0.004;

/**
 * Sub-stepped semi-implicit Euler integrator for a 1D damped harmonic oscillator.
 * Keeps spring timing identical across 60Hz, 120Hz, and 240Hz displays while
 * clamping frame dt to 32ms so tab switches never cause an unstable jump.
 */
export function stepDampedSpring(
  state: FolderSpringState,
  target: number,
  dtSeconds: number,
  config: FolderSpringConfig
): { state: FolderSpringState; settled: boolean } {
  let remaining = clamp(dtSeconds, 0.001, 0.032);
  let nextValue = state.value;
  let nextVelocity = state.velocity;

  while (remaining > 1e-6) {
    const step = Math.min(remaining, MAX_SPRING_SUBSTEP_SECONDS);
    const accel =
      (-config.stiffness * (nextValue - target) - config.damping * nextVelocity) /
      config.mass;
    nextVelocity += accel * step;
    nextValue += nextVelocity * step;
    remaining -= step;
  }

  const settled =
    Math.abs(nextValue - target) < 0.002 && Math.abs(nextVelocity) < 0.02;

  if (settled) {
    return {
      state: { value: target, velocity: 0 },
      settled: true,
    };
  }

  return {
    state: { value: nextValue, velocity: nextVelocity },
    settled: false,
  };
}

/**
 * Maps scalar spring progress p (0 tucked inside folder top slot -> 1 centered resting modal)
 * into a crisp 2-stage GPU-only trajectory through the TOP opening of FolderIcon3D:
 * - Opening: rises vertically out of the folder's top lip first (p: 0 -> 0.28), then expands smoothly to center.
 * - Closing: shrinks & glides to a hover point 26-32px directly ABOVE the folder mouth (p: 1 -> 0.25),
 *   then drops vertically straight downward into the top pocket (p: 0.25 -> 0) as the flap snaps shut.
 */
export function evaluateFolderFlightFrame(
  progress: number,
  geometry: FolderSlotGeometry,
  direction: 'open' | 'close',
  isCompactViewport: boolean
): FolderFlightFrame {
  const u = clamp(progress, 0, 1);

  let tx: number;
  let ty: number;
  let scaleX: number;
  let scaleY: number;

  if (geometry.hasOrigin) {
    // Hover anchor sits directly above the top lip of the 3D folder icon (26-32px above slot center)
    const hoverLiftPx = isCompactViewport ? 26 : 32;
    const hoverY = geometry.dy - hoverLiftPx;

    if (direction === 'open') {
      // Phase 1 (u: 0 -> 0.28): vertical slide straight UP out of the top slot
      const riseT = smoothstep(0.0, 0.28, u);
      // Phase 2 (u: 0.20 -> 1.0): smooth glide from above-folder hover point to centered modal
      const expandT = smoothstep(0.20, 1.0, u);

      tx = geometry.dx * (1 - expandT);
      const verticalBaseY = geometry.dy + (hoverY - geometry.dy) * riseT;
      ty = verticalBaseY * (1 - expandT);

      const scaleProgress = clamp(progress, 0, 1.012);
      const liftScale = 0.14 * riseT * (1 - expandT);
      scaleX = geometry.sx + (1 - geometry.sx) * clamp(expandT * 0.92 + scaleProgress * 0.08 + liftScale * 0.4, 0, 1.012);
      scaleY = geometry.sy + (1 - geometry.sy) * clamp(expandT * 0.90 + scaleProgress * 0.10 + liftScale * 0.6, 0, 1.012);
    } else {
      // Closing Phase 1 (u: 1.0 -> 0.25): shrink & glide cleanly to the hover point directly ABOVE the folder mouth
      const glideFromCenter = smoothstep(0.24, 1.0, u);
      // Closing Phase 2 (u: 0.26 -> 0.0): drop straight vertically DOWN into the top folder slot
      const dropIntoSlot = smoothstep(0.0, 0.26, u);

      tx = geometry.dx * (1 - glideFromCenter);
      const slotToHoverY = geometry.dy + (hoverY - geometry.dy) * dropIntoSlot;
      ty = slotToHoverY * (1 - glideFromCenter);

      const hoverScaleX = Math.min(0.26, geometry.sx * 1.18);
      const hoverScaleY = Math.min(0.26, geometry.sy * 1.24);
      const slotToHoverSX = geometry.sx + (hoverScaleX - geometry.sx) * dropIntoSlot;
      const slotToHoverSY = geometry.sy + (hoverScaleY - geometry.sy) * dropIntoSlot;
      scaleX = slotToHoverSX + (1 - slotToHoverSX) * glideFromCenter;
      scaleY = slotToHoverSY + (1 - slotToHoverSY) * glideFromCenter;
    }
  } else {
    const scaleProgress = clamp(progress, 0, 1.012);
    tx = geometry.dx * (1 - u);
    ty = geometry.dy * (1 - u);
    scaleX = geometry.sx + (1 - geometry.sx) * scaleProgress;
    scaleY = geometry.sy + (1 - geometry.sy) * scaleProgress;
  }

  // Keep the card solid down to p = 0.04 so it visibly drops completely inside
  // the top slot before vanishing cleanly inside the pocket.
  const panelOpacity = smoothstep(0.0, 0.04, u);

  let contentOpacity: number;
  let paperOpacity: number;

  if (direction === 'close') {
    // Gradual close dissolve: modal content fades across p 0.85 -> 0.25 while
    // the folder-tinted morph layer rises smoothly across p 0.78 -> 0.22 (max 0.94).
    contentOpacity = smoothstep(0.25, 0.85, u);
    paperOpacity = 0.94 * (1 - smoothstep(0.22, 0.78, u));
  } else {
    // Cohesive open reveal: tinted paper rises out of the top slot, then crossfades into live UI.
    contentOpacity = smoothstep(0.22, 0.64, u);
    paperOpacity = 0.94 * (1 - smoothstep(0.18, 0.58, u));
  }

  const scrimOpacity = Math.sin(clamp(u * 1.22, 0, 1) * Math.PI * 0.5);

  return {
    panelTransform: `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`,
    panelOpacity,
    paperOpacity,
    contentOpacity,
    scrimOpacity,
  };
}

/**
 * Computes the exact center-to-center GPU `translate3d(dx, dy, 0)` delta
 * between a 48x48 `FolderIcon3D` `<svg>` rect and the resting modal card rect.
 */
export function computeFolderFlipDelta(
  originRect: RectLike | null | undefined,
  panelRect: RectLike,
  collapsedScale = FOLDER_COLLAPSED_SCALE
): FolderFlipDelta {
  if (!originRect || panelRect.width <= 0 || panelRect.height <= 0) {
    return { dx: 0, dy: 24, scale: 0.94 };
  }

  const iconCenterX = originRect.left + originRect.width * 0.5;
  const iconCenterY = originRect.top + originRect.height * 0.5;
  const panelCenterX = panelRect.left + panelRect.width * 0.5;
  const panelCenterY = panelRect.top + panelRect.height * 0.5;

  return {
    dx: Math.round(iconCenterX - panelCenterX),
    dy: Math.round(iconCenterY - panelCenterY),
    scale: collapsedScale,
  };
}

export function buildFolderOpenKeyframes(delta: FolderFlipDelta): Keyframe[] {
  return [
    {
      offset: 0,
      opacity: 0,
      transform: `translate3d(${delta.dx}px, ${delta.dy}px, 0) scale(${delta.scale})`,
    },
    {
      offset: 0.28,
      opacity: 1,
    },
    {
      offset: 1,
      opacity: 1,
      transform: 'translate3d(0, 0, 0) scale(1)',
    },
  ];
}

export function buildFolderCloseKeyframes(delta: FolderFlipDelta): Keyframe[] {
  return [
    {
      offset: 0,
      opacity: 1,
      transform: 'translate3d(0, 0, 0) scale(1)',
    },
    {
      offset: 0.72,
      opacity: 0.85,
    },
    {
      offset: 1,
      opacity: 0,
      transform: `translate3d(${delta.dx}px, ${delta.dy}px, 0) scale(${delta.scale})`,
    },
  ];
}
