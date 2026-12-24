import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, breathe, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, VideoGlyph, sceneProgress } from "../../../brand/scene/Shared";

export const ProcessingPipelineScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const first = sceneProgress(localSeconds, 0.4, 2.1);
  const second = sceneProgress(localSeconds, 2.2, 4.4);
  const third = sceneProgress(localSeconds, 4.6, 6.4);
  const titleIn = prog(localSeconds, 0, 0.5);
  const pulse = breathe(localSeconds, 3, 0.08);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 154, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>الفيديو بيدخل مرحلة التجهيز</div>
      </div>

      <MotionLayer
        progress={first}
        dx={22}
        dy={10}
        scaleFrom={0.92}
        origin={{ x: 1015, y: 385 }}
      >
        <SceneCard x={900} y={300} width={230} height={170} accent>
          <div style={{ display: "flex", justifyContent: "center" }}><VideoGlyph size={58} /></div>
          <div style={{ color: BRAND.text, fontSize: 20, fontWeight: 900, textAlign: "center", marginTop: 10 }}>الأصل</div>
          <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 6, direction: "ltr" }}>SOURCE 4K</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath x1={895} y1={385} x2={790} y2={385} progress={second} seconds={localSeconds} curve={-14} packets={2} speed={0.8} />
        <FlowPath x1={515} y1={385} x2={405} y2={385} progress={third} seconds={localSeconds} curve={-14} packets={2} speed={0.8} />
      </StageSvg>

      <MotionLayer
        progress={second}
        dy={16}
        scaleFrom={0.92}
        origin={{ x: 655, y: 385 }}
      >
        <SceneCard x={525} y={270} width={260} height={230} accent>
          <SceneLabel color={BRAND.accent}>PROCESSING</SceneLabel>
          <div style={{ display: "grid", placeItems: "center", height: 95 }}>
            <svg width="100" height="85" viewBox="0 0 100 85">
              <rect x="8" y="12" width="84" height="60" rx="10" fill="none" stroke={BRAND.border} strokeWidth="3" />
              <path d="M24 32H76M24 44H66M24 56H56" stroke={BRAND.accent} strokeWidth="4" strokeLinecap="round" opacity={0.75 + (pulse - 1) * 3} />
              <rect x="24" y="30" width={52 * sceneProgress(localSeconds, 2.5, 4.4)} height="4" rx="2" fill={BRAND.accent} opacity="0.5" />
              <circle cx="77" cy="56" r={5 * pulse} fill={BRAND.success} />
            </svg>
          </div>
          <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center" }}>تجهيز وتحويل</div>
          <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 7, direction: "ltr" }}>ENCODE · PACKAGE</div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={third}
        dx={-22}
        dy={10}
        scaleFrom={0.92}
        origin={{ x: 270, y: 385 }}
      >
        <SceneCard x={145} y={300} width={250} height={170}>
          <SceneLabel>READY TO DELIVER</SceneLabel>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20 }}>
            {["360", "720", "1080", "4K"].map((q, i) => {
              const chipIn = prog(localSeconds, 4.9 + i * 0.13, 5.45 + i * 0.13);
              return (
                <div
                  key={q}
                  style={{
                    width: 45,
                    height: 54,
                    borderRadius: 9,
                    border: `1px solid ${BRAND.border}`,
                    background: BRAND.background,
                    display: "grid",
                    placeItems: "center",
                    color: i === 3 ? BRAND.accent : BRAND.text,
                    fontFamily: BRAND.fontMono,
                    fontSize: 10,
                    ...enterStyle(chipIn, { dy: 10, scaleFrom: 0.8 }),
                  }}
                >
                  {q}
                </div>
              );
            })}
          </div>
          <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 15 }}>نسخ وتجهيزات مناسبة</div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", color: BRAND.muted, fontSize: 17, ...enterStyle(third, { dy: 12 }) }}>
        مش مجرد رفع.. دي مرحلة تجهيز قبل المشاهدة
      </div>
    </div>
  );
};
