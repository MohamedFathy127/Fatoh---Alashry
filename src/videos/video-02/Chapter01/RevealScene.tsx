import React from "react";
import { BRAND } from "../../../brand/tokens";
import { clamp01, easeOutCubic, enterStyle, prog } from "./Motion";
import { SceneLabel, sceneProgress } from "./Shared";

const NODES = [
  [130, 18],
  [45, 100],
  [130, 100],
  [215, 100],
];

export const RevealScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const reveal = sceneProgress(localSeconds, 0.15, 2.5);
  const eased = easeOutCubic(reveal);
  const scale = 0.78 + eased * 0.22;
  const captionIn = prog(localSeconds, 0.95, 1.65);
  const ringPulse = 1 + Math.sin(localSeconds * 3.2) * 0.018;

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 640px 360px, transparent 0 112px, rgba(0,0,0,0.68) 124px)", opacity: clamp01(reveal) }} />
      <div
        style={{
          position: "absolute",
          left: 480,
          top: 218,
          width: 320,
          height: 284,
          borderRadius: 26,
          border: `1px solid ${BRAND.border}`,
          background: BRAND.surface,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: clamp01(reveal),
          transform: `translateY(${(1 - eased) * 16}px) scale(${scale})`,
        }}
      >
        <SceneLabel color={BRAND.accent}>DISTRIBUTED INFRASTRUCTURE</SceneLabel>
        <svg width="260" height="122" viewBox="0 0 260 122">
          {[1, 2, 3].map((_, index) => {
            const lineIn = prog(localSeconds, 0.55 + index * 0.22, 1.15 + index * 0.22);
            return (
              <path
                key={index}
                d={`M130 18L${NODES[index + 1][0]} ${NODES[index + 1][1]}`}
                stroke={BRAND.accent}
                strokeWidth="2.5"
                fill="none"
                strokeDasharray="6 6"
                strokeDashoffset={-localSeconds * 16}
                opacity={clamp01(lineIn)}
              />
            );
          })}
          {NODES.map(([x, y], index) => {
            const nodeIn = prog(localSeconds, 0.4 + index * 0.2, 0.9 + index * 0.2);
            const s = easeOutCubic(nodeIn);
            return (
              <g
                key={index}
                opacity={clamp01(nodeIn)}
                transform={`translate(${x} ${y}) scale(${0.5 + s * 0.5}) translate(${-x} ${-y})`}
              >
                <circle cx={x} cy={y} r="14" fill={BRAND.background} stroke={index === 0 ? BRAND.accent : BRAND.success} strokeWidth="3" />
                <circle cx={x} cy={y} r="4" fill={index === 0 ? BRAND.accent : BRAND.success} />
              </g>
            );
          })}
        </svg>
        <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, marginTop: 10, ...enterStyle(prog(localSeconds, 0.7, 1.3), { dy: 10 }) }}>
          منظومة بتشتغل مع بعض
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 526,
          top: 246,
          width: 228,
          height: 228,
          border: `5px solid ${BRAND.accent}`,
          borderRadius: "50%",
          boxShadow: `0 0 ${38 * ringPulse}px ${BRAND.accent}50, inset 0 0 20px ${BRAND.accent}18`,
          opacity: clamp01(reveal),
          transform: `scale(${scale * 0.92 * ringPulse})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 548,
          textAlign: "center",
          color: BRAND.muted,
          fontSize: 15,
          ...enterStyle(captionIn, { dy: 10 }),
        }}
      >
        دي بداية الرحلة اللي هنفكّكها خطوة بخطوة
      </div>
    </div>
  );
};
