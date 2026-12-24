import React from "react";
import { BRAND } from "../../../brand/tokens";
import { clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const ViewersCounterScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const reveal = sceneProgress(localSeconds, 0.1, 2.2);
  const labelIn = prog(localSeconds, 0, 0.4);
  const numberIn = prog(localSeconds, 0.05, 0.65);
  const subtitleIn = prog(localSeconds, 0.3, 0.9);
  const numberEase = easeOutCubic(numberIn);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 290, top: 196, width: 700, textAlign: "center" }}>
        <div style={{ ...enterStyle(labelIn, { dy: 8 }) }}>
          <SceneLabel color={BRAND.accent}>SIMULTANEOUS VIEWERS</SceneLabel>
        </div>
        <div
          style={{
            color: BRAND.accent,
            fontSize: 88,
            fontWeight: 900,
            lineHeight: 1.05,
            opacity: clamp01(numberIn),
            transform: `translateY(${(1 - numberEase) * 26}px) scale(${(0.84 + numberEase * 0.16) * (0.94 + reveal * 0.06)})`,
            textShadow: `0 0 ${18 + reveal * 22}px ${BRAND.accent}55`,
          }}
        >
          ملايين
        </div>
        <div
          style={{
            color: BRAND.text,
            fontSize: 25,
            fontWeight: 800,
            marginTop: 12,
            ...enterStyle(subtitleIn, { dy: 12 }),
          }}
        >
          فتحوا نفس الفيديو في لحظة واحدة
        </div>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 11, width: 310, margin: "30px auto 0" }}>
          {Array.from({ length: 24 }, (_, index) => {
            const threshold = index / 25;
            const lit = reveal > threshold;
            const pop = Math.min(1, Math.max(0, (reveal - threshold) * 8));
            return (
              <div
                key={index}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: lit ? BRAND.accent : BRAND.border,
                  boxShadow: lit ? `0 0 ${8 + pop * 8}px ${BRAND.accent}90` : "none",
                  transform: `scale(${lit ? 0.8 + pop * 0.45 : 0.65})`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
