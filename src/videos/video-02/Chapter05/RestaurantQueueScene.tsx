import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const RestaurantQueueScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const queue = sceneProgress(localSeconds, 0.4, 2.2);
  const overload = sceneProgress(localSeconds, 1.8, 3.8);
  const idle = sceneProgress(localSeconds, 4, 7);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 132, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>كل الزباين واقفين عند كاشير واحد</div>
      </div>

      <MotionLayer
        progress={queue}
        dx={24}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 910, y: 345 }}
      >
        <SceneCard x={760} y={268} width={300} height={154} accent>
          <SceneLabel color={BRAND.accent}>ONE CASHIER</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>كاشير واحد</div>
          <div style={{ color: BRAND.accent, fontSize: 14, textAlign: "center", marginTop: 8 }}>ضغط متراكم</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={queue}
        dx={-24}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 375, y: 350 }}
      >
        <SceneCard x={180} y={255} width={390} height={190}>
          <SceneLabel>WAITING CUSTOMERS</SceneLabel>
          <div style={{ display: "flex", justifyContent: "center", gap: 13, marginTop: 20, direction: "ltr" }}>
            {[0, 1, 2, 3].map((n) => {
              const customerIn = prog(localSeconds, 0.35 + n * 0.13, 0.85 + n * 0.13);
              return (
                <div
                  key={n}
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 15,
                    border: `1px solid ${BRAND.border}`,
                    background: BRAND.background,
                    display: "grid",
                    placeItems: "center",
                    color: BRAND.text,
                    fontFamily: BRAND.fontMono,
                    fontSize: 20,
                    ...enterStyle(customerIn, { dx: -16, dy: 6, scaleFrom: 0.8 }),
                  }}
                >
                  {String(n + 1).padStart(2, "0")}
                </div>
              );
            })}
          </div>
          <div style={{ color: BRAND.muted, fontSize: 15, textAlign: "center", marginTop: 17 }}>طابور طويل من الطلبات</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath x1={750} y1={345} x2={585} y2={345} curve={-16} progress={overload} seconds={localSeconds} packets={2} speed={0.9} />
      </StageSvg>

      <div style={{ position: "absolute", left: 367, top: 474, display: "flex", gap: 18, opacity: idle }}>
        {["كاشير 2", "كاشير 3", "كاشير 4"].map((name, index) => {
          const idleIn = prog(localSeconds, 4 + index * 0.18, 4.5 + index * 0.18);
          return (
            <div
              key={name}
              style={{
                width: 170,
                height: 68,
                borderRadius: 17,
                border: `1px solid ${BRAND.border}`,
                background: BRAND.surface,
                display: "grid",
                placeItems: "center",
                color: BRAND.muted,
                fontSize: 18,
                ...enterStyle(idleIn, { dy: 16, scaleFrom: 0.92 }),
              }}
            >
              {name} · فاضي
            </div>
          );
        })}
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 556, textAlign: "center", color: BRAND.warning, fontSize: 18, fontWeight: 800, ...enterStyle(idle, { dy: 12 }) }}>
        المشكلة في توزيع الشغل.. مش في عدد الكاشيرات
      </div>
    </div>
  );
};
