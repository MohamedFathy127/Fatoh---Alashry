import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const FailureRealityScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const system = sceneProgress(localSeconds, 0.2, 1.8);
  const warning = sceneProgress(localSeconds, 1.8, 3.5);
  const message = sceneProgress(localSeconds, 3.5, 6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 135, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>NO SYSTEM IS FAILURE-PROOF</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900 }}>حتى الأنظمة الكبيرة ممكن تتعطل</div>
      </div>
      <SceneCard x={430} y={260} width={420} height={180} accent opacity={system}>
        <SceneLabel color={BRAND.accent}>A COMPLEX SERVICE</SceneLabel>
        <div style={{ display: "flex", justifyContent: "center", gap: 13, direction: "ltr", marginTop: 20 }}>
          {[0, 1, 2].map((n) => (
            <div key={n} style={{ width: 76, height: 68, borderRadius: 15, border: `1px solid ${BRAND.border}`, background: BRAND.background, display: "grid", placeItems: "center", color: BRAND.text, fontFamily: BRAND.fontMono, fontSize: 18 }}>S{n + 1}</div>
          ))}
        </div>
        <div style={{ color: BRAND.muted, textAlign: "center", fontSize: 15, marginTop: 16 }}>أجزاء كتير بتشتغل مع بعض</div>
      </SceneCard>
      <div style={{ position: "absolute", left: 500, top: 470, width: 280, height: 54, borderRadius: 15, border: `1px solid ${BRAND.accent}`, background: BRAND.accent + "15", display: "grid", placeItems: "center", color: BRAND.accent, fontFamily: BRAND.fontMono, fontWeight: 800, opacity: warning }}>
        ⚠ COMPONENT FAILURE
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 565, textAlign: "center", color: BRAND.text, fontSize: 22, fontWeight: 900, opacity: message }}>
        السؤال مش إزاي نمنع كل عطل.. لكن إزاي نحتويه
      </div>
    </div>
  );
};
