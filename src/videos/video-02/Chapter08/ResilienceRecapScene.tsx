import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel } from "../../../brand/scene/Shared";

const LAYERS = ["Load Balancing", "Failover", "Scaling"];

export const ResilienceRecapScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const titleIn = prog(localSeconds, 0, 0.5);
  const noteIn = prog(localSeconds, 2.8, 4.1);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 140, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>وفي الخلفية.. المنظومة بتحمي نفسها وتكبر</div>
      </div>

      {LAYERS.map((label, i) => {
        const cardIn = prog(localSeconds, 0.1 + i * 0.25, 0.65 + i * 0.25);
        const x = 170 + i * 330;
        return (
          <MotionLayer
            key={label}
            progress={cardIn}
            dy={20}
            scaleFrom={0.9}
            origin={{ x: x + 135, y: 375 }}
          >
            <SceneCard x={x} y={305} width={270} height={140} accent={i === 1}>
              <SceneLabel color={i === 1 ? BRAND.success : BRAND.muted}>SYSTEM LAYER 0{i + 1}</SceneLabel>
              <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center", marginTop: 20 }}>{label}</div>
            </SceneCard>
          </MotionLayer>
        );
      })}

      <div style={{ position: "absolute", left: 0, right: 0, top: 510, textAlign: "center", color: BRAND.muted, fontSize: 18, ...enterStyle(noteIn, { dy: 12 }) }}>
        توزيع أحمال · بدائل للأعطال · سعة تتكيف مع الطلب
      </div>
    </div>
  );
};
