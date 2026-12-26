/**
 * One scene, rendered twice: the same content with the old per-scene timing
 * ("before") and rebuilt on the motion grammar ("after"). 7 s each so the two
 * clips are the same length on screen.
 */
export const FPS = 30;
export const DURATION_IN_FRAMES = 210;

export type MotionMode = "before" | "after";
