import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, breathe, clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, VideoGlyph, sceneProgress } from "../../../brand/scene/Shared";

const DEVICES = [
  { label: "شاشة 4K", spec: "HIGH RESOLUTION", note: "جودة عالية", width: 92 },
  { label: "موبايل قديم", spec: "LIMITED DEVICE", note: "إمكانيات أقل", width: 66 },
  { label: "إنترنت ضعيف", spec: "LOW BANDWIDTH", note: "اتصال محدود", width: 42 },
];

export const DeviceProblemScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const reveal = sceneProgress(localSeconds, 1.2, 4.2);
  const warning = sceneProgress(localSeconds, 10.5, 13.5);
  const titleIn = prog(localSeconds, 0, 0.6);
  const cardIn = prog(localSeconds, 0.15, 0.85);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 134, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 28, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>مش كل الناس بتتفرج بنفس الطريقة</div>
      </div>

      <MotionLayer
        progress={cardIn}
        dy={20}
        scaleFrom={0.93}
        origin={{ x: 640, y: 305 }}
      >
        <SceneCard x={525} y={230} width={230} height={150} accent>
          <div style={{ display: "flex", justifyContent: "center", transform: `scale(${breathe(localSeconds, 2.6, 0.035)})` }}><VideoGlyph size={58} /></div>
          <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center", marginTop: 10 }}>ملف 4K كبير</div>
          <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 7, direction: "ltr" }}>ONE ORIGINAL FILE</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        {DEVICES.map((device, index) => (
          <FlowPath
            key={device.spec}
            x1={640}
            y1={386}
            x2={240 + index * 400}
            y2={418}
            curve={index === 1 ? 0 : -16}
            progress={sceneProgress(localSeconds, 1.05 + index * 0.25, 2.0 + index * 0.25)}
            seconds={localSeconds}
            packets={1}
            speed={0.5}
          />
        ))}
      </StageSvg>

      <div style={{ position: "absolute", left: 105, right: 105, top: 414, display: "flex", justifyContent: "space-between", gap: 16 }}>
        {DEVICES.map((device, index) => {
          const visible = sceneProgress(localSeconds, 3 + index * 1.2, 4.4 + index * 1.2);
          const eased = easeOutCubic(visible);
          return (
            <div
              key={device.spec}
              style={{
                width: 270,
                opacity: clamp01(reveal) * clamp01(visible),
                transform: `translateY(${(1 - eased) * 18}px) scale(${0.92 + eased * 0.08})`,
                textAlign: "center",
              }}
            >
              <div style={{ width: 100, height: 48, border: `2px solid ${BRAND.border}`, borderRadius: 12, margin: "0 auto 8px", display: "grid", placeItems: "center", background: BRAND.surface }}>
                <div style={{ width: device.width * eased, height: 5, borderRadius: 9, background: BRAND.accent }} />
              </div>
              <div style={{ color: BRAND.text, fontSize: 19, fontWeight: 900 }}>{device.label}</div>
              <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 10, marginTop: 4, direction: "ltr" }}>{device.spec}</div>
              <div style={{ color: BRAND.muted, fontSize: 13, marginTop: 4 }}>{device.note}</div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          top: 560,
          left: 0,
          right: 0,
          textAlign: "center",
          color: BRAND.warning,
          fontSize: 16,
          fontWeight: 800,
          ...enterStyle(warning, { dy: 12 }),
        }}
      >
        ملف واحد كبير مش الاختيار المناسب لكل الحالات
      </div>
    </div>
  );
};
