import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTERS, CHAPTER_07_SCENES, FPS, toSourceTimelineSeconds, toTimelineSeconds } from "./timings";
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
  if (chapterOpacity <= 0) return null;

  const sceneOpacity = (range: { start: number; end: number }) =>
    opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));
  const localTime = (start: number) => toSourceTimelineSeconds(seconds) - start;
  const questionOpacity = sceneOpacity(CHAPTER_07_SCENES.scalingQuestion);
  const expansionOpacity = sceneOpacity(CHAPTER_07_SCENES.restaurantExpansion);
  const horizontalOpacity = sceneOpacity(CHAPTER_07_SCENES.horizontalScaling);
  const autoOpacity = sceneOpacity(CHAPTER_07_SCENES.autoScaling);
  const disciplineOpacity = sceneOpacity(CHAPTER_07_SCENES.scalingDiscipline);

  return (
    <div style={{
      position: "absolute", inset: 0, width: BRAND.stageWidth, height: BRAND.stageHeight,
      overflow: "hidden", background: BRAND.background, color: BRAND.text,
      opacity: chapterOpacity, fontFamily: BRAND.fontArabic, direction: "rtl", pointerEvents: "none",
    }}>
      <div style={{ position: "absolute", left: 360, top: 100, width: 560, height: 560, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.accent}0D, transparent 68%)` }} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.16, backgroundImage: `radial-gradient(${BRAND.pattern} 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />
      {questionOpacity > 0 ? <ScalingQuestionScene opacity={questionOpacity} localSeconds={localTime(CHAPTER_07_SCENES.scalingQuestion.start)} /> : null}
      {expansionOpacity > 0 ? <RestaurantExpansionScene opacity={expansionOpacity} localSeconds={localTime(CHAPTER_07_SCENES.restaurantExpansion.start)} /> : null}
      {horizontalOpacity > 0 ? <HorizontalScalingScene opacity={horizontalOpacity} localSeconds={localTime(CHAPTER_07_SCENES.horizontalScaling.start)} /> : null}
      {autoOpacity > 0 ? <AutoScalingScene opacity={autoOpacity} localSeconds={localTime(CHAPTER_07_SCENES.autoScaling.start)} /> : null}
      {disciplineOpacity > 0 ? <ScalingDisciplineScene opacity={disciplineOpacity} localSeconds={localTime(CHAPTER_07_SCENES.scalingDiscipline.start)} /> : null}
    </div>
  );
};
