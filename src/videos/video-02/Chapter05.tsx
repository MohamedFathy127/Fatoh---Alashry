import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTERS, CHAPTER_05_SCENES, FPS, toTimelineSeconds } from "./timings";
import { RestaurantQueueScene } from "./Chapter05/RestaurantQueueScene";
import { LoadBalancerFlowScene } from "./Chapter05/LoadBalancerFlowScene";
import { DistributionFactorsScene } from "./Chapter05/DistributionFactorsScene";
import { NotOneBoxScene } from "./Chapter05/NotOneBoxScene";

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

export const Chapter05: React.FC = () => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;
    const chapter = CHAPTERS[4];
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
                    CHAPTER 05 · LOAD BALANCING
                </div>
                <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>
                    إزاي الطلبات تتوزع من غير ما سيرفر واحد يتخنق؟
                </div>
                <div style={{ width: 68, height: 3, borderRadius: 99, background: BRAND.accent, margin: "11px auto 0" }} />
            </div>

            <RestaurantQueueScene
                opacity={sceneOpacity(CHAPTER_05_SCENES.restaurantQueue)}
                localSeconds={localTime(CHAPTER_05_SCENES.restaurantQueue.start)}
            />
            <LoadBalancerFlowScene
                opacity={sceneOpacity(CHAPTER_05_SCENES.loadBalancerFlow)}
                localSeconds={localTime(CHAPTER_05_SCENES.loadBalancerFlow.start)}
            />
            <DistributionFactorsScene
                opacity={sceneOpacity(CHAPTER_05_SCENES.distributionFactors)}
                localSeconds={localTime(CHAPTER_05_SCENES.distributionFactors.start)}
            />
            <NotOneBoxScene
                opacity={sceneOpacity(CHAPTER_05_SCENES.notOneBox)}
                localSeconds={localTime(CHAPTER_05_SCENES.notOneBox.start)}
            />
        </div>
    );
};
