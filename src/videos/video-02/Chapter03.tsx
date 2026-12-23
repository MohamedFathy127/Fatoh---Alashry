import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTER_03_SCENES, CHAPTERS, FPS, toTimelineSeconds } from "./timings";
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
                    top: 42,
                    left: 100,
                    right: 100,
                    textAlign: "center",
                }}
            >
                <div style={{ color: BRAND.accent, fontSize: 14, fontWeight: 800, marginBottom: 7 }}>
                    CHAPTER 03 · DISTRIBUTED DELIVERY
                </div>
                <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>
                    إزاي الفيديو يوصل لملايين الناس؟
                </div>
                <div style={{ width: 68, height: 3, borderRadius: 99, background: BRAND.accent, margin: "11px auto 0" }} />
            </div>

            <SinglePointBottleneckScene
                opacity={sceneOpacity(CHAPTER_03_SCENES.bottleneck)}
                localSeconds={localTime(CHAPTER_03_SCENES.bottleneck.start)}
            />
            <DistributedSystemScene
                opacity={sceneOpacity(CHAPTER_03_SCENES.distributed)}
                localSeconds={localTime(CHAPTER_03_SCENES.distributed.start)}
            />
            <CdnLibraryScene
                opacity={sceneOpacity(CHAPTER_03_SCENES.cdn)}
                localSeconds={localTime(CHAPTER_03_SCENES.cdn.start)}
            />
            <GgcCacheScene
                opacity={sceneOpacity(CHAPTER_03_SCENES.ggc)}
                localSeconds={localTime(CHAPTER_03_SCENES.ggc.start)}
            />
            <CacheHitMissScene
                opacity={sceneOpacity(CHAPTER_03_SCENES.cacheDecision)}
                localSeconds={localTime(CHAPTER_03_SCENES.cacheDecision.start)}
            />
        </div>
    );
};
