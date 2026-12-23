import React from "react";
import { interpolate, spring, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTERS, FPS, OPENING_SCENES, toSourceTimelineSeconds, toTimelineSeconds } from "./timings";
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
  const localFrame = Math.max(0, frame - chapterStart * FPS);

  const chapterEnter = spring({
    frame: localFrame,
    fps: FPS,
    config: { damping: 18, stiffness: 110 },
  });
  const chapterExit = interpolate(seconds, [chapterEnd - 0.35, chapterEnd], [1, 0], clamp);

  if (seconds >= chapterEnd) return null;

  const sourceSeconds = toSourceTimelineSeconds(seconds);
  const sceneOpacity = (range: { start: number; end: number }) =>
    opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));
  const uploadOpacity = sceneOpacity(OPENING_SCENES.upload);
  const viewersOpacity = sceneOpacity(OPENING_SCENES.viewers);
  const worldOpacity = sceneOpacity(OPENING_SCENES.world);
  const questionOpacity = sceneOpacity(OPENING_SCENES.question);
  const revealOpacity = sceneOpacity(OPENING_SCENES.reveal);
  const journeyOpacity = sceneOpacity(OPENING_SCENES.journey);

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

      {uploadOpacity > 0 ? <UploadScene opacity={uploadOpacity} localSeconds={sourceSeconds - OPENING_SCENES.upload.start} /> : null}
      {viewersOpacity > 0 ? <ViewersCounterScene opacity={viewersOpacity} localSeconds={sourceSeconds - OPENING_SCENES.viewers.start} /> : null}
      {worldOpacity > 0 ? <WorldScene opacity={worldOpacity} localSeconds={sourceSeconds - OPENING_SCENES.world.start} /> : null}
      {questionOpacity > 0 ? <BigQuestionScene opacity={questionOpacity} localSeconds={sourceSeconds - OPENING_SCENES.question.start} /> : null}
      {revealOpacity > 0 ? <RevealScene opacity={revealOpacity} localSeconds={sourceSeconds - OPENING_SCENES.reveal.start} /> : null}
      {journeyOpacity > 0 ? <JourneyScene opacity={journeyOpacity} localSeconds={sourceSeconds - OPENING_SCENES.journey.start} /> : null}
    </div>
  );
};
