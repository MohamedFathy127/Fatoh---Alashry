import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const AdaptivePlaybackRecapScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const segments = sceneProgress(localSeconds, 0.2, 2.4);
  const quality = sceneProgress(localSeconds, 2.4, 4.5);
  return <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
      <SceneLabel color={BRAND.accent}>THE JOURNEY · 03</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900 }}>الفيديو بيوصلك أجزاء.. والجودة بتتأقلم</div>
    </div>
    <div style={{ position: "absolute", left: 265, top: 315, display: "flex", gap: 12, direction: "ltr", opacity: segments }}>
      {["SEG 01","SEG 02","SEG 03","SEG 04"].map((s,i)=><div key={s} style={{ width: 130, height: 105, borderRadius: 17, border: `1px solid ${BRAND.border}`, background: BRAND.surface, display: "grid", placeItems: "center", color: BRAND.text, fontFamily: BRAND.fontMono, fontWeight: 800 }}>{s}</div>)}
    </div>
    <SceneArrow x1={820} y1={365} x2={930} y2={365} progress={quality} color={BRAND.success}/>
    <SceneCard x={950} y={290} width={220} height={150} accent opacity={quality}>
      <SceneLabel color={BRAND.accent}>ADAPTIVE</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center", marginTop: 17 }}>جودة مناسبة</div>
      <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, textAlign: "center", marginTop: 12 }}>AUTO</div>
    </SceneCard>
    <div style={{ position: "absolute", left: 0, right: 0, top: 520, color: BRAND.muted, textAlign: "center", fontSize: 18, opacity: quality }}>حسب سرعة الاتصال وظروف التشغيل</div>
  </div>;
};
