import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const RedundancyFailoverScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const primary = sceneProgress(localSeconds, 0.3, 3);
  const backup = sceneProgress(localSeconds, 4, 9);
  const detect = sceneProgress(localSeconds, 9, 14);
  const switchPath = sceneProgress(localSeconds, 14, 20);
  const serving = sceneProgress(localSeconds, 20, 26);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>REDUNDANCY & FAILOVER</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>لو مورد وقع.. فيه بديل يقدر يكمل</div>
      </div>
      <SceneCard x={830} y={285} width={300} height={135} accent opacity={primary}>
        <SceneLabel color={BRAND.accent}>PRIMARY</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>المورد الأساسي</div>
        <div style={{ color: BRAND.success, fontSize: 14, textAlign: "center", marginTop: 8 }}>ACTIVE</div>
      </SceneCard>
      <SceneCard x={150} y={285} width={300} height={135} opacity={backup}>
        <SceneLabel color={BRAND.success}>REDUNDANT RESOURCE</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>مورد بديل</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 8 }}>READY</div>
      </SceneCard>
      <SceneArrow x1={820} y1={350} x2={465} y2={350} progress={detect} color={BRAND.accent} />
      <div style={{ position: "absolute", left: 510, top: 285, width: 260, height: 110, borderRadius: 20, border: `1px solid ${BRAND.border}`, background: BRAND.surface, display: "grid", placeItems: "center", opacity: detect }}>
        <div>
          <SceneLabel>HEALTH CHECK</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900, textAlign: "center" }}>اكتشاف العطل</div>
        </div>
      </div>
      <SceneArrow x1={500} y1={420} x2={360} y2={500} progress={switchPath} color={BRAND.success} />
      <div style={{ position: "absolute", left: 450, top: 490, width: 380, height: 80, borderRadius: 18, border: `1px solid ${BRAND.success}`, background: BRAND.success + "12", display: "grid", placeItems: "center", opacity: serving }}>
        <div>
          <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 12, textAlign: "center" }}>FAILOVER</div>
          <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900 }}>تحويل الخدمة للبديل</div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 610, textAlign: "center", color: BRAND.muted, fontSize: 16, opacity: serving }}>
        وجود بديل يقلل احتمال توقف الخدمة بالكامل
      </div>
    </div>
  );
};
