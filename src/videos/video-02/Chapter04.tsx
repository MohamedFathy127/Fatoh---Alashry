import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTER_04_SCENES, CHAPTERS, FPS, toTimelineSeconds } from "./timings";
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
            <div style={{ position: "absolute", top: 42, left: 100, right: 100, textAlign: "center" }}>
                <div style={{ color: BRAND.accent, fontSize: 14, fontWeight: 800, marginBottom: 7 }}>
                    CHAPTER 04 · ADAPTIVE STREAMING
                </div>
                <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>
                    إزاي الفيديو يفضل شغال رغم تغيّر سرعة الإنترنت؟
                </div>
                <div style={{ width: 68, height: 3, borderRadius: 99, background: BRAND.accent, margin: "11px auto 0" }} />
            </div>

            <BufferProblemScene
                opacity={sceneOpacity(CHAPTER_04_SCENES.bufferProblem)}
                localSeconds={localTime(CHAPTER_04_SCENES.bufferProblem.start)}
            />
            <SegmentedVideoScene
                opacity={sceneOpacity(CHAPTER_04_SCENES.segments)}
                localSeconds={localTime(CHAPTER_04_SCENES.segments.start)}
            />
            <AdaptiveDecisionScene
                opacity={sceneOpacity(CHAPTER_04_SCENES.adaptiveDecision)}
                localSeconds={localTime(CHAPTER_04_SCENES.adaptiveDecision.start)}
            />
            <QualitySwitchScene
                opacity={sceneOpacity(CHAPTER_04_SCENES.qualitySwitch)}
                localSeconds={localTime(CHAPTER_04_SCENES.qualitySwitch.start)}
            />
        </div>
    );
};
