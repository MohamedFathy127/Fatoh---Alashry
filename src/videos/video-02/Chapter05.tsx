import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTERS, CHAPTER_05_SCENES, FPS, toSourceTimelineSeconds, toTimelineSeconds } from "./timings";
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
    if (chapterOpacity <= 0) return null;

    const sceneOpacity = (range: { start: number; end: number }) =>
        opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));
    const localTime = (start: number) => toSourceTimelineSeconds(seconds) - start;
    const queueOpacity = sceneOpacity(CHAPTER_05_SCENES.restaurantQueue);
    const flowOpacity = sceneOpacity(CHAPTER_05_SCENES.loadBalancerFlow);
    const factorsOpacity = sceneOpacity(CHAPTER_05_SCENES.distributionFactors);
    const notOneBoxOpacity = sceneOpacity(CHAPTER_05_SCENES.notOneBox);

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
            {queueOpacity > 0 ? (
                <RestaurantQueueScene
                    opacity={queueOpacity}
                    localSeconds={localTime(CHAPTER_05_SCENES.restaurantQueue.start)}
                />
            ) : null}
            {flowOpacity > 0 ? (
                <LoadBalancerFlowScene
                    opacity={flowOpacity}
                    localSeconds={localTime(CHAPTER_05_SCENES.loadBalancerFlow.start)}
                />
            ) : null}
            {factorsOpacity > 0 ? (
                <DistributionFactorsScene
                    opacity={factorsOpacity}
                    localSeconds={localTime(CHAPTER_05_SCENES.distributionFactors.start)}
                />
            ) : null}
            {notOneBoxOpacity > 0 ? (
                <NotOneBoxScene
                    opacity={notOneBoxOpacity}
                    localSeconds={localTime(CHAPTER_05_SCENES.notOneBox.start)}
                />
            ) : null}
        </div>
    );
};
