import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

const FACTORS = [
  { x: 100, progress: (s: number) => sceneProgress(s, 0.3, 2), label: "REQUEST LOAD", labelColor: BRAND.accent, title: "عدد الطلبات", detail: "حجم الشغل اللي داخل", tag: "LOAD", tagColor: BRAND.accent },
  { x: 480, progress: (s: number) => sceneProgress(s, 2, 4), label: "SERVER HEALTH", labelColor: BRAND.success, title: "حالة السيرفر", detail: "هل المورد سليم ومستجيب؟", tag: "HEALTH", tagColor: BRAND.success },
  { x: 860, progress: (s: number) => sceneProgress(s, 4, 6.5), label: "AVAILABLE CAPACITY", labelColor: BRAND.warning, title: "السعة المتاحة", detail: "يقدر يستقبل شغل قد إيه؟", tag: "CAPACITY", tagColor: BRAND.warning },
];

export const DistributionFactorsScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 132, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>التوزيع ممكن يراعي أكتر من عامل</div>
      </div>

      {FACTORS.map((factor) => {
        const p = factor.progress(localSeconds);
        return (
          <MotionLayer
            key={factor.tag}
            progress={p}
            dy={22}
            scaleFrom={0.92}
            origin={{ x: factor.x + 160, y: 387 }}
          >
            <SceneCard x={factor.x} y={285} width={320} height={205}>
              <SceneLabel color={factor.labelColor}>{factor.label}</SceneLabel>
              <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 20 }}>{factor.title}</div>
              <div style={{ color: BRAND.muted, fontSize: 15, textAlign: "center", marginTop: 10 }}>{factor.detail}</div>
              <div style={{ color: factor.tagColor, fontFamily: BRAND.fontMono, fontSize: 22, fontWeight: 800, textAlign: "center", marginTop: 17 }}>{factor.tag}</div>
            </SceneCard>
          </MotionLayer>
        );
      })}

      <div style={{ position: "absolute", left: 0, right: 0, top: 545, textAlign: "center", color: BRAND.muted, fontSize: 17, ...enterStyle(prog(localSeconds, 5.8, 7.2), { dy: 12 }) }}>
        التفاصيل بتختلف حسب تصميم نظام توزيع الأحمال
      </div>
    </div>
  );
};
