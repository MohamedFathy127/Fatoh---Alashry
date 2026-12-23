import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneLabel, sceneProgress } from "./Shared";

export const ViewersCounterScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const reveal = sceneProgress(localSeconds, 0.1, 2.2);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 290, top: 196, width: 700, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>SIMULTANEOUS VIEWERS</SceneLabel>
        <div style={{ color: BRAND.accent, fontSize: 88, fontWeight: 900, lineHeight: 1.05, transform: `scale(${0.96 + reveal * 0.04})` }}>
          ملايين
        </div>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 800, marginTop: 12 }}>
          فتحوا نفس الفيديو في لحظة واحدة
        </div>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 11, width: 310, margin: "30px auto 0" }}>
          {Array.from({ length: 24 }, (_, index) => {
            const lit = reveal > index / 25;
            return (
              <div
                key={index}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: lit ? BRAND.accent : BRAND.border,
                  boxShadow: lit ? `0 0 13px ${BRAND.accent}75` : "none",
                  transform: `scale(${lit ? 1 : 0.65})`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
