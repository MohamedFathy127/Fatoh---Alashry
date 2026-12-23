import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneLabel, sceneProgress } from "./Shared";

export const RevealScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const reveal = sceneProgress(localSeconds, 0.15, 2.5);
  const scale = 0.75 + reveal * 0.25;

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center", color: BRAND.muted, fontSize: 16 }}>
        مش جهاز واحد.. ومش سيرفر لكل شخص
      </div>
      <div style={{ position: "absolute", left: 440, top: 220, width: 400, height: 270, borderRadius: 26, border: `1px solid ${BRAND.border}`, background: BRAND.surface, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: reveal, transform: `scale(${scale})` }}>
        <SceneLabel color={BRAND.accent}>DISTRIBUTED INFRASTRUCTURE</SceneLabel>
        <svg width="300" height="132" viewBox="0 0 300 132">
          <path d="M150 20L55 105M150 20L150 105M150 20L245 105" stroke={BRAND.accent} strokeWidth="2.5" fill="none" strokeDasharray="6 6" />
          {[ [150,20], [55,105], [150,105], [245,105] ].map(([x,y], index) => (
            <g key={index}>
              <circle cx={x} cy={y} r="15" fill={BRAND.background} stroke={index === 0 ? BRAND.accent : BRAND.success} strokeWidth="3" />
              <circle cx={x} cy={y} r="4" fill={index === 0 ? BRAND.accent : BRAND.success} />
            </g>
          ))}
        </svg>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, marginTop: 8 }}>منظومة بتشتغل مع بعض</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 540, textAlign: "center", opacity: reveal }}>
        <div style={{ display: "inline-block", width: 150, height: 150, border: `5px solid ${BRAND.accent}`, borderRadius: "50%", boxShadow: `0 0 35px ${BRAND.accent}45`, transform: `scale(${scale})` }} />
      </div>
    </div>
  );
};
