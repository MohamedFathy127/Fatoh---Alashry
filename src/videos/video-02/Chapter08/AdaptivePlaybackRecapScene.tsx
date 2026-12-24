import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const AdaptivePlaybackRecapScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const quality = sceneProgress(localSeconds, 1.8, 2.55);
  const titleIn = prog(localSeconds, 0, 0.45);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>الفيديو بيوصلك أجزاء.. والجودة بتتأقلم</div>
      </div>

      <div style={{ position: "absolute", left: 265, top: 315, display: "flex", gap: 12, direction: "ltr" }}>
        {["SEG 01", "SEG 02", "SEG 03", "SEG 04"].map((s, i) => {
          const segIn = prog(localSeconds, 0.2 + i * 0.12, 0.7 + i * 0.12);
          return (
            <div
              key={s}
              style={{
                width: 130,
                height: 105,
                borderRadius: 17,
                border: `1px solid ${BRAND.border}`,
                background: BRAND.surface,
                display: "grid",
                placeItems: "center",
                color: BRAND.text,
                fontFamily: BRAND.fontMono,
                fontWeight: 800,
                ...enterStyle(segIn, { dy: 16, scaleFrom: 0.75 }),
              }}
            >
              {s}
            </div>
          );
        })}
      </div>

      <StageSvg>
        <FlowPath
          x1={820}
          y1={365}
          x2={930}
          y2={365}
          curve={-14}
          color={BRAND.success}
          progress={quality}
          seconds={localSeconds}
          packets={2}
          speed={1.4}
        />
      </StageSvg>

      <MotionLayer
        progress={quality}
        dx={20}
        dy={8}
        scaleFrom={0.86}
        origin={{ x: 1060, y: 365 }}
      >
        <SceneCard x={950} y={290} width={220} height={150} accent>
          <SceneLabel color={BRAND.accent}>ADAPTIVE</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center", marginTop: 17 }}>جودة مناسبة</div>
          <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, textAlign: "center", marginTop: 12 }}>AUTO</div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 520, color: BRAND.muted, textAlign: "center", fontSize: 18, ...enterStyle(quality, { dy: 12 }) }}>
        حسب سرعة الاتصال وظروف التشغيل
      </div>
    </div>
  );
};
