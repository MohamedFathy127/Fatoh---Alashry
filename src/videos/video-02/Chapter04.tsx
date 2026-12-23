import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTER_04_SCENES, CHAPTERS, FPS, toSourceTimelineSeconds, toTimelineSeconds } from "./timings";
import { BufferProblemScene } from "./Chapter04/BufferProblemScene";
import { SegmentedVideoScene } from "./Chapter04/SegmentedVideoScene";
import { AdaptiveDecisionScene } from "./Chapter04/AdaptiveDecisionScene";
import { QualitySwitchScene } from "./Chapter04/QualitySwitchScene";

const CLAMP = {
    extrapolateLeft: "clamp" as const,
    extrapolateRight: "clamp" as const,
};

const opacityForRange = (seconds: number, start: number, end: number) => {
    const fade = 0.28;
    const enter = interpolate(seconds, [start, start + fade], [0, 1], CLAMP);
    const leave = interpolate(seconds, [end - fade, end], [1, 0], CLAMP);
    return Math.min(enter, leave);
};

export const Chapter04: React.FC = () => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;
    const chapter = CHAPTERS[3];
    const chapterOpacity = opacityForRange(
        seconds,
        toTimelineSeconds(chapter.start),
        toTimelineSeconds(chapter.end),
    );
    if (chapterOpacity <= 0) return null;

    const sceneOpacity = (range: { start: number; end: number }) =>
        opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));
    const localTime = (start: number) => toSourceTimelineSeconds(seconds) - start;
    const bufferOpacity = sceneOpacity(CHAPTER_04_SCENES.bufferProblem);
    const segmentsOpacity = sceneOpacity(CHAPTER_04_SCENES.segments);
    const adaptiveOpacity = sceneOpacity(CHAPTER_04_SCENES.adaptiveDecision);
    const qualityOpacity = sceneOpacity(CHAPTER_04_SCENES.qualitySwitch);

    return (
        <div
            style={{
                position: "absolute",
                inset: 0,
                width: BRAND.stageWidth,
                height: BRAND.stageHeight,
                overflow: "hidden",
                background: BRAND.background,
                color: BRAND.text,
                opacity: chapterOpacity,
                fontFamily: BRAND.fontArabic,
                direction: "rtl",
                pointerEvents: "none",
            }}
        >
            <div
                style={{
                    position: "absolute",
                    left: 360,
                    top: 100,
                    width: 560,
                    height: 560,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${BRAND.accent}0D, transparent 68%)`,
                }}
            />
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    opacity: 0.16,
                    backgroundImage: `radial-gradient(${BRAND.pattern} 1px, transparent 1px)`,
                    backgroundSize: "28px 28px",
                }}
            />
            {bufferOpacity > 0 ? (
                <BufferProblemScene
                    opacity={bufferOpacity}
                    localSeconds={localTime(CHAPTER_04_SCENES.bufferProblem.start)}
                />
            ) : null}
            {segmentsOpacity > 0 ? (
                <SegmentedVideoScene
                    opacity={segmentsOpacity}
                    localSeconds={localTime(CHAPTER_04_SCENES.segments.start)}
                />
            ) : null}
            {adaptiveOpacity > 0 ? (
                <AdaptiveDecisionScene
                    opacity={adaptiveOpacity}
                    localSeconds={localTime(CHAPTER_04_SCENES.adaptiveDecision.start)}
                />
            ) : null}
            {qualityOpacity > 0 ? (
                <QualitySwitchScene
                    opacity={qualityOpacity}
                    localSeconds={localTime(CHAPTER_04_SCENES.qualitySwitch.start)}
                />
            ) : null}
        </div>
    );
};
