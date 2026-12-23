import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTERS, CHAPTER_07_SCENES, FPS, toTimelineSeconds } from "./timings";
import { ScalingQuestionScene } from "./Chapter07/ScalingQuestionScene";
import { RestaurantExpansionScene } from "./Chapter07/RestaurantExpansionScene";
import { HorizontalScalingScene } from "./Chapter07/HorizontalScalingScene";
import { AutoScalingScene } from "./Chapter07/AutoScalingScene";
import { ScalingDisciplineScene } from "./Chapter07/ScalingDisciplineScene";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const opacityForRange = (seconds: number, start: number, end: number) => {
  const fade = 0.28;
  return Math.min(
    interpolate(seconds, [start, start + fade], [0, 1], CLAMP),
    interpolate(seconds, [end - fade, end], [1, 0], CLAMP),
  );
};

export const Chapter07: React.FC = () => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const chapter = CHAPTERS[6];
  const chapterOpacity = opacityForRange(seconds, toTimelineSeconds(chapter.start), toTimelineSeconds(chapter.end));
  const sceneOpacity = (range: { start: number; end: number }) =>
    opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));
  const localTime = (start: number) => seconds - toTimelineSeconds(start);

  return (
    <div style={{
      position: "absolute", inset: 0, width: BRAND.stageWidth, height: BRAND.stageHeight,
      overflow: "hidden", background: BRAND.background, color: BRAND.text,
      opacity: chapterOpacity, fontFamily: BRAND.fontArabic, direction: "rtl", pointerEvents: "none",
    }}>
      <div style={{ position: "absolute", left: 360, top: 100, width: 560, height: 560, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.accent}0D, transparent 68%)` }} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.16, backgroundImage: `radial-gradient(${BRAND.pattern} 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />
      <div style={{ position: "absolute", top: 42, left: 100, right: 100, textAlign: "center" }}>
        <div style={{ color: BRAND.accent, fontSize: 14, fontWeight: 800, marginBottom: 7 }}>CHAPTER 07 · SCALABILITY</div>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>إزاي النظام يكبر مع زيادة الطلب؟</div>
        <div style={{ width: 68, height: 3, borderRadius: 99, background: BRAND.accent, margin: "11px auto 0" }} />
      </div>
      <ScalingQuestionScene opacity={sceneOpacity(CHAPTER_07_SCENES.scalingQuestion)} localSeconds={localTime(CHAPTER_07_SCENES.scalingQuestion.start)} />
      <RestaurantExpansionScene opacity={sceneOpacity(CHAPTER_07_SCENES.restaurantExpansion)} localSeconds={localTime(CHAPTER_07_SCENES.restaurantExpansion.start)} />
      <HorizontalScalingScene opacity={sceneOpacity(CHAPTER_07_SCENES.horizontalScaling)} localSeconds={localTime(CHAPTER_07_SCENES.horizontalScaling.start)} />
      <AutoScalingScene opacity={sceneOpacity(CHAPTER_07_SCENES.autoScaling)} localSeconds={localTime(CHAPTER_07_SCENES.autoScaling.start)} />
      <ScalingDisciplineScene opacity={sceneOpacity(CHAPTER_07_SCENES.scalingDiscipline)} localSeconds={localTime(CHAPTER_07_SCENES.scalingDiscipline.start)} />
    </div>
  );
};
