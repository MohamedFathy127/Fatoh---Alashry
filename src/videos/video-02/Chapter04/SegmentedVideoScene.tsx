import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const SegmentedVideoScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const variants = sceneProgress(localSeconds, 5, 10);
  const titleIn = prog(localSeconds, 0, 0.55);
  const splitCardIn = prog(localSeconds, 0.9, 2.2);
  const qualityCardIn = sceneProgress(localSeconds, 5, 6.5);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 138, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>الفيديو بيتبعت على أجزاء صغيرة</div>
      </div>

      <MotionLayer
        progress={prog(localSeconds, 0.1, 0.7)}
        dx={22}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 1015, y: 375 }}
      >
        <SceneCard x={900} y={300} width={230} height={150}>
          <SceneLabel>SOURCE</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center", marginTop: 24 }}>فيديو واحد</div>
          <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 8 }}>ملف طويل</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath x1={895} y1={375} x2={790} y2={375} curve={-14} progress={sceneProgress(localSeconds, 0.7, 2.2)} seconds={localSeconds} packets={2} speed={0.85} />
        <FlowPath x1={485} y1={375} x2={390} y2={375} curve={-14} progress={sceneProgress(localSeconds, 4.5, 6.3)} seconds={localSeconds} packets={2} speed={0.85} />
      </StageSvg>

      <MotionLayer
        progress={splitCardIn}
        dy={16}
        scaleFrom={0.9}
        origin={{ x: 640, y: 375 }}
      >
        <SceneCard x={490} y={270} width={300} height={210} accent>
          <SceneLabel color={BRAND.accent}>SMALL SEGMENTS</SceneLabel>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
            {["01", "02", "03", "04"].map((n, i) => {
              const segIn = prog(localSeconds, 1.25 + i * 0.14, 1.8 + i * 0.14);
              return (
                <div
                  key={n}
                  style={{
                    width: 48,
                    height: 56,
                    borderRadius: 9,
                    border: `1px solid ${i === 2 ? BRAND.accent : BRAND.border}`,
                    background: i === 2 ? `${BRAND.accent}14` : BRAND.background,
                    display: "grid",
                    placeItems: "center",
                    color: i === 2 ? BRAND.accent : BRAND.text,
                    fontFamily: BRAND.fontMono,
                    fontSize: 15,
                    ...enterStyle(segIn, { dy: 12, scaleFrom: 0.7 }),
                  }}
                >
                  {n}
                </div>
              );
            })}
          </div>
          <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 22 }}>مقاطع متتابعة</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={qualityCardIn}
        dx={-22}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 260, y: 375 }}
      >
        <SceneCard x={130} y={255} width={260} height={240}>
          <SceneLabel>AVAILABLE QUALITIES</SceneLabel>
          {["1080p", "720p", "360p"].map((q, i) => {
            const rowIn = prog(localSeconds, 5.4 + i * 0.16, 5.95 + i * 0.16);
            return (
              <div
                key={q}
                style={{
                  marginTop: i === 0 ? 7 : 9,
                  height: 42,
                  borderRadius: 9,
                  border: `1px solid ${i === 0 ? BRAND.accent : BRAND.border}`,
                  display: "grid",
                  placeItems: "center",
                  color: BRAND.text,
                  fontFamily: BRAND.fontMono,
                  fontSize: 16,
                  background: BRAND.background,
                  ...enterStyle(rowIn, { dx: -14 }),
                }}
              >
                {q}
              </div>
            );
          })}
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 555, textAlign: "center", color: BRAND.muted, fontSize: 17, ...enterStyle(variants, { dy: 12 }) }}>
        لكل جزء، فيه مستويات جودة متاحة للاختيار
      </div>
    </div>
  );
};
