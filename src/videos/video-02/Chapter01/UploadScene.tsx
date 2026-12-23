import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, VideoGlyph, sceneProgress } from "./Shared";

export const UploadScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const packet = sceneProgress(localSeconds, 0.45, 2.8);
  const pulse = 1 + Math.sin(localSeconds * 3.4) * 0.025;

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <SceneCard x={380} y={246} width={520} height={222} accent>
        <SceneLabel color={BRAND.accent}>VIDEO UPLOAD · ORIGINAL SOURCE</SceneLabel>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ transform: `scale(${pulse})` }}>
            <VideoGlyph size={82} />
          </div>
          <div>
            <div style={{ color: BRAND.text, fontSize: 28, fontWeight: 900 }}>الفيديو الأصلي</div>
            <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 13, marginTop: 7, direction: "ltr" }}>
              ORIGINAL_VIDEO_4K.MP4
            </div>
            <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
              {["4K", "10:00", "MP4"].map((tag) => (
                <span key={tag} style={{ border: `1px solid ${BRAND.border}`, borderRadius: 99, padding: "5px 10px", color: BRAND.text, fontFamily: BRAND.fontMono, fontSize: 11, direction: "ltr" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div style={{ position: "absolute", left: 28, right: 28, bottom: 24, height: 2, background: BRAND.border, overflow: "hidden" }}>
          <div style={{ width: `${packet * 100}%`, height: "100%", background: BRAND.accent }} />
        </div>
      </SceneCard>
      <div style={{ position: "absolute", top: 505, left: 0, right: 0, textAlign: "center", color: BRAND.muted, fontSize: 16 }}>
        من جهاز صانع المحتوى إلى منصة يوتيوب
      </div>
    </div>
  );
};
