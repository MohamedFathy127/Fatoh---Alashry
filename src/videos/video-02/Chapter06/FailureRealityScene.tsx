import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const FailureRealityScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const system = sceneProgress(localSeconds, 0.2, 1.8);
  const warning = sceneProgress(localSeconds, 1.8, 3.5);
  const message = sceneProgress(localSeconds, 3.5, 6);
  const titleIn = prog(localSeconds, 0, 0.55);
  const warningEase = easeOutCubic(warning);
  const shake = (1 - warning) * Math.sin(localSeconds * 38) * 4;
  const pulse = Math.abs(Math.sin(localSeconds * 5));

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 135, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>حتى الأنظمة الكبيرة ممكن تتعطل</div>
      </div>

      <MotionLayer
        progress={system}
        dy={18}
        scaleFrom={0.92}
        origin={{ x: 640, y: 350 }}
      >
        <SceneCard x={430} y={260} width={420} height={180} accent>
          <SceneLabel color={BRAND.accent}>A COMPLEX SERVICE</SceneLabel>
          <div style={{ display: "flex", justifyContent: "center", gap: 13, direction: "ltr", marginTop: 20 }}>
            {[0, 1, 2].map((n) => {
              const serverIn = prog(localSeconds, 0.35 + n * 0.14, 0.85 + n * 0.14);
              const failing = n === 1 && warning > 0;
              return (
                <div
                  key={n}
                  style={{
                    width: 76,
                    height: 68,
                    borderRadius: 15,
                    border: `1px solid ${failing ? BRAND.accent : BRAND.border}`,
                    background: failing ? `${BRAND.accent}${Math.round(18 + pulse * 28).toString(16).padStart(2, "0")}` : BRAND.background,
                    display: "grid",
                    placeItems: "center",
                    color: failing ? BRAND.accent : BRAND.text,
                    fontFamily: BRAND.fontMono,
                    fontSize: 18,
                    ...enterStyle(serverIn, { dy: 12, scaleFrom: 0.7 }),
                  }}
                >
                  S{n + 1}
                </div>
              );
            })}
          </div>
          <div style={{ color: BRAND.muted, textAlign: "center", fontSize: 15, marginTop: 16 }}>أجزاء كتير بتشتغل مع بعض</div>
        </SceneCard>
      </MotionLayer>

      <div
        style={{
          position: "absolute",
          left: 500,
          top: 470,
          width: 280,
          height: 54,
          borderRadius: 15,
          border: `1px solid ${BRAND.accent}`,
          background: BRAND.accent + "15",
          display: "grid",
          placeItems: "center",
          color: BRAND.accent,
          fontFamily: BRAND.fontMono,
          fontWeight: 800,
          opacity: clamp01(warning),
          transform: `translate(${shake}px, ${(1 - warningEase) * 10}px) scale(${0.85 + warningEase * 0.15})`,
          boxShadow: `0 0 ${10 + pulse * 14}px ${BRAND.accent}30`,
        }}
      >
        ⚠ COMPONENT FAILURE
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 565, textAlign: "center", color: BRAND.text, fontSize: 22, fontWeight: 900, ...enterStyle(message, { dy: 14 }) }}>
        السؤال مش إزاي نمنع كل عطل.. لكن إزاي نحتويه
      </div>
    </div>
  );
};
