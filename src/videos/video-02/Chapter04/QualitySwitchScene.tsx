import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const QualitySwitchScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const first = sceneProgress(localSeconds, 0.5, 2.5);
  const second = sceneProgress(localSeconds, 2.5, 5);
  const finish = sceneProgress(localSeconds, 5, 7.5);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>الجودة ممكن تعلى أو تقل من غير ما نعيد الفيديو</div>
      </div>

      <MotionLayer
        progress={prog(localSeconds, 0.15, 0.85)}
        dy={18}
        scaleFrom={0.93}
        origin={{ x: 640, y: 375 }}
      >
        <SceneCard x={350} y={262} width={580} height={226} accent>
          <SceneLabel>PLAYBACK QUALITY</SceneLabel>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 22, marginTop: 20 }}>
            <div
              style={{
                width: 130,
                height: 88,
                borderRadius: 13,
                border: `2px solid ${BRAND.success}`,
                background: BRAND.success + "12",
                display: "grid",
                placeItems: "center",
                ...enterStyle(first, { dy: 8, scaleFrom: 0.82 }),
              }}
            >
              <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 24, fontWeight: 800 }}>1080p</div>
            </div>
            <div
              style={{
                color: BRAND.muted,
                fontSize: 28,
                opacity: 0.35 + second * 0.65,
                transform: `translateX(${(1 - second) * 10}px)`,
              }}
            >
              ←
            </div>
            <div
              style={{
                width: 130,
                height: 88,
                borderRadius: 13,
                border: `2px solid ${BRAND.warning}`,
                background: BRAND.warning + "12",
                display: "grid",
                placeItems: "center",
                boxShadow: `0 0 ${second * 16}px ${BRAND.warning}30`,
                ...enterStyle(second, { dx: 16, scaleFrom: 0.82 }),
              }}
            >
              <div style={{ color: BRAND.warning, fontFamily: BRAND.fontMono, fontSize: 24, fontWeight: 800 }}>360p</div>
            </div>
          </div>
          <div style={{ color: BRAND.text, fontSize: 16, fontWeight: 800, textAlign: "center", marginTop: 14, ...enterStyle(finish, { dy: 10 }) }}>استمرار المشاهدة بأقل تقطيع</div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 540, textAlign: "center", color: BRAND.muted, fontSize: 17, ...enterStyle(prog(localSeconds, 5.1, 6.3), { dy: 12 }) }}>
        الهدف مش أعلى جودة دائمًا.. الهدف أفضل تشغيل ممكن
      </div>
    </div>
  );
};
