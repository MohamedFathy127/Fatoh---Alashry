import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTER_02_SCENES, CHAPTERS, FPS, toTimelineSeconds } from "./timings";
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

    const sceneOpacity = (range: { start: number; end: number }) =>
        opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));

    const localTime = (start: number) => seconds - toTimelineSeconds(start);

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

            <div
                style={{
                    position: "absolute",
                    top: 48,
                    left: 100,
                    right: 100,
                    textAlign: "center",
                    opacity: chapterOpacity,
                }}
            >
                <div style={{ color: BRAND.accent, fontSize: 14, fontWeight: 800, marginBottom: 7 }}>
                    CHAPTER 02 · PROCESSING
                </div>
                <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>
                    من ملف واحد.. لتجهيز يناسب كل مشاهدة
                </div>
                <div style={{ width: 68, height: 3, borderRadius: 99, background: BRAND.accent, margin: "12px auto 0" }} />
            </div>

            <DeviceProblemScene
                opacity={sceneOpacity(CHAPTER_02_SCENES.deviceProblem)}
                localSeconds={localTime(CHAPTER_02_SCENES.deviceProblem.start)}
            />
            <ProcessingPipelineScene
                opacity={sceneOpacity(CHAPTER_02_SCENES.processing)}
                localSeconds={localTime(CHAPTER_02_SCENES.processing.start)}
            />
            <CodecCompressionScene
                opacity={sceneOpacity(CHAPTER_02_SCENES.codec)}
                localSeconds={localTime(CHAPTER_02_SCENES.codec.start)}
            />
            <PreparedOutputsScene
                opacity={sceneOpacity(CHAPTER_02_SCENES.outputs)}
                localSeconds={localTime(CHAPTER_02_SCENES.outputs.start)}
            />
        </div>
    );
};
