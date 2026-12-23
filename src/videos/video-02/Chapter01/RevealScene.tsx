import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneLabel, sceneProgress } from "./Shared";

export const RevealScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const reveal = sceneProgress(localSeconds, 0.15, 2.5);
  const scale = 0.78 + reveal * 0.22;

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 640px 360px, transparent 0 112px, rgba(0,0,0,0.68) 124px)", opacity: reveal }} />
      <div style={{ position: "absolute", left: 480, top: 218, width: 320, height: 284, borderRadius: 26, border: `1px solid ${BRAND.border}`, background: BRAND.surface, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: reveal, transform: `scale(${scale})` }}>
        <SceneLabel color={BRAND.accent}>DISTRIBUTED INFRASTRUCTURE</SceneLabel>
        <svg width="260" height="122" viewBox="0 0 260 122">
          <path d="M130 18L45 100M130 18L130 100M130 18L215 100" stroke={BRAND.accent} strokeWidth="2.5" fill="none" strokeDasharray="6 6" />
          {[[130,18], [45,100], [130,100], [215,100]].map(([x,y], index) => (
            <g key={index}>
              <circle cx={x} cy={y} r="14" fill={BRAND.background} stroke={index === 0 ? BRAND.accent : BRAND.success} strokeWidth="3" />
              <circle cx={x} cy={y} r="4" fill={index === 0 ? BRAND.accent : BRAND.success} />
            </g>
          ))}
        </svg>
        <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, marginTop: 10 }}>منظومة بتشتغل مع بعض</div>
      </div>
      <div style={{ position: "absolute", left: 526, top: 246, width: 228, height: 228, border: `5px solid ${BRAND.accent}`, borderRadius: "50%", boxShadow: `0 0 38px ${BRAND.accent}50, inset 0 0 20px ${BRAND.accent}18`, opacity: reveal, transform: `scale(${scale})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 548, textAlign: "center", color: BRAND.muted, fontSize: 15, opacity: reveal }}>
        دي بداية الرحلة اللي هنفكّكها خطوة بخطوة
      </div>
    </div>
  );
};
