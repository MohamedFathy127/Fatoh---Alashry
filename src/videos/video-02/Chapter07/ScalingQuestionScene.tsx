import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const ScalingQuestionScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const demand = sceneProgress(localSeconds, 0.2, 2.5);
  const question = sceneProgress(localSeconds, 2.5, 6);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 135, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>المستخدمين والطلبات بيزيدوا باستمرار</div>
      </div>

      <MotionLayer
        progress={prog(localSeconds, 0.15, 0.85)}
        dy={18}
        scaleFrom={0.93}
        origin={{ x: 640, y: 370 }}
      >
        <SceneCard x={350} y={275} width={580} height={190} accent>
          <SceneLabel color={BRAND.accent}>TRAFFIC GROWTH</SceneLabel>
          <div style={{ display: "flex", alignItems: "end", justifyContent: "center", gap: 20, height: 92, direction: "ltr" }}>
            {[34, 52, 72, 92].map((height, i) => {
              const barIn = sceneProgress(localSeconds, 0.3 + i * 0.16, 2.0 + i * 0.16);
              const eased = easeOutCubic(barIn);
              return (
                <div
                  key={i}
                  style={{
                    width: 62,
                    height: height * (0.35 + demand * 0.65) * (0.25 + eased * 0.75),
                    borderRadius: "10px 10px 3px 3px",
                    background: i === 3 ? BRAND.accent : BRAND.border,
                    opacity: clamp01(barIn),
                    boxShadow: i === 3 ? `0 0 ${12 * clamp01(barIn)}px ${BRAND.accent}55` : "none",
                    transform: `scaleX(${0.85 + eased * 0.15})`,
                  }}
                />
              );
            })}
          </div>
          <div style={{ color: BRAND.muted, textAlign: "center", marginTop: 12, fontSize: 15 }}>مشاهدات أكتر · محتوى أكتر · طلبات أكتر</div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 535, textAlign: "center", color: BRAND.text, fontSize: 23, fontWeight: 900, ...enterStyle(question, { dy: 14, scaleFrom: 0.96 }) }}>
        إزاي النظام يستوعب الزيادة دي من غير ما يختنق؟
      </div>
    </div>
  );
};
