import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneArrow, SceneCard, SceneLabel, sceneProgress } from "./Shared";

const STEPS = [
  { tag: "01 · UPLOAD", title: "رفع الفيديو", detail: "ORIGINAL 4K" },
  { tag: "02 · PROCESS", title: "تجهيز المحتوى", detail: "PROCESSING" },
  { tag: "03 · DELIVERY", title: "توزيع المحتوى", detail: "DISTRIBUTION" },
  { tag: "04 · PLAYBACK", title: "المشاهدة", detail: "PLAY" },
];

export const JourneyScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => (
  <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
    <div style={{ position: "absolute", top: 170, left: 150, right: 150, textAlign: "center" }}>
      <div style={{ color: BRAND.text, fontSize: 29, fontWeight: 900 }}>رحلة الفيديو من الرفع لحد شاشتك</div>
      <div style={{ color: BRAND.muted, fontSize: 15, marginTop: 8 }}>كل مرحلة بتجهّز اللي بعدها</div>
    </div>
    {STEPS.map((step, index) => {
      const start = 0.3 + index * 1.45;
      const visible = sceneProgress(localSeconds, start, start + 0.65);
      const x = 75 + index * 290;
      return (
        <React.Fragment key={step.tag}>
          <SceneCard x={x} y={320} width={210} height={150} opacity={visible} accent={index === 0}>
            <SceneLabel color={index === 0 ? BRAND.accent : BRAND.muted}>{step.tag}</SceneLabel>
            <div style={{ color: BRAND.text, fontSize: 20, fontWeight: 900, textAlign: "center", marginTop: 12 }}>{step.title}</div>
            <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 12, direction: "ltr" }}>{step.detail}</div>
          </SceneCard>
          {index < STEPS.length - 1 ? (
            <SceneArrow x1={x + 212} y1={395} x2={x + 282} y2={395} progress={sceneProgress(localSeconds, start + 0.2, start + 0.9)} />
          ) : null}
        </React.Fragment>
      );
    })}
    <div style={{ position: "absolute", left: 180, right: 180, top: 525, textAlign: "center", color: BRAND.muted, fontSize: 17, opacity: sceneProgress(localSeconds, 8.5, 10.5) }}>
      وهنفهم تفاصيل الرحلة دي خطوة بخطوة
    </div>
  </div>
);
