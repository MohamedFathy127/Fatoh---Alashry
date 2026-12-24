import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const GracefulDegradationScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const full = sceneProgress(localSeconds, 0.2, 2);
  const reduced = sceneProgress(localSeconds, 2, 4.5);
  const insight = sceneProgress(localSeconds, 4.5, 8);
  const titleIn = prog(localSeconds, 0, 0.55);
  const arrowEase = easeOutCubic(reduced);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>مش لازم كل حاجة تشتغل بكامل إمكانياتها</div>
      </div>

      <MotionLayer
        progress={full}
        dx={26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 890, y: 372 }}
      >
        <SceneCard x={710} y={270} width={360} height={205} accent>
          <SceneLabel color={BRAND.success}>NORMAL OPERATION</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 26, fontWeight: 900, textAlign: "center", marginTop: 14 }}>الخدمة كاملة</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 24, direction: "ltr" }}>
            {["VIDEO", "CHAT", "REC"].map((item, index) => {
              const chipIn = prog(localSeconds, 0.4 + index * 0.14, 0.9 + index * 0.14);
              return (
                <div
                  key={item}
                  style={{
                    padding: "10px 12px",
                    borderRadius: 10,
                    background: BRAND.success + "18",
                    color: BRAND.success,
                    fontFamily: BRAND.fontMono,
                    fontSize: 12,
                    ...enterStyle(chipIn, { dy: 10, scaleFrom: 0.7 }),
                  }}
                >
                  {item}
                </div>
              );
            })}
          </div>
        </SceneCard>
      </MotionLayer>

      <div
        style={{
          position: "absolute",
          left: 610,
          top: 350,
          color: BRAND.muted,
          fontSize: 32,
          opacity: clamp01(reduced),
          transform: `translateX(${(1 - arrowEase) * -14}px) scale(${0.8 + arrowEase * 0.2})`,
        }}
      >
        ←
      </div>

      <MotionLayer
        progress={reduced}
        dx={-26}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 360, y: 372 }}
      >
        <SceneCard x={180} y={270} width={360} height={205}>
          <SceneLabel color={BRAND.warning}>DEGRADED MODE</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 26, fontWeight: 900, textAlign: "center", marginTop: 14 }}>الأساسيات مستمرة</div>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 24, direction: "ltr" }}>
            <div style={{ padding: "10px 12px", borderRadius: 10, background: BRAND.success + "18", color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 12, ...enterStyle(prog(localSeconds, 2.2, 2.75), { dy: 10, scaleFrom: 0.7 }) }}>VIDEO</div>
            <div style={{ padding: "10px 12px", borderRadius: 10, background: BRAND.warning + "18", color: BRAND.warning, fontFamily: BRAND.fontMono, fontSize: 12, ...enterStyle(prog(localSeconds, 2.4, 2.95), { dy: 10, scaleFrom: 0.7 }) }}>EXTRAS OFF</div>
          </div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 545, textAlign: "center", color: BRAND.text, fontSize: 21, fontWeight: 900, ...enterStyle(insight, { dy: 14 }) }}>
        تقليل بعض المميزات أفضل من انهيار الخدمة كلها
      </div>
    </div>
  );
};
