import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, enterStyle, prog } from "../Chapter01/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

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
        origin={{ x: 880, y: 370 }}
      >
        <SceneCard x={730} y={285} width={300} height={170} accent>
          <SceneLabel color={BRAND.accent}>ONE KITCHEN</SceneLabel>
          <div style={{ fontSize: 27, fontWeight: 900, color: BRAND.text, textAlign: "center", marginTop: 18 }}>مطبخ واحد</div>
          <div style={{ color: BRAND.warning, textAlign: "center", marginTop: 12 }}>طلبات كتير</div>
        </SceneCard>
      </MotionLayer>

      {[0, 1, 2].map((n) => {
        const extraIn = sceneProgress(localSeconds, 1.6 + n * 0.35, 2.75 + n * 0.35);
        const centerX = 155 + n * 235 + 102.5;
        return (
          <MotionLayer
            key={n}
            progress={extraIn}
            dy={22}
            scaleFrom={0.86}
            origin={{ x: centerX, y: 370 }}
          >
            <SceneCard x={155 + n * 235} y={285} width={205} height={170}>
              <SceneLabel>NEW LINE 0{n + 1}</SceneLabel>
              <div style={{ fontSize: 24, fontWeight: 900, color: BRAND.text, textAlign: "center", marginTop: 18 }}>خط شغل إضافي</div>
              <div style={{ color: BRAND.success, textAlign: "center", marginTop: 12 }}>سعة جديدة</div>
            </SceneCard>
          </MotionLayer>
        );
      })}

      <div style={{ position: "absolute", left: 0, right: 0, top: 525, textAlign: "center", color: BRAND.muted, fontSize: 19, ...enterStyle(footerIn, { dy: 12 }) }}>
        قابلية التوسع: زيادة القدرة مع نمو الاحتياج
      </div>
    </div>
  );
};
