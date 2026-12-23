export const FPS = 30;
export const SOURCE_TIMELINE_END_SECONDS = 478;
export const AUDIO_DURATION_SECONDS = 594.552;
export const DURATION_IN_FRAMES = Math.ceil(AUDIO_DURATION_SECONDS * FPS);

/**
 * The visual scenes keep their original authored timeline (0–478s).
 * These anchors warp that timeline onto the timestamped audio timeline.
 * Each anchor is a scene boundary taken from the supplied transcript.
 */
const TIMELINE_ANCHORS = [
    [0, 0],
    [4, 5],
    [7, 8],
    [16, 18],
    [25, 28],
    [28, 31],
    [39, 41],
    [64, 70],
    [81, 89],
    [102, 114],
    [112, 129],
    [147, 171],
    [164, 194],
    [193, 230],
    [219, 257],
    [241, 286],
    [251, 308],
    [263, 318],
    [273, 325],
    [282, 338],
    [295, 357],
    [305, 366],
    [314, 375],
    [324, 393],
    [331, 405],
    [359, 428],
    [368, 451],
    [384, 476],
    [395, 490],
    [401, 503],
    [411, 510],
    [427, 520],
    [432, 540],
    [441, 551],
    [446, 559],
    [449, 562],
    [457, 568],
    [468, 580],
    [478, 594.552],
] as const;

const interpolateAnchors = (
    value: number,
    inputIndex: 0 | 1,
    outputIndex: 0 | 1,
) => {
    const first = TIMELINE_ANCHORS[0];
    const last = TIMELINE_ANCHORS[TIMELINE_ANCHORS.length - 1];

    if (value <= first[inputIndex]) return first[outputIndex];
    if (value >= last[inputIndex]) return last[outputIndex];

    for (let index = 0; index < TIMELINE_ANCHORS.length - 1; index += 1) {
        const from = TIMELINE_ANCHORS[index];
        const to = TIMELINE_ANCHORS[index + 1];

        if (value <= to[inputIndex]) {
            const progress =
                (value - from[inputIndex]) /
                (to[inputIndex] - from[inputIndex]);

            return (
                from[outputIndex] +
                progress * (to[outputIndex] - from[outputIndex])
            );
        }
    }

    return last[outputIndex];
};

// Convert original visual-scene seconds to exact audio seconds.
export const toTimelineSeconds = (sourceSeconds: number) =>
    interpolateAnchors(sourceSeconds, 0, 1);

// Convert rendered audio seconds back to the original visual-scene timeline.
export const toSourceTimelineSeconds = (timelineSeconds: number) =>
    interpolateAnchors(timelineSeconds, 1, 0);

export const CHAPTERS = [
    { id: "opening", start: 0, end: 39, label: "المقدمة وسؤال كيف يعمل يوتيوب؟" },
    { id: "processing", start: 39, end: 112, label: "معالجة الفيديو وVideo Codecs" },
    { id: "distribution", start: 112, end: 241, label: "الأنظمة الموزعة وCDN وGGC" },
    { id: "streaming", start: 241, end: 282, label: "البث التكيفي للجودة" },
    { id: "balancing", start: 282, end: 324, label: "موازنة الحمل" },
    { id: "reliability", start: 324, end: 384, label: "الاعتمادية والتعامل مع الأعطال" },
    { id: "scaling", start: 384, end: 432, label: "قابلية التوسع" },
    { id: "recap", start: 432, end: 478, label: "الخلاصة والرحلة الكاملة" },
] as const;

export const OPENING_SCENES = {
    upload: { start: 0, end: 4 },
    viewers: { start: 4, end: 7 },
    world: { start: 7, end: 16 },
    question: { start: 16, end: 25 },
    reveal: { start: 25, end: 28 },
    journey: { start: 28, end: 39 },
} as const;

export const CHAPTER_02_SCENES = {
    deviceProblem: { start: 39, end: 64 },
    processing: { start: 64, end: 81 },
    codec: { start: 81, end: 102 },
    outputs: { start: 102, end: 112 },
} as const;

export const CHAPTER_03_SCENES = {
    bottleneck: { start: 112, end: 147 },
    distributed: { start: 147, end: 164 },
    cdn: { start: 164, end: 193 },
    ggc: { start: 193, end: 219 },
    cacheDecision: { start: 219, end: 241 },
} as const;

export const CHAPTER_04_SCENES = {
    bufferProblem: { start: 241, end: 251 },
    segments: { start: 251, end: 263 },
    adaptiveDecision: { start: 263, end: 273 },
    qualitySwitch: { start: 273, end: 282 },
} as const;

export const CHAPTER_05_SCENES = {
    restaurantQueue: { start: 282, end: 295 },
    loadBalancerFlow: { start: 295, end: 305 },
    distributionFactors: { start: 305, end: 314 },
    notOneBox: { start: 314, end: 324 },
} as const;

export const CHAPTER_06_SCENES = {
    failureReality: { start: 324, end: 331 },
    redundancyFailover: { start: 331, end: 359 },
    gracefulDegradation: { start: 359, end: 368 },
    reliabilityEngineering: { start: 368, end: 384 },
} as const;

export const CHAPTER_07_SCENES = {
    scalingQuestion: { start: 384, end: 395 },
    restaurantExpansion: { start: 395, end: 401 },
    horizontalScaling: { start: 401, end: 411 },
    autoScaling: { start: 411, end: 427 },
    scalingDiscipline: { start: 427, end: 432 },
} as const;

export const CHAPTER_08_SCENES = {
    uploadProcessing: { start: 432, end: 441 },
    distributedDelivery: { start: 441, end: 446 },
    adaptivePlayback: { start: 446, end: 449 },
    resilience: { start: 449, end: 457 },
    notFailureProof: { start: 457, end: 468 },
    finalSystemReveal: { start: 468, end: 478 },
} as const;

export type ChapterId = (typeof CHAPTERS)[number]["id"];
