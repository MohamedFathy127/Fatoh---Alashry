import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, clamp01, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const BufferProblemScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const drop = sceneProgress(localSeconds, 2, 5);
  const buffer = sceneProgress(localSeconds, 5, 8);
  const titleIn = prog(localSeconds, 0, 0.6);
  const cardIn = prog(localSeconds, 0.15, 0.85);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>الإنترنت مش سرعته ثابتة طول الوقت</div>
      </div>

      <MotionLayer
        progress={cardIn}
        dy={18}
        scaleFrom={0.93}
        origin={{ x: 640, y: 360 }}
      >
        <SceneCard x={390} y={265} width={500} height={190} accent>
          <SceneLabel>PLAYBACK BUFFER</SceneLabel>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 15, marginTop: 18 }}>
            {[0, 1, 2, 3, 4, 5].map((n) => {
              const filled = clamp01(2 + (1 - drop) * 3 - n);
              return (
                <div
                  key={n}
                  style={{
                    width: 48,
                    height: 54,
                    borderRadius: 9,
                    border: `1px solid ${filled > 0.5 ? `${BRAND.success}90` : BRAND.border}`,
                    background: filled > 0 ? `rgba(16, 185, 129, ${0.08 + filled * 0.26})` : BRAND.background,
                    display: "grid",
                    placeItems: "center",
                    color: BRAND.text,
                    fontFamily: BRAND.fontMono,
                    fontSize: 12,
                    transform: `scale(${0.95 + filled * 0.07})`,
                    boxShadow: filled > 0.5 ? `0 0 ${filled * 12}px ${BRAND.success}25` : "none",
                  }}
                >
                  {n + 1}
                </div>
              );
            })}
          </div>
          <div style={{ color: BRAND.muted, textAlign: "center", fontSize: 14, marginTop: 18 }}>البيانات الجاهزة للتشغيل</div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", color: BRAND.warning, fontSize: 19, fontWeight: 800, ...enterStyle(drop, { dy: 14 }) }}>
        السرعة قلت → البيانات بتوصل أبطأ
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 550, textAlign: "center", color: BRAND.text, fontSize: 17, ...enterStyle(buffer, { dy: 14 }) }}>
        لو استمرينا بنفس الجودة، احتمال التقطيع يزيد
      </div>
    </div>
  );
};
