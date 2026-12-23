import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const GracefulDegradationScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const full = sceneProgress(localSeconds, 0.2, 2);
  const reduced = sceneProgress(localSeconds, 2, 4.5);
  const insight = sceneProgress(localSeconds, 4.5, 8);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>GRACEFUL DEGRADATION</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>مش لازم كل حاجة تشتغل بكامل إمكانياتها</div>
      </div>
      <SceneCard x={710} y={270} width={360} height={205} accent opacity={full}>
        <SceneLabel color={BRAND.success}>NORMAL OPERATION</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 26, fontWeight: 900, textAlign: "center", marginTop: 14 }}>الخدمة كاملة</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 24, direction: "ltr" }}>
          {["VIDEO", "CHAT", "RECO"].map((item) => <div key={item} style={{ padding: "10px 12px", borderRadius: 10, background: BRAND.success + "18", color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 12 }}>{item}</div>)}
        </div>
      </SceneCard>
      <div style={{ position: "absolute", left: 610, top: 350, color: BRAND.muted, fontSize: 32, opacity: reduced }}>←</div>
      <SceneCard x={180} y={270} width={360} height={205} opacity={reduced}>
        <SceneLabel color={BRAND.warning}>DEGRADED MODE</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 26, fontWeight: 900, textAlign: "center", marginTop: 14 }}>الأساسيات مستمرة</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 24, direction: "ltr" }}>
          <div style={{ padding: "10px 12px", borderRadius: 10, background: BRAND.success + "18", color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 12 }}>VIDEO</div>
          <div style={{ padding: "10px 12px", borderRadius: 10, background: BRAND.warning + "18", color: BRAND.warning, fontFamily: BRAND.fontMono, fontSize: 12 }}>EXTRAS OFF</div>
        </div>
      </SceneCard>
      <div style={{ position: "absolute", left: 0, right: 0, top: 545, textAlign: "center", color: BRAND.text, fontSize: 21, fontWeight: 900, opacity: insight }}>
        تقليل بعض المميزات أفضل من انهيار الخدمة كلها
      </div>
    </div>
  );
};
