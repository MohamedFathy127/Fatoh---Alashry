import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const DistributionFactorsScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const load = sceneProgress(localSeconds, 0.3, 2);
  const health = sceneProgress(localSeconds, 2, 4);
  const capacity = sceneProgress(localSeconds, 4, 6.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 132, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>HOW IS TRAFFIC DISTRIBUTED?</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>التوزيع ممكن يراعي أكتر من عامل</div>
      </div>
      <SceneCard x={100} y={285} width={320} height={205} opacity={load}>
        <SceneLabel color={BRAND.accent}>REQUEST LOAD</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 20 }}>عدد الطلبات</div>
        <div style={{ color: BRAND.muted, fontSize: 15, textAlign: "center", marginTop: 10 }}>حجم الشغل اللي داخل</div>
        <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 22, fontWeight: 800, textAlign: "center", marginTop: 17 }}>LOAD</div>
      </SceneCard>
      <SceneCard x={480} y={285} width={320} height={205} opacity={health}>
        <SceneLabel color={BRAND.success}>SERVER HEALTH</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 20 }}>حالة السيرفر</div>
        <div style={{ color: BRAND.muted, fontSize: 15, textAlign: "center", marginTop: 10 }}>هل المورد سليم ومستجيب؟</div>
        <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 22, fontWeight: 800, textAlign: "center", marginTop: 17 }}>HEALTH</div>
      </SceneCard>
      <SceneCard x={860} y={285} width={320} height={205} opacity={capacity}>
        <SceneLabel color={BRAND.warning}>AVAILABLE CAPACITY</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 20 }}>السعة المتاحة</div>
        <div style={{ color: BRAND.muted, fontSize: 15, textAlign: "center", marginTop: 10 }}>يقدر يستقبل شغل قد إيه؟</div>
        <div style={{ color: BRAND.warning, fontFamily: BRAND.fontMono, fontSize: 22, fontWeight: 800, textAlign: "center", marginTop: 17 }}>CAPACITY</div>
      </SceneCard>
      <div style={{ position: "absolute", left: 0, right: 0, top: 545, textAlign: "center", color: BRAND.muted, fontSize: 17 }}>
        التفاصيل بتختلف حسب تصميم نظام توزيع الأحمال
      </div>
    </div>
  );
};
