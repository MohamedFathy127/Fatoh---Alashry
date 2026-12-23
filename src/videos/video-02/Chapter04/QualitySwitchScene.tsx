import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const QualitySwitchScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const first = sceneProgress(localSeconds, 0.5, 2.5);
  const second = sceneProgress(localSeconds, 2.5, 5);
  const finish = sceneProgress(localSeconds, 5, 7.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>QUALITY CAN ADJUST DURING PLAYBACK</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>الجودة ممكن تعلى أو تقل من غير ما نعيد الفيديو</div>
      </div>
      <SceneCard x={350} y={270} width={580} height={210} accent>
        <SceneLabel>PLAYBACK QUALITY</SceneLabel>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 22, marginTop: 30 }}>
          <div style={{ width: 130, height: 88, borderRadius: 13, border: `2px solid ${BRAND.success}`, background: BRAND.success+"12", display: "grid", placeItems: "center", opacity: first }}>
            <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 24, fontWeight: 800 }}>1080p</div>
          </div>
          <div style={{ color: BRAND.muted, fontSize: 28 }}>←</div>
          <div style={{ width: 130, height: 88, borderRadius: 13, border: `2px solid ${BRAND.warning}`, background: BRAND.warning+"12", display: "grid", placeItems: "center", opacity: second }}>
            <div style={{ color: BRAND.warning, fontFamily: BRAND.fontMono, fontSize: 24, fontWeight: 800 }}>360p</div>
          </div>
        </div>
        <div style={{ color: BRAND.text, fontSize: 16, fontWeight: 800, textAlign: "center", marginTop: 18, opacity: finish }}>استمرار المشاهدة بأقل تقطيع</div>
      </SceneCard>
      <div style={{ position: "absolute", left: 0, right: 0, top: 550, textAlign: "center", color: BRAND.muted, fontSize: 17, opacity: finish }}>
        الهدف مش أعلى جودة دائمًا.. الهدف أفضل تشغيل ممكن
      </div>
    </div>
  );
};
