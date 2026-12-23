import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "../../brand/tokens";
import { CHAPTERS, CHAPTER_08_SCENES, FPS, toSourceTimelineSeconds, toTimelineSeconds } from "./timings";
import { UploadProcessingRecapScene } from "./Chapter08/UploadProcessingRecapScene";
import { DistributedDeliveryRecapScene } from "./Chapter08/DistributedDeliveryRecapScene";
import { AdaptivePlaybackRecapScene } from "./Chapter08/AdaptivePlaybackRecapScene";
import { ResilienceRecapScene } from "./Chapter08/ResilienceRecapScene";
import { NotFailureProofScene } from "./Chapter08/NotFailureProofScene";
import { FinalSystemRevealScene } from "./Chapter08/FinalSystemRevealScene";

const CLAMP = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const opacityForRange = (seconds: number, start: number, end: number) => {
  const fade = 0.28;
  return Math.min(
    interpolate(seconds, [start, start + fade], [0, 1], CLAMP),
    interpolate(seconds, [end - fade, end], [1, 0], CLAMP),
  );
};

export const Chapter08: React.FC = () => {
  const frame = useCurrentFrame();
  const seconds = frame / FPS;
  const chapter = CHAPTERS[7];
  const chapterOpacity = opacityForRange(seconds, toTimelineSeconds(chapter.start), toTimelineSeconds(chapter.end));
  if (chapterOpacity <= 0) return null;

  const sceneOpacity = (range: { start: number; end: number }) =>
    opacityForRange(seconds, toTimelineSeconds(range.start), toTimelineSeconds(range.end));
  const localTime = (start: number) => toSourceTimelineSeconds(seconds) - start;
  const uploadOpacity = sceneOpacity(CHAPTER_08_SCENES.uploadProcessing);
  const deliveryOpacity = sceneOpacity(CHAPTER_08_SCENES.distributedDelivery);
  const playbackOpacity = sceneOpacity(CHAPTER_08_SCENES.adaptivePlayback);
  const resilienceOpacity = sceneOpacity(CHAPTER_08_SCENES.resilience);
  const notFailureProofOpacity = sceneOpacity(CHAPTER_08_SCENES.notFailureProof);
  const finalRevealOpacity = sceneOpacity(CHAPTER_08_SCENES.finalSystemReveal);

  return (
    <div style={{
      position: "absolute", inset: 0, width: BRAND.stageWidth, height: BRAND.stageHeight,
      overflow: "hidden", background: BRAND.background, color: BRAND.text,
      opacity: chapterOpacity, fontFamily: BRAND.fontArabic, direction: "rtl", pointerEvents: "none",
    }}>
      <div style={{ position: "absolute", left: 360, top: 100, width: 560, height: 560, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.accent}0D, transparent 68%)` }} />
      <div style={{ position: "absolute", inset: 0, opacity: 0.16, backgroundImage: `radial-gradient(${BRAND.pattern} 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />
      {uploadOpacity > 0 ? <UploadProcessingRecapScene opacity={uploadOpacity} localSeconds={localTime(CHAPTER_08_SCENES.uploadProcessing.start)} /> : null}
      {deliveryOpacity > 0 ? <DistributedDeliveryRecapScene opacity={deliveryOpacity} localSeconds={localTime(CHAPTER_08_SCENES.distributedDelivery.start)} /> : null}
      {playbackOpacity > 0 ? <AdaptivePlaybackRecapScene opacity={playbackOpacity} localSeconds={localTime(CHAPTER_08_SCENES.adaptivePlayback.start)} /> : null}
      {resilienceOpacity > 0 ? <ResilienceRecapScene opacity={resilienceOpacity} localSeconds={localTime(CHAPTER_08_SCENES.resilience.start)} /> : null}
      {notFailureProofOpacity > 0 ? <NotFailureProofScene opacity={notFailureProofOpacity} localSeconds={localTime(CHAPTER_08_SCENES.notFailureProof.start)} /> : null}
      {finalRevealOpacity > 0 ? <FinalSystemRevealScene opacity={finalRevealOpacity} localSeconds={localTime(CHAPTER_08_SCENES.finalSystemReveal.start)} /> : null}
    </div>
  );
};
