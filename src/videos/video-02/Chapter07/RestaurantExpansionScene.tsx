import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const RestaurantExpansionScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const first = sceneProgress(localSeconds, 0.1, 1.6);
  const extra = sceneProgress(localSeconds, 1.6, 4.8);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>SCALABILITY</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900 }}>بدل ما نضغط على مطبخ واحد.. نفتح مطابخ إضافية</div>
      </div>
      <SceneCard x={730} y={285} width={300} height={170} accent opacity={first}>
        <SceneLabel color={BRAND.accent}>ONE KITCHEN</SceneLabel>
        <div style={{ fontSize: 27, fontWeight: 900, color: BRAND.text, textAlign: "center", marginTop: 18 }}>مطبخ واحد</div>
        <div style={{ color: BRAND.warning, textAlign: "center", marginTop: 12 }}>طلبات كتير</div>
      </SceneCard>
      {[0, 1, 2].map((n) => (
        <SceneCard key={n} x={155 + n * 235} y={285} width={205} height={170} opacity={extra}>
          <SceneLabel>NEW LINE 0{n + 1}</SceneLabel>
          <div style={{ fontSize: 24, fontWeight: 900, color: BRAND.text, textAlign: "center", marginTop: 18 }}>خط شغل إضافي</div>
          <div style={{ color: BRAND.success, textAlign: "center", marginTop: 12 }}>سعة جديدة</div>
        </SceneCard>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, top: 525, textAlign: "center", color: BRAND.muted, fontSize: 19, opacity: extra }}>
        قابلية التوسع: زيادة القدرة مع نمو الاحتياج
      </div>
    </div>
  );
};
