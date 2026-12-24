import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const NotFailureProofScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const warning = sceneProgress(localSeconds, 0.2, 2);
  const insight = sceneProgress(localSeconds, 2, 5.5);
  const titleIn = prog(localSeconds, 0, 0.55);
  const glow = 0.5 + 0.5 * Math.abs(Math.sin(localSeconds * 2.2));

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 33, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>هل يوتيوب مستحيل يقع؟ لأ.</div>
      </div>

      <MotionLayer
        progress={warning}
        dy={18}
        scaleFrom={0.92}
        origin={{ x: 640, y: 362.5 }}
      >
        <SceneCard x={390} y={280} width={500} height={165} accent>
          <SceneLabel color={BRAND.accent}>NO SYSTEM IS PERFECT</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 27, fontWeight: 900, textAlign: "center", marginTop: 18 }}>مفيش نظام كبير مضمون ضد كل الأعطال</div>
          <div style={{ color: BRAND.muted, fontSize: 16, textAlign: "center", marginTop: 12 }}>الهدف: احتواء المشكلة ومنعها من إسقاط الكل</div>
        </SceneCard>
      </MotionLayer>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 525,
          textAlign: "center",
          color: BRAND.success,
          fontSize: 22,
          fontWeight: 900,
          textShadow: `0 0 ${6 + glow * 12}px ${BRAND.success}40`,
          ...enterStyle(insight, { dy: 14, scaleFrom: 0.96 }),
        }}
      >
        عطل واحد مايبقاش سبب انهيار المنظومة كلها
      </div>
    </div>
  );
};
