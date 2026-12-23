import { interpolate, spring } from "remotion";
import {
    AUDIO_DURATION_SECONDS,
    FPS,
    SOURCE_TIMELINE_END_SECONDS,
    toTimelineSeconds,
} from "../timings";
import { SCRIPT } from "../script";

export const CLAMP = {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
} as const;

export const progress = (
    seconds: number,
    startSeconds: number,
    endSeconds: number,
): number => interpolate(seconds, [startSeconds, endSeconds], [0, 1], CLAMP);

export const entrance = (frame: number): number => {
    const value = spring({
        frame,
        fps: FPS,
        config: { damping: 16, stiffness: 120 },
    });

    return Math.max(0, Math.min(1, value));
};

export const stageOpacity = (
    seconds: number,
    startSeconds: number,
    endSeconds: number,
): number => {
    if (seconds < startSeconds) {
        return 0;
    }

    if (seconds < startSeconds + 0.35) {
        return progress(seconds, startSeconds, startSeconds + 0.35);
    }

    if (seconds > endSeconds - 0.35) {
        return interpolate(
            seconds,
            [endSeconds - 0.35, endSeconds],
            [1, 0],
            CLAMP,
        );
    }

    if (seconds >= endSeconds) {
        return 0;
    }

    return 1;
};

export const activeRange = (
    seconds: number,
    startSeconds: number,
    endSeconds: number,
): boolean => seconds >= startSeconds && seconds < endSeconds;

/**
 * الـFrame في المشروع عام، لأن الفصول بتتعرض مباشرة
 * داخل ChapterPlaylist من غير Sequence.
 *
 * بنحوّل الـFrame إلى توقيت السكريبت الأصلي.
 */
export const getSourceTime = (frame: number): number => {
    const audioSeconds = frame / FPS;

    return (
        (audioSeconds / AUDIO_DURATION_SECONDS) *
        SOURCE_TIMELINE_END_SECONDS
    );
};

/** يرجع رقم الجملة الحالية من السكريبت. */
export const getBeatAtFrame = (frame: number): number => {
    const sourceTime = getSourceTime(frame);

    const index = SCRIPT.beats.findIndex(
        (beat) => sourceTime < beat.end,
    );

    return index < 0 ? SCRIPT.beats.length - 1 : index;
};

/** يحسب تقدم المشهد من 0 إلى 1 حسب توقيت السكريبت. */
export const getProgress = (
    frame: number,
    startSeconds: number,
    endSeconds: number,
): number => {
    const startFrame = toTimelineSeconds(startSeconds) * FPS;
    const endFrame = toTimelineSeconds(endSeconds) * FPS;

    return interpolate(frame, [startFrame, endFrame], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
};

/** دخول ناعم للمشهد باستخدام Spring. */
export const getEntrance = (
    frame: number,
    startSeconds: number,
): number => {
    const startFrame = toTimelineSeconds(startSeconds) * FPS;
    const localFrame = Math.max(0, frame - startFrame);

    const value = spring({
        frame: localFrame,
        fps: FPS,
        config: {
            damping: 20,
            stiffness: 120,
            mass: 0.8,
        },
    });

    return Math.max(0, Math.min(1, value));
};

/** شفافية العنصر عند دخوله. */
export const getOpacity = (
    frame: number,
    startSeconds: number,
    durationSeconds = 0.6,
): number => {
    const progress = getProgress(
        frame,
        startSeconds,
        startSeconds + durationSeconds,
    );

    return progress;
};

/** يحدد المرحلة الحالية في الفصل الأول. */
export const getOpeningPhase = (sourceTime: number): number => {
    if (sourceTime < 4) return 0;
    if (sourceTime < 12) return 1;
    if (sourceTime < 16) return 2;
    if (sourceTime < 25) return 3;

    return 4;
};