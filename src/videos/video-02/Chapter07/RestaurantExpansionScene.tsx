import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

const LINE_CARDS = [0, 1, 2].map((n) => ({
  x: 70 + n * 273,
  y: 264,
  width: 253,
  height: 196,
}));

export const RestaurantExpansionScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const first = sceneProgress(localSeconds, 0.1, 1.6);
  const titleIn = prog(localSeconds, 0, 0.5);
  const footerIn = prog(localSeconds, 4.3, 5.4);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>بدل ما نضغط على مطبخ واحد.. نفتح مطابخ إضافية</div>
      </div>

      <MotionLayer
        progress={first}
        dx={26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 1040, y: 362 }}
      >
        <SceneCard x={900} y={264} width={280} height={196} accent>
          <SceneLabel color={BRAND.accent}>ONE KITCHEN</SceneLabel>
          <div style={{ fontSize: 27, fontWeight: 900, color: BRAND.text, textAlign: "center", marginTop: 14 }}>مطبخ واحد</div>
          <div style={{ color: BRAND.warning, textAlign: "center", marginTop: 8 }}>طلبات كتير</div>
        </SceneCard>
      </MotionLayer>

      {LINE_CARDS.map((card, n) => {
        const extraIn = sceneProgress(localSeconds, 1.6 + n * 0.35, 2.75 + n * 0.35);
        return (
          <MotionLayer
            key={n}
            progress={extraIn}
            dy={22}
            scaleFrom={0.86}
            origin={{ x: card.x + card.width / 2, y: card.y + card.height / 2 }}
          >
            <SceneCard x={card.x} y={card.y} width={card.width} height={card.height}>
              <SceneLabel>NEW LINE 0{n + 1}</SceneLabel>
              <div style={{ fontSize: 23, fontWeight: 900, color: BRAND.text, textAlign: "center", marginTop: 14 }}>خط شغل إضافي</div>
              <div style={{ color: BRAND.success, textAlign: "center", marginTop: 8 }}>سعة جديدة</div>
            </SceneCard>
          </MotionLayer>
        );
      })}

      <div style={{ position: "absolute", left: 0, right: 0, top: 496, textAlign: "center", color: BRAND.muted, fontSize: 19, ...enterStyle(footerIn, { dy: 12 }) }}>
        قابلية التوسع: زيادة القدرة مع نمو الاحتياج
      </div>
    </div>
  );
};
