import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const NotOneBoxScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const first = sceneProgress(localSeconds, 0.3, 2);
  const second = sceneProgress(localSeconds, 2, 4);
  const third = sceneProgress(localSeconds, 4, 6.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>A DISTRIBUTED FUNCTION</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>مش لازم يكون جهاز واحد في مكان واحد</div>
      </div>
      <SceneCard x={790} y={295} width={300} height={100} accent opacity={first}>
        <SceneLabel color={BRAND.accent}>ENTRY LAYER</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900, textAlign: "center" }}>استقبال الطلب</div>
      </SceneCard>
      <SceneArrow x1={780} y1={345} x2={690} y2={345} progress={second} />
      <SceneCard x={440} y={295} width={270} height={100} opacity={second}>
        <SceneLabel>APPLICATION LAYER</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900, textAlign: "center" }}>توجيه داخلي</div>
      </SceneCard>
      <SceneArrow x1={430} y1={345} x2={330} y2={345} progress={third} color={BRAND.success} />
      <SceneCard x={75} y={245} width={260} height={200} opacity={third}>
        <SceneLabel color={BRAND.success}>SERVICE LAYER</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center", marginTop: 12 }}>مجموعة موارد</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 9, marginTop: 20, direction: "ltr" }}>
          {[0, 1, 2].map((n) => <div key={n} style={{ width: 48, height: 44, borderRadius: 10, border: `1px solid ${BRAND.border}`, background: BRAND.background, display: "grid", placeItems: "center", color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 13 }}>S{n + 1}</div>)}
        </div>
      </SceneCard>
      <div style={{ position: "absolute", left: 130, right: 130, top: 520, textAlign: "center", color: BRAND.muted, fontSize: 18, opacity: third }}>
        توزيع الحمل ممكن يحصل على مستويات مختلفة داخل بنية الخدمة
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 585, textAlign: "center", color: BRAND.text, fontSize: 22, fontWeight: 900, opacity: third }}>
        النتيجة: تقليل اختناق نقطة واحدة
      </div>
    </div>
  );
};
