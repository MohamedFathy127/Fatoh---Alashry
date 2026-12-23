import React from "react";
import { interpolate, spring, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTERS, FPS, OPENING_SCENES, toTimelineSeconds } from "./timings";
import { UploadScene } from "./Chapter01/UploadScene";
import { ViewersCounterScene } from "./Chapter01/ViewersCounterScene";
import { WorldScene } from "./Chapter01/WorldScene";
import { BigQuestionScene } from "./Chapter01/BigQuestionScene";
import { RevealScene } from "./Chapter01/RevealScene";
import { JourneyScene } from "./Chapter01/JourneyScene";

const clamp = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

const opacityForRange = (seconds: number, start: number, end: number) => {
  const fade = 0.28;
  const enter = interpolate(seconds, [start, start + fade], [0, 1], clamp);
  const leave = interpolate(seconds, [end - fade, end], [1, 0], clamp);
  return Math.min(enter, leave);
};

const FONT_AR = BRAND.fontArabic;

export const Chapter01: React.FC = () => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const chapter = CHAPTERS[0];
  const chapterStart = toTimelineSeconds(chapter.start);
  const chapterEnd = toTimelineSeconds(chapter.end);
  const localSeconds = seconds - chapterStart;
  const localFrame = Math.max(0, frame - chapterStart * FPS);

  const chapterEnter = spring({
    frame: localFrame,
    fps: FPS,
    config: { damping: 18, stiffness: 110 },
  });
  const chapterExit = interpolate(seconds, [chapterEnd - 0.35, chapterEnd], [1, 0], clamp);

  const headingOpacity = Math.max(
    opacityForRange(seconds, chapterStart, chapterEnd),
    0,
  );

  const sceneOpacity = (range: { start: number; end: number }) =>
    opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));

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
        opacity: chapterExit,
        transform: `translateY(${(1 - chapterEnter) * 12}px)`,
        fontFamily: FONT_AR,
        direction: "rtl",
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
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.16,
          backgroundImage: `radial-gradient(${BRAND.pattern} 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "absolute", top: 54, left: 100, right: 100, textAlign: "center", opacity: headingOpacity }}>
        <div style={{ color: BRAND.accent, fontSize: 15, fontWeight: 800, marginBottom: 8 }}>
          فيديو واحد · ملايين المشاهدين
        </div>
        <div style={{ color: BRAND.text, fontSize: 35, fontWeight: 900 }}>
          إزاي يوتيوب بيخدم كل الناس دي؟
        </div>
        <div style={{ width: 74, height: 3, borderRadius: 99, background: BRAND.accent, margin: "14px auto 0" }} />
      </div>

      <UploadScene opacity={sceneOpacity(OPENING_SCENES.upload)} localSeconds={seconds - toTimelineSeconds(OPENING_SCENES.upload.start)} />
      <ViewersCounterScene opacity={sceneOpacity(OPENING_SCENES.viewers)} localSeconds={seconds - toTimelineSeconds(OPENING_SCENES.viewers.start)} />
      <WorldScene opacity={sceneOpacity(OPENING_SCENES.world)} localSeconds={seconds - toTimelineSeconds(OPENING_SCENES.world.start)} />
      <BigQuestionScene opacity={sceneOpacity(OPENING_SCENES.question)} localSeconds={seconds - toTimelineSeconds(OPENING_SCENES.question.start)} />
      <RevealScene opacity={sceneOpacity(OPENING_SCENES.reveal)} localSeconds={seconds - toTimelineSeconds(OPENING_SCENES.reveal.start)} />
      <JourneyScene opacity={sceneOpacity(OPENING_SCENES.journey)} localSeconds={seconds - toTimelineSeconds(OPENING_SCENES.journey.start)} />
    </div>
  );
};
