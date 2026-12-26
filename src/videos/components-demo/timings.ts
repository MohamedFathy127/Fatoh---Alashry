/**
 * The component-library demo: one scene, four content components, each built on
 * the motion grammar. 17 s at 30 fps so the build of all four lands inside the
 * 15-20 s the demo is meant to show.
 */
export const FPS = 30;
export const DURATION_IN_FRAMES = 510;

export const STARTS = {
    title: 0.2,
    network: 1.6,
    chart: 6.4,
    scatter: 10.6,
} as const;
