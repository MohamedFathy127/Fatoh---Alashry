import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const ScalingDisciplineScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const checks = sceneProgress(localSeconds, 0.1, 2.3);
  const insight = sceneProgress(localSeconds, 2.3, 4.8);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>SCALE WITH CONTROL</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>التوسع مش مجرد إضافة سيرفرات</div>
      </div>
      <div style={{ position: "absolute", left: 255, top: 285, display: "flex", gap: 18, opacity: checks }}>
        {["مراقبة", "اختبار ضغط", "توقيت التوسع"].map((item, i) => (
          <SceneCard key={item} x={i * 245} y={0} width={220} height={125}>
            <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 12, textAlign: "center" }}>0{i + 1}</div>
            <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center", marginTop: 17 }}>{item}</div>
          </SceneCard>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", opacity: insight }}>
        <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900 }}>نمنع إن زيادة جزء تخنق جزء تاني</div>
        <div style={{ color: BRAND.accent, fontSize: 16, fontFamily: BRAND.fontMono, marginTop: 12 }}>PLAN · OBSERVE · TEST</div>
      </div>
    </div>
  );
};
