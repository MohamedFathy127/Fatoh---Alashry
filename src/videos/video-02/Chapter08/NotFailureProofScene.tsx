import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const NotFailureProofScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const warning = sceneProgress(localSeconds, 0.2, 2);
  const insight = sceneProgress(localSeconds, 2, 5.5);
  return <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
      <SceneLabel color={BRAND.accent}>REAL-WORLD RELIABILITY</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 33, fontWeight: 900 }}>هل يوتيوب مستحيل يقع؟ لأ.</div>
    </div>
    <SceneCard x={390} y={280} width={500} height={165} accent opacity={warning}>
      <SceneLabel color={BRAND.accent}>NO SYSTEM IS PERFECT</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 27, fontWeight: 900, textAlign: "center", marginTop: 18 }}>مفيش نظام كبير مضمون ضد كل الأعطال</div>
      <div style={{ color: BRAND.muted, fontSize: 16, textAlign: "center", marginTop: 12 }}>الهدف: احتواء المشكلة ومنعها من إسقاط الكل</div>
    </SceneCard>
    <div style={{ position: "absolute", left: 0, right: 0, top: 525, textAlign: "center", color: BRAND.success, fontSize: 22, fontWeight: 900, opacity: insight }}>عطل واحد مايبقاش سبب انهيار المنظومة كلها</div>
  </div>;
};
