import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, VideoGlyph, sceneProgress } from "../Chapter01/Shared";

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

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 152, textAlign: "center" }}>
        <SceneLabel>ONE SOURCE · DIFFERENT DEVICES</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 28, fontWeight: 900 }}>مش كل الناس بتتفرج بنفس الطريقة</div>
      </div>

      <SceneCard x={525} y={270} width={230} height={150} accent>
        <div style={{ display: "flex", justifyContent: "center" }}><VideoGlyph size={58} /></div>
        <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center", marginTop: 10 }}>ملف 4K كبير</div>
        <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 7, direction: "ltr" }}>ONE ORIGINAL FILE</div>
      </SceneCard>

      <div style={{ position: "absolute", left: 105, right: 105, top: 474, display: "flex", justifyContent: "space-between", gap: 16 }}>
        {DEVICES.map((device, index) => {
          const visible = sceneProgress(localSeconds, 3 + index * 1.2, 4.4 + index * 1.2);
          return (
            <div key={device.spec} style={{ width: 270, opacity: reveal * visible, transform: `translateY(${(1 - visible) * 12}px)`, textAlign: "center" }}>
              <div style={{ width: 100, height: 52, border: `2px solid ${BRAND.border}`, borderRadius: 12, margin: "0 auto 10px", display: "grid", placeItems: "center", background: BRAND.surface }}>
                <div style={{ width: device.width, height: 5, borderRadius: 9, background: BRAND.accent }} />
              </div>
              <div style={{ color: BRAND.text, fontSize: 19, fontWeight: 900 }}>{device.label}</div>
              <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 10, marginTop: 5, direction: "ltr" }}>{device.spec}</div>
              <div style={{ color: BRAND.muted, fontSize: 13, marginTop: 5 }}>{device.note}</div>
            </div>
          );
        })}
      </div>

      <div style={{ position: "absolute", top: 630, left: 0, right: 0, textAlign: "center", color: BRAND.warning, fontSize: 16, fontWeight: 800, opacity: warning }}>
        ملف واحد كبير مش الاختيار المناسب لكل الحالات
      </div>
    </div>
  );
};
