import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const ResilienceRecapScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const flow = sceneProgress(localSeconds, 0.1, 2.8);
  const items = sceneProgress(localSeconds, 2.8, 5.5);
  return <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center" }}>
      <SceneLabel color={BRAND.accent}>THE JOURNEY · 04</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900 }}>وفي الخلفية.. المنظومة بتحمي نفسها وتكبر</div>
    </div>
    <div style={{ position: "absolute", left: 170, top: 305, display: "flex", alignItems: "center", gap: 18, opacity: flow }}>
      {["Load Balancing","Failover","Scaling"].map((label,i)=><React.Fragment key={label}>
        <SceneCard x={i*330} y={0} width={270} height={140} accent={i===1}>
          <SceneLabel color={i===1?BRAND.success:BRAND.muted}>SYSTEM LAYER 0{i+1}</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center", marginTop: 20 }}>{label}</div>
        </SceneCard>
      </React.Fragment>)}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 510, textAlign: "center", color: BRAND.muted, fontSize: 18, opacity: items }}>توزيع أحمال · بدائل للأعطال · سعة تتكيف مع الطلب</div>
  </div>;
};
