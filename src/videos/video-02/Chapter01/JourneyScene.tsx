import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

const STEPS = [
  { tag: "01 · UPLOAD", title: "رفع الفيديو", detail: "ORIGINAL 4K" },
  { tag: "02 · PROCESS", title: "تجهيز المحتوى", detail: "PROCESSING" },
  { tag: "03 · DELIVERY", title: "توزيع المحتوى", detail: "DISTRIBUTION" },
  { tag: "04 · PLAYBACK", title: "المشاهدة", detail: "PLAY" },
];

const STEP_START = 0.3;
const STEP_GAP = 1.45;

export const JourneyScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const headingIn = prog(localSeconds, 0, 0.55);
  const activeIndex = Math.min(
    STEPS.length - 1,
    Math.max(0, Math.floor((localSeconds - STEP_START) / STEP_GAP)),
  );

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 170, left: 150, right: 150, textAlign: "center", ...enterStyle(headingIn, { dy: -14 }) }}>
        <div style={{ color: BRAND.text, fontSize: 29, fontWeight: 900 }}>رحلة الفيديو من الرفع لحد شاشتك</div>
        <div style={{ color: BRAND.muted, fontSize: 15, marginTop: 8 }}>كل مرحلة بتجهّز اللي بعدها</div>
      </div>

      <StageSvg>
        {STEPS.slice(0, -1).map((step, index) => {
          const start = STEP_START + index * STEP_GAP;
          const x = 75 + index * 290;
          return (
            <FlowPath
              key={step.tag}
              x1={x + 212}
              y1={395}
              x2={x + 282}
              y2={395}
              progress={sceneProgress(localSeconds, start + 0.2, start + 0.9)}
              seconds={localSeconds}
              curve={-16}
              packets={1}
              speed={0.9}
            />
          );
        })}
      </StageSvg>

      {STEPS.map((step, index) => {
        const start = STEP_START + index * STEP_GAP;
        const visible = sceneProgress(localSeconds, start, start + 0.65);
        const x = 75 + index * 290;
        const active = index === activeIndex;
        return (
          <MotionLayer
            key={step.tag}
            progress={visible}
            dy={24}
            scaleFrom={0.92}
            origin={{ x: x + 105, y: 395 }}
          >
            <SceneCard x={x} y={320} width={210} height={150} accent={active}>
              <SceneLabel color={active ? BRAND.accent : BRAND.muted}>{step.tag}</SceneLabel>
              <div style={{ color: BRAND.text, fontSize: 20, fontWeight: 900, textAlign: "center", marginTop: 12 }}>{step.title}</div>
              <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 12, direction: "ltr" }}>{step.detail}</div>
            </SceneCard>
          </MotionLayer>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 180,
          right: 180,
          top: 525,
          textAlign: "center",
          color: BRAND.muted,
          fontSize: 17,
          ...enterStyle(sceneProgress(localSeconds, 8.5, 10.5), { dy: 12 }),
        }}
      >
        وهنفهم تفاصيل الرحلة دي خطوة بخطوة
      </div>
    </div>
  );
};
