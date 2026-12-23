import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const AutoScalingScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const high = sceneProgress(localSeconds, 0.2, 3.5);
  const scaleOut = sceneProgress(localSeconds, 3.5, 7);
  const scaleIn = sceneProgress(localSeconds, 7, 11.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>AUTO-SCALING</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900 }}>الموارد تزيد أو تقل حسب احتياج النظام</div>
      </div>
      <SceneCard x={475} y={280} width={330} height={155} accent opacity={high}>
        <SceneLabel color={BRAND.accent}>DEMAND SIGNAL</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 26, fontWeight: 900, textAlign: "center", marginTop: 18 }}>حجم الطلب</div>
        <div style={{ color: BRAND.muted, textAlign: "center", marginTop: 9 }}>مراقبة الاستخدام</div>
      </SceneCard>
      <SceneArrow x1={820} y1={355} x2={910} y2={355} progress={scaleOut} color={BRAND.success} />
      <div style={{ position: "absolute", left: 940, top: 270, width: 250, display: "flex", flexWrap: "wrap", gap: 12, opacity: scaleOut }}>
        {[1, 2, 3, 4, 5, 6].map((n) => <div key={n} style={{ width: 72, height: 68, borderRadius: 14, border: `1px solid ${BRAND.success}70`, background: BRAND.success + "12", display: "grid", placeItems: "center", color: BRAND.success, fontFamily: BRAND.fontMono }}>S{n}</div>)}
      </div>
      <div style={{ position: "absolute", left: 390, top: 485, width: 500, display: "flex", justifyContent: "center", gap: 20, opacity: scaleIn }}>
        <div style={{ padding: "13px 24px", borderRadius: 14, background: BRAND.success + "15", color: BRAND.success, fontFamily: BRAND.fontMono, fontWeight: 800 }}>SCALE OUT ↑</div>
        <div style={{ padding: "13px 24px", borderRadius: 14, background: BRAND.warning + "15", color: BRAND.warning, fontFamily: BRAND.fontMono, fontWeight: 800 }}>SCALE IN ↓</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 565, textAlign: "center", color: BRAND.muted, fontSize: 17, opacity: scaleIn }}>
        بشرط إن البنية تكون مجهزة لدعم التغيير التلقائي
      </div>
    </div>
  );
};
