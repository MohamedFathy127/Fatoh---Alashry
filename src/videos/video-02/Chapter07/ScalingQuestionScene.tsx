import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const ScalingQuestionScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const demand = sceneProgress(localSeconds, 0.2, 2.5);
  const question = sceneProgress(localSeconds, 2.5, 6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 135, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>THE GROWING DEMAND</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900 }}>المستخدمين والطلبات بيزيدوا باستمرار</div>
      </div>
      <SceneCard x={350} y={275} width={580} height={190} accent opacity={demand}>
        <SceneLabel color={BRAND.accent}>TRAFFIC GROWTH</SceneLabel>
        <div style={{ display: "flex", alignItems: "end", justifyContent: "center", gap: 20, height: 92, direction: "ltr" }}>
          {[34, 52, 72, 92].map((height, i) => <div key={i} style={{ width: 62, height: height * (0.35 + demand * 0.65), borderRadius: "10px 10px 3px 3px", background: i === 3 ? BRAND.accent : BRAND.border }} />)}
        </div>
        <div style={{ color: BRAND.muted, textAlign: "center", marginTop: 12, fontSize: 15 }}>مشاهدات أكتر · محتوى أكتر · طلبات أكتر</div>
      </SceneCard>
      <div style={{ position: "absolute", left: 0, right: 0, top: 535, textAlign: "center", color: BRAND.text, fontSize: 23, fontWeight: 900, opacity: question }}>
        إزاي النظام يستوعب الزيادة دي من غير ما يختنق؟
      </div>
    </div>
  );
};
