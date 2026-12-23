import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const ReliabilityEngineeringScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const monitor = sceneProgress(localSeconds, 0.3, 3);
  const detect = sceneProgress(localSeconds, 3, 6);
  const respond = sceneProgress(localSeconds, 6, 10);
  const repeat = sceneProgress(localSeconds, 10, 14);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 125, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>SITE RELIABILITY ENGINEERING · SRE</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>الاعتمادية شغل مستمر.. مش إعداد مرة واحدة</div>
      </div>
      <SceneCard x={850} y={300} width={250} height={145} accent opacity={monitor}>
        <SceneLabel color={BRAND.accent}>01 · OBSERVE</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>مراقبة الأداء</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 9 }}>Metrics & Signals</div>
      </SceneCard>
      <SceneArrow x1={840} y1={370} x2={735} y2={370} progress={detect} />
      <SceneCard x={485} y={300} width={250} height={145} opacity={detect}>
        <SceneLabel color={BRAND.warning}>02 · DETECT</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>اكتشاف المشكلة</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 9 }}>Alerts & Diagnosis</div>
      </SceneCard>
      <SceneArrow x1={475} y1={370} x2={370} y2={370} progress={respond} color={BRAND.success} />
      <SceneCard x={120} y={300} width={250} height={145} opacity={respond}>
        <SceneLabel color={BRAND.success}>03 · IMPROVE</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>استجابة واختبار</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 9 }}>Response & Testing</div>
      </SceneCard>
      <div style={{ position: "absolute", left: 0, right: 0, top: 515, textAlign: "center", color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 17, fontWeight: 800, opacity: repeat }}>
        OBSERVE → DETECT → RESPOND → LEARN ↻
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 565, textAlign: "center", color: BRAND.text, fontSize: 20, fontWeight: 900, opacity: repeat }}>
        نراقب، نختبر، نتعلم.. ونحسّن باستمرار
      </div>
    </div>
  );
};
