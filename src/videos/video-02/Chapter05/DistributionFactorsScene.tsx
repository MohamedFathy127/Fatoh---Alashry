import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const DistributionFactorsScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const load = sceneProgress(localSeconds, 0.3, 2);
  const health = sceneProgress(localSeconds, 2, 4);
  const capacity = sceneProgress(localSeconds, 4, 6.5);
  const factors = [
    { tag: "REQUEST LOAD", title: "عدد الطلبات", detail: "حجم الشغل اللي داخل", value: "72%", color: BRAND.accent, opacity: load },
    { tag: "SERVER HEALTH", title: "حالة السيرفر", detail: "هل المورد سليم ومستجيب؟", value: "OK", color: BRAND.success, opacity: health },
    { tag: "AVAILABLE CAPACITY", title: "السعة المتاحة", detail: "يقدر يستقبل شغل قد إيه؟", value: "38%", color: BRAND.warning, opacity: capacity },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 132, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>HOW IS TRAFFIC DISTRIBUTED?</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>التوزيع ممكن يراعي أكتر من عامل</div>
      </div>
      <div style={{ position: "absolute", left: 115, right: 115, top: 275, display: "flex", justifyContent: "center", gap: 24 }}>
        {factors.map((factor) => (
          <SceneCard key={factor.tag} x={0} y={0} width={310} height={205} opacity={factor.opacity}>
            <SceneLabel color={factor.color}>{factor.tag}</SceneLabel>
            <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 20 }}>{factor.title}</div>
            <div style={{ color: BRAND.muted, fontSize: 15, textAlign: "center", marginTop: 10 }}>{factor.detail}</div>
            <div style={{ color: factor.color, fontFamily: BRAND.fontMono, fontSize: 22, fontWeight: 800, textAlign: "center", marginTop: 17 }}>{factor.value}</div>
          </SceneCard>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 545, textAlign: "center", color: BRAND.muted, fontSize: 17 }}>
        التفاصيل بتختلف حسب تصميم نظام توزيع الأحمال
      </div>
    </div>
  );
};
