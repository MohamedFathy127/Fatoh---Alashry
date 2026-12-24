import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, sceneProgress } from "../../../brand/scene/Shared";

const CHECKS = ["مراقبة", "اختبار ضغط", "توقيت التوسع"];

export const ScalingDisciplineScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const insight = sceneProgress(localSeconds, 2.3, 4.8);
  const titleIn = prog(localSeconds, 0, 0.45);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 150, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>التوسع مش مجرد إضافة سيرفرات</div>
      </div>

      {CHECKS.map((item, i) => {
        const cardIn = prog(localSeconds, 0.1 + i * 0.18, 0.75 + i * 0.18);
        const x = 255 + i * 245;
        return (
          <MotionLayer
            key={item}
            progress={cardIn}
            dy={20}
            scaleFrom={0.88}
            origin={{ x: x + 110, y: 347.5 }}
          >
            <SceneCard x={x} y={285} width={220} height={125}>
              <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 12, textAlign: "center" }}>0{i + 1}</div>
              <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center", marginTop: 17 }}>{item}</div>
            </SceneCard>
          </MotionLayer>
        );
      })}

      <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", ...enterStyle(insight, { dy: 14 }) }}>
        <div style={{ color: BRAND.text, fontSize: 22, fontWeight: 900 }}>نمنع إن زيادة جزء تخنق جزء تاني</div>
        <div style={{ color: BRAND.accent, fontSize: 16, fontFamily: BRAND.fontMono, marginTop: 12, ...enterStyle(prog(localSeconds, 2.7, 3.6), { dy: 10 }) }}>PLAN · OBSERVE · TEST</div>
      </div>
    </div>
  );
};
