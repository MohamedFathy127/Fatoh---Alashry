import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const UploadProcessingRecapScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const upload = sceneProgress(localSeconds, 0.2, 2.2);
  const process = sceneProgress(localSeconds, 2.2, 5.8);
  return <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
      <SceneLabel color={BRAND.accent}>THE JOURNEY · 01</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900 }}>كل الرحلة بدأت بفيديو اترفع</div>
    </div>
    <SceneCard x={760} y={290} width={280} height={150} accent opacity={upload}>
      <SceneLabel color={BRAND.accent}>UPLOAD</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 28, fontWeight: 900, textAlign: "center", marginTop: 20 }}>رفع الفيديو</div>
      <div style={{ color: BRAND.muted, textAlign: "center", marginTop: 12 }}>الملف الأصلي</div>
    </SceneCard>
    <SceneArrow x1={745} y1={365} x2={570} y2={365} progress={process} />
    <SceneCard x={220} y={290} width={310} height={150} opacity={process}>
      <SceneLabel>PROCESSING</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 27, fontWeight: 900, textAlign: "center", marginTop: 20 }}>تجهيز المحتوى</div>
      <div style={{ color: BRAND.accent, textAlign: "center", marginTop: 12, fontFamily: BRAND.fontMono }}>ENCODE · PREPARE</div>
    </SceneCard>
    <div style={{ position: "absolute", left: 0, right: 0, top: 510, color: BRAND.muted, textAlign: "center", fontSize: 18, opacity: process }}>نسخ وجودات مناسبة لطرق مشاهدة مختلفة</div>
  </div>;
};
