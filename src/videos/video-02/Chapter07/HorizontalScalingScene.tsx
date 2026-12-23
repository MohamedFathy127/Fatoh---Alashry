import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const HorizontalScalingScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const single = sceneProgress(localSeconds, 0.2, 2.2);
  const nodes = sceneProgress(localSeconds, 2.2, 6.5);
  const flow = sceneProgress(localSeconds, 6.5, 9.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 135, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>HORIZONTAL SCALING</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900 }}>نزود عدد الأجهزة اللي بتشارك في الشغل</div>
      </div>
      <SceneCard x={485} y={275} width={310} height={145} opacity={single}>
        <SceneLabel>BEFORE</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 20 }}>سيرفر واحد</div>
        <div style={{ color: BRAND.warning, textAlign: "center", marginTop: 10 }}>حمل مركز</div>
      </SceneCard>
      <SceneArrow x1={800} y1={350} x2={900} y2={350} progress={nodes} />
      <div style={{ position: "absolute", left: 930, top: 250, width: 270, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14, opacity: nodes }}>
        {[1, 2, 3, 4].map((n) => <div key={n} style={{ height: 92, borderRadius: 17, border: `1px solid ${BRAND.border}`, background: BRAND.surface, display: "grid", placeItems: "center", color: BRAND.text, fontFamily: BRAND.fontMono, fontSize: 20 }}>NODE 0{n}</div>)}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", opacity: flow }}>
        <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 14, fontWeight: 800 }}>MORE NODES · SHARED WORKLOAD</div>
        <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, marginTop: 10 }}>مش لازم نعتمد على جهاز واحد أقوى وخلاص</div>
      </div>
    </div>
  );
};
