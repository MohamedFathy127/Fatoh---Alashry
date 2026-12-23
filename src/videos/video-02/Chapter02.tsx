import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTER_02_SCENES, CHAPTERS, FPS, toSourceTimelineSeconds, toTimelineSeconds } from "./timings";
import { DeviceProblemScene } from "./Chapter02/DeviceProblemScene";
import { ProcessingPipelineScene } from "./Chapter02/ProcessingPipelineScene";
import { CodecCompressionScene } from "./Chapter02/CodecCompressionScene";
import { PreparedOutputsScene } from "./Chapter02/PreparedOutputsScene";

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

export const Chapter02: React.FC = () => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;
    const chapter = CHAPTERS[1];
    const chapterStart = toTimelineSeconds(chapter.start);
    const chapterEnd = toTimelineSeconds(chapter.end);
    const chapterOpacity = opacityForRange(seconds, chapterStart, chapterEnd);
    if (chapterOpacity <= 0) return null;

    const sceneOpacity = (range: { start: number; end: number }) =>
        opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));

    const localTime = (start: number) => toSourceTimelineSeconds(seconds) - start;
    const deviceProblemOpacity = sceneOpacity(CHAPTER_02_SCENES.deviceProblem);
    const processingOpacity = sceneOpacity(CHAPTER_02_SCENES.processing);
    const codecOpacity = sceneOpacity(CHAPTER_02_SCENES.codec);
    const outputsOpacity = sceneOpacity(CHAPTER_02_SCENES.outputs);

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

            {deviceProblemOpacity > 0 ? (
                <DeviceProblemScene
                    opacity={deviceProblemOpacity}
                    localSeconds={localTime(CHAPTER_02_SCENES.deviceProblem.start)}
                />
            ) : null}
            {processingOpacity > 0 ? (
                <ProcessingPipelineScene
                    opacity={processingOpacity}
                    localSeconds={localTime(CHAPTER_02_SCENES.processing.start)}
                />
            ) : null}
            {codecOpacity > 0 ? (
                <CodecCompressionScene
                    opacity={codecOpacity}
                    localSeconds={localTime(CHAPTER_02_SCENES.codec.start)}
                />
            ) : null}
            {outputsOpacity > 0 ? (
                <PreparedOutputsScene
                    opacity={outputsOpacity}
                    localSeconds={localTime(CHAPTER_02_SCENES.outputs.start)}
                />
            ) : null}
        </div>
    );
};
