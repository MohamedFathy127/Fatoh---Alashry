import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTER_03_SCENES, CHAPTERS, FPS, toSourceTimelineSeconds, toTimelineSeconds } from "./timings";
import { SinglePointBottleneckScene } from "./Chapter03/SinglePointBottleneckScene";
import { DistributedSystemScene } from "./Chapter03/DistributedSystemScene";
import { CdnLibraryScene } from "./Chapter03/CdnLibraryScene";
import { GgcCacheScene } from "./Chapter03/GgcCacheScene";
import { CacheHitMissScene } from "./Chapter03/CacheHitMissScene";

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

export const Chapter03: React.FC = () => {
    const frame = useCurrentFrame();
    const seconds = frame / FPS;
    const chapter = CHAPTERS[2];
    const chapterStart = toTimelineSeconds(chapter.start);
    const chapterEnd = toTimelineSeconds(chapter.end);
    const chapterOpacity = opacityForRange(seconds, chapterStart, chapterEnd);
    if (chapterOpacity <= 0) return null;

    const sceneOpacity = (range: { start: number; end: number }) =>
        opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));
    const localTime = (start: number) => toSourceTimelineSeconds(seconds) - start;
    const bottleneckOpacity = sceneOpacity(CHAPTER_03_SCENES.bottleneck);
    const distributedOpacity = sceneOpacity(CHAPTER_03_SCENES.distributed);
    const cdnOpacity = sceneOpacity(CHAPTER_03_SCENES.cdn);
    const ggcOpacity = sceneOpacity(CHAPTER_03_SCENES.ggc);
    const cacheDecisionOpacity = sceneOpacity(CHAPTER_03_SCENES.cacheDecision);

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
            {bottleneckOpacity > 0 ? (
                <SinglePointBottleneckScene
                    opacity={bottleneckOpacity}
                    localSeconds={localTime(CHAPTER_03_SCENES.bottleneck.start)}
                />
            ) : null}
            {distributedOpacity > 0 ? (
                <DistributedSystemScene
                    opacity={distributedOpacity}
                    localSeconds={localTime(CHAPTER_03_SCENES.distributed.start)}
                />
            ) : null}
            {cdnOpacity > 0 ? (
                <CdnLibraryScene
                    opacity={cdnOpacity}
                    localSeconds={localTime(CHAPTER_03_SCENES.cdn.start)}
                />
            ) : null}
            {ggcOpacity > 0 ? (
                <GgcCacheScene
                    opacity={ggcOpacity}
                    localSeconds={localTime(CHAPTER_03_SCENES.ggc.start)}
                />
            ) : null}
            {cacheDecisionOpacity > 0 ? (
                <CacheHitMissScene
                    opacity={cacheDecisionOpacity}
                    localSeconds={localTime(CHAPTER_03_SCENES.cacheDecision.start)}
                />
            ) : null}
        </div>
    );
};
