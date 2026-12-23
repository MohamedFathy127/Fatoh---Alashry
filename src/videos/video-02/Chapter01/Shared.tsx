import React from "react";
import { interpolate, spring } from "remotion";
import { BRAND } from "../../../brand/tokens";

const CLAMP = {
  extrapolateLeft: "clamp" as const,
  extrapolateRight: "clamp" as const,
};

export const sceneProgress = (value: number, from: number, to: number) =>
  interpolate(value, [from, to], [0, 1], CLAMP);

export const SceneCard: React.FC<{
  x: number;
  y: number;
  width: number;
  height: number;
  opacity?: number;
  accent?: boolean;
  children: React.ReactNode;
}> = ({ x, y, width, height, opacity = 1, accent = false, children }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width,
      height,
      boxSizing: "border-box",
      padding: 22,
      borderRadius: 22,
      border: `1.5px solid ${accent ? BRAND.accent : BRAND.border}`,
      background: `linear-gradient(145deg, ${BRAND.surface} 0%, ${BRAND.background} 100%)`,
      boxShadow: accent ? `0 0 34px ${BRAND.accent}20` : "0 16px 36px rgba(0, 0, 0, 0.24)",
      opacity,
      direction: "rtl",
    }}
  >
    {children}
  </div>
);

export const SceneLabel: React.FC<{ children: React.ReactNode; color?: string }> = ({
  children,
  color = BRAND.muted,
}) => (
  <div
    style={{
      color,
      fontFamily: BRAND.fontMono,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 0.4,
      direction: "ltr",
      textAlign: "left",
      marginBottom: 13,
    }}
  >
    {children}
  </div>
);

export const SceneArrow: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  progress: number;
  color?: string;
}> = ({ x1, y1, x2, y2, progress, color = BRAND.accent }) => {
  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2 - 24;
  const path = `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`;

  return (
    <svg
      viewBox="0 0 1280 720"
      style={{ position: "absolute", inset: 0, width: 1280, height: 720, overflow: "visible" }}
    >
      <path d={path} fill="none" stroke={BRAND.border} strokeWidth={3} strokeLinecap="round" />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeDasharray={520}
        strokeDashoffset={520 * (1 - progress)}
      />
      <path
        d={`M ${x2 - 12} ${y2 - 8} L ${x2} ${y2} L ${x2 - 12} ${y2 + 8}`}
        fill="none"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={progress}
      />
    </svg>
  );
};

export const VideoGlyph: React.FC<{ size?: number; active?: boolean }> = ({
  size = 64,
  active = true,
}) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: Math.max(13, size * 0.2),
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: active ? `${BRAND.accent}18` : BRAND.background,
      border: `1px solid ${active ? `${BRAND.accent}70` : BRAND.border}`,
      flexShrink: 0,
    }}
  >
    <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 40 40">
      <rect x="4" y="8" width="24" height="24" rx="5" fill="none" stroke={active ? BRAND.accent : BRAND.text} strokeWidth="2.4" />
      <path d="M28 15L37 10V30L28 25Z" fill={active ? BRAND.accent : BRAND.text} />
      <path d="M11 14H21M11 20H18" stroke={BRAND.text} strokeWidth="1.8" strokeLinecap="round" opacity="0.75" />
    </svg>
  </div>
);

export const CountryCard: React.FC<{
  x: number;
  y: number;
  code: string;
  name: string;
  detail: string;
  device: string;
  opacity: number;
  frame: number;
}> = ({ x, y, code, name, detail, device, opacity, frame }) => {
  const enter = spring({
    frame: Math.max(0, frame),
    fps: 30,
    config: { damping: 17, stiffness: 115 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + (1 - enter) * 16,
        width: 210,
        minHeight: 128,
        boxSizing: "border-box",
        padding: "17px 18px",
        borderRadius: 18,
        border: `1px solid ${BRAND.border}`,
        background: BRAND.surface,
        opacity: opacity * enter,
        textAlign: "center",
      }}
    >
      <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 12, marginBottom: 8 }}>
        {code}
      </div>
      <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900 }}>{name}</div>
      <div style={{ color: BRAND.muted, fontSize: 13, marginTop: 5 }}>{detail}</div>
      <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 10, marginTop: 12, direction: "ltr" }}>
        {device}
      </div>
    </div>
  );
};
