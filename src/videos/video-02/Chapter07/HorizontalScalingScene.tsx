import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, clamp01, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const HorizontalScalingScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const single = sceneProgress(localSeconds, 0.2, 2.2);
  const flow = sceneProgress(localSeconds, 6.5, 9.5);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 135, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>نزود عدد الأجهزة اللي بتشارك في الشغل</div>
      </div>

      <MotionLayer
        progress={single}
        dy={18}
        scaleFrom={0.92}
        origin={{ x: 640, y: 348 }}
      >
        <SceneCard x={485} y={258} width={310} height={180}>
          <SceneLabel>BEFORE</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 16 }}>سيرفر واحد</div>
          <div style={{ color: BRAND.warning, textAlign: "center", marginTop: 8 }}>حمل مركز</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath
          x1={800}
          y1={350}
          x2={900}
          y2={350}
          curve={-14}
          progress={sceneProgress(localSeconds, 2.0, 4.0)}
          seconds={localSeconds}
          packets={2}
          speed={0.9}
        />
      </StageSvg>

      <div style={{ position: "absolute", left: 930, top: 250, width: 270, display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 14 }}>
        {[1, 2, 3, 4].map((n) => {
          const nodeIn = sceneProgress(localSeconds, 2.2 + (n - 1) * 0.22, 3.15 + (n - 1) * 0.22);
          return (
            <div
              key={n}
              style={{
                height: 92,
                borderRadius: 17,
                border: `1px solid ${BRAND.border}`,
                background: BRAND.surface,
                display: "grid",
                placeItems: "center",
                color: BRAND.text,
                fontFamily: BRAND.fontMono,
                fontSize: 20,
                ...enterStyle(nodeIn, { dy: 14, scaleFrom: 0.82 }),
              }}
            >
              NODE 0{n}
            </div>
          );
        })}
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", opacity: clamp01(flow) }}>
        <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 14, fontWeight: 800, ...enterStyle(flow, { dy: 10 }) }}>MORE NODES · SHARED WORKLOAD</div>
        <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, marginTop: 10, ...enterStyle(prog(localSeconds, 6.8, 8.0), { dy: 12 }) }}>مش لازم نعتمد على جهاز واحد أقوى وخلاص</div>
      </div>
    </div>
  );
};
