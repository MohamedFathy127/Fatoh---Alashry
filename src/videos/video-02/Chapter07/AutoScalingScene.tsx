import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const AutoScalingScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const high = sceneProgress(localSeconds, 0.2, 3.5);
  const scaleIn = sceneProgress(localSeconds, 7, 11.5);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>الموارد تزيد أو تقل حسب احتياج النظام</div>
      </div>

      <MotionLayer
        progress={high}
        dy={18}
        scaleFrom={0.92}
        origin={{ x: 640, y: 357.5 }}
      >
        <SceneCard x={475} y={280} width={330} height={155} accent>
          <SceneLabel color={BRAND.accent}>DEMAND SIGNAL</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 26, fontWeight: 900, textAlign: "center", marginTop: 18 }}>حجم الطلب</div>
          <div style={{ color: BRAND.muted, textAlign: "center", marginTop: 9 }}>مراقبة الاستخدام</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath
          x1={820}
          y1={355}
          x2={910}
          y2={355}
          curve={-14}
          color={BRAND.success}
          progress={sceneProgress(localSeconds, 3.4, 5.2)}
          seconds={localSeconds}
          packets={2}
          speed={0.9}
        />
      </StageSvg>

      <div style={{ position: "absolute", left: 940, top: 270, width: 250, display: "flex", flexWrap: "wrap", gap: 12 }}>
        {[1, 2, 3, 4, 5, 6].map((n) => {
          const nodeIn = sceneProgress(localSeconds, 3.5 + (n - 1) * 0.14, 4.2 + (n - 1) * 0.14);
          const eased = easeOutCubic(nodeIn);
          const shrinking = n >= 4 ? scaleIn * 0.5 : scaleIn * 0.12;
          return (
            <div
              key={n}
              style={{
                width: 72,
                height: 68,
                borderRadius: 14,
                border: `1px solid ${BRAND.success}70`,
                background: BRAND.success + "12",
                display: "grid",
                placeItems: "center",
                color: BRAND.success,
                fontFamily: BRAND.fontMono,
                opacity: clamp01(nodeIn) * (1 - shrinking),
                transform: `translateY(${(1 - eased) * 12}px) scale(${(0.7 + eased * 0.3) * (1 - shrinking * 0.35)})`,
              }}
            >
              S{n}
            </div>
          );
        })}
      </div>

      <div style={{ position: "absolute", left: 390, top: 485, width: 500, display: "flex", justifyContent: "center", gap: 20 }}>
        <div style={{ padding: "13px 24px", borderRadius: 14, background: BRAND.success + "15", color: BRAND.success, fontFamily: BRAND.fontMono, fontWeight: 800, ...enterStyle(sceneProgress(localSeconds, 6.6, 7.5), { dy: 12, scaleFrom: 0.85 }) }}>SCALE OUT ↑</div>
        <div style={{ padding: "13px 24px", borderRadius: 14, background: BRAND.warning + "15", color: BRAND.warning, fontFamily: BRAND.fontMono, fontWeight: 800, ...enterStyle(sceneProgress(localSeconds, 7.1, 8.0), { dy: 12, scaleFrom: 0.85 }) }}>SCALE IN ↓</div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 565, textAlign: "center", color: BRAND.muted, fontSize: 17, ...enterStyle(prog(localSeconds, 8.0, 9.4), { dy: 12 }) }}>
        بشرط إن البنية تكون مجهزة لدعم التغيير التلقائي
      </div>
    </div>
  );
};
