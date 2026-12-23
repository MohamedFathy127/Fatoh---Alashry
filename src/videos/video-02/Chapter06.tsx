import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTERS, CHAPTER_06_SCENES, FPS, toTimelineSeconds } from "./timings";
import { FailureRealityScene } from "./Chapter06/FailureRealityScene";
import { RedundancyFailoverScene } from "./Chapter06/RedundancyFailoverScene";
import { GracefulDegradationScene } from "./Chapter06/GracefulDegradationScene";
import { ReliabilityEngineeringScene } from "./Chapter06/ReliabilityEngineeringScene";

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

export const Chapter06: React.FC = () => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;
    const chapter = CHAPTERS[5];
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
            <div style={{
                position: "absolute",
                left: 360,
                top: 100,
                width: 560,
                height: 560,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${BRAND.accent}0D, transparent 68%)`,
            }} />
            <div style={{
                position: "absolute",
                inset: 0,
                opacity: 0.16,
                backgroundImage: `radial-gradient(${BRAND.pattern} 1px, transparent 1px)`,
                backgroundSize: "28px 28px",
            }} />
            <div style={{ position: "absolute", top: 42, left: 100, right: 100, textAlign: "center" }}>
                <div style={{ color: BRAND.accent, fontSize: 14, fontWeight: 800, marginBottom: 7 }}>
                    CHAPTER 06 · RELIABILITY & FAILOVER
                </div>
                <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>
                    إزاي الخدمة تفضل شغالة لما جزء منها يتعطل؟
                </div>
                <div style={{ width: 68, height: 3, borderRadius: 99, background: BRAND.accent, margin: "11px auto 0" }} />
            </div>

            <FailureRealityScene
                opacity={sceneOpacity(CHAPTER_06_SCENES.failureReality)}
                localSeconds={localTime(CHAPTER_06_SCENES.failureReality.start)}
            />
            <RedundancyFailoverScene
                opacity={sceneOpacity(CHAPTER_06_SCENES.redundancyFailover)}
                localSeconds={localTime(CHAPTER_06_SCENES.redundancyFailover.start)}
            />
            <GracefulDegradationScene
                opacity={sceneOpacity(CHAPTER_06_SCENES.gracefulDegradation)}
                localSeconds={localTime(CHAPTER_06_SCENES.gracefulDegradation.start)}
            />
            <ReliabilityEngineeringScene
                opacity={sceneOpacity(CHAPTER_06_SCENES.reliabilityEngineering)}
                localSeconds={localTime(CHAPTER_06_SCENES.reliabilityEngineering.start)}
            />
        </div>
    );
};
