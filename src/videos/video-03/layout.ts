/**
 * Scene geometry for video-03, in 1280x720 stage units (see LAYOUT.md).
 *
 * Only positions, sizes and gaps live here. No colour, no font, no easing:
 * those come from src/brand/tokens.ts and src/brand/scene. A scene file should
 * read as layout, never as a list of magic numbers.
 *
 * Two lines bound the bottom of the stage (LAYOUT.md):
 * - CAPTION_SAFE_Y: an element that ends above this needs no further thought.
 * - CAPTION_TOP: the caption's fixed top edge. Nothing may cross it, and the
 *   caption is the only thing written below CAPTION_SAFE_Y.
 */
export const CAPTION_SAFE_Y = 560;
export const CAPTION_TOP = 604;

export const TITLE = { top: 100, size: 30 } as const;

export const LADDER = {
  source: { x: 471, y: 156, width: 337, height: 103 },
  fanOrigin: { x: 640, y: 262 },
  badge: { y: 365, width: 148, height: 89, step: 166, right: 898 },
  subtitle: { top: 486 },
} as const;

export const METER = {
  panel: { x: 210, y: 156, width: 860, height: 136 },
  inset: 22,
  track: { x: 235, y: 227, width: 813, height: 14 },
  value: { x: 233, y: 186 },
  chip: { y: 330, width: 140, height: 80, step: 156, right: 882 },
  subtitle: { top: 461 },
  /** Full-scale reading of the bar; the narration peaks at PEAK_MBPS. */
  maxMbps: 47,
  peakMbps: 46,
  /** Speed at which the reading climbs from one quality tier to the next. */
  tierFloorMbps: [0, 8, 22, 34, 44] as const,
} as const;

export const SIGNAL = {
  quality: { x: 130, y: 156, width: 630, height: 172 },
  signal: { x: 800, y: 156, width: 351, height: 172 },
  playback: { x: 130, y: 368, width: 1020, height: 130 },
  inset: 22,
  newSlot: { x: 254, y: 207, width: 134, height: 62 },
  currentSlot: { x: 505, y: 207, width: 126, height: 62 },
  arrow: { from: 407, to: 479, y: 238 },
  bars: { right: 1128, bottom: 264, width: 17, gap: 10, heights: [20, 32, 44, 56] as const },
  playbackText: { left: 980, right: 1128, labelTop: 390, valueTop: 422 },
  segments: {
    clipX: 163,
    clipWidth: 780,
    y: 400,
    width: 113,
    height: 58,
    step: 122,
    firstX: 67,
    count: 8,
  },
  subtitle: { top: 514 },
} as const;

export const REVEAL = {
  kicker: { top: 148, size: 13, letterSpacing: 4, offsetX: 10 },
  pill: { x: 337, y: 166, width: 605, height: 200, radius: 104 },
  name: { size: 63 },
  meaning: { top: 328, size: 26 },
  chip: { y: 397, width: 125, height: 63, step: 138, left: 439 },
} as const;
