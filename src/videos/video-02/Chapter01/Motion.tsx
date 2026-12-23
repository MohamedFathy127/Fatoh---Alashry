import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { BRAND } from "../../../brand/tokens";

export const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

export const easeOutCubic = (value: number) => {
    const p = clamp01(value);
    return 1 - Math.pow(1 - p, 3);
};

export const easeInOutCubic = (value: number) => {
    const p = clamp01(value);
    return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
};

/** Linear 0..1 progress between two local timestamps. */
export const prog = (seconds: number, start: number, end: number) =>
    clamp01((seconds - start) / Math.max(0.0001, end - start));

/** 0..1 progress that fades out near the end of a scene. */
export const progOut = (seconds: number, start: number, end: number, tail = 0.5) => {
    const enter = prog(seconds, start, start + 0.35);
    const leave = 1 - prog(seconds, end - tail, end);
    return Math.min(enter, leave);
};

/** A deterministic looping phase 0..1 used for packets and pulses. */
export const loopPhase = (seconds: number, speed = 0.5, offset = 0) => {
    const raw = seconds * speed + offset;
    return raw - Math.floor(raw);
};

type MotionLayerProps = {
    progress: number;
    children: ReactNode;
    dx?: number;
    dy?: number;
    scaleFrom?: number;
    origin?: { x: number; y: number };
    style?: CSSProperties;
};

/**
 * Wraps a group of absolutely positioned stage elements and animates them
 * around a chosen origin without touching their authored layout.
 */
export const MotionLayer: React.FC<MotionLayerProps> = ({
    progress,
    children,
    dx = 0,
    dy = 16,
    scaleFrom = 1,
    origin,
    style,
}) => {
    const p = easeOutCubic(progress);
    const transforms = [
        `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)`,
    ];
    if (scaleFrom !== 1) {
        transforms.push(`scale(${scaleFrom + (1 - scaleFrom) * p})`);
    }

    return (
        <div
            style={{
                position: "absolute",
                inset: 0,
                opacity: clamp01(progress),
                transform: transforms.join(" "),
                transformOrigin: origin
                    ? `${origin.x}px ${origin.y}px`
                    : "center",
                pointerEvents: "none",
                ...style,
            }}
        >
            {children}
        </div>
    );
};

type EnterOptions = {
    dx?: number;
    dy?: number;
    scaleFrom?: number;
};

/** Inline style for staggered children (labels, chips, nodes...). */
export const enterStyle = (
    progress: number,
    { dx = 0, dy = 12, scaleFrom = 1 }: EnterOptions = {},
): CSSProperties => {
    const p = easeOutCubic(progress);
    return {
        opacity: clamp01(progress),
        transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px) scale(${scaleFrom + (1 - scaleFrom) * p})`,
    };
};

export const StageSvg: React.FC<{
    children: ReactNode;
    style?: CSSProperties;
}> = ({ children, style }) => (
    <svg
        viewBox="0 0 1280 720"
        style={{
            position: "absolute",
            inset: 0,
            width: 1280,
            height: 720,
            overflow: "visible",
            pointerEvents: "none",
            ...style,
        }}
    >
        {children}
    </svg>
);

type FlowPathProps = {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    progress: number;
    seconds: number;
    color?: string;
    curve?: number;
    strokeWidth?: number;
    packets?: number;
    speed?: number;
    baseColor?: string;
};

const quadPoint = (
    x1: number,
    y1: number,
    cx: number,
    cy: number,
    x2: number,
    y2: number,
    t: number,
) => {
    const inv = 1 - t;
    return {
        x: inv * inv * x1 + 2 * inv * t * cx + t * t * x2,
        y: inv * inv * y1 + 2 * inv * t * cy + t * t * y2,
    };
};

/**
 * Draws a connection path progressively and moves small data packets
 * along it once the path is visible.
 */
export const FlowPath: React.FC<FlowPathProps> = ({
    x1,
    y1,
    x2,
    y2,
    progress,
    seconds,
    color = BRAND.accent,
    curve = -24,
    strokeWidth = 3,
    packets = 1,
    speed = 0.55,
    baseColor = BRAND.border,
}) => {
    const p = easeOutCubic(progress);
    if (progress <= 0) {
        return null;
    }

    const cx = (x1 + x2) / 2;
    const cy = (y1 + y2) / 2 + curve;
    const path = `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
    const angle = Math.atan2(y2 - cy, x2 - cx);
    const head = `M ${x2 - 12 * Math.cos(angle - 0.5)} ${y2 - 12 * Math.sin(angle - 0.5)} L ${x2} ${y2} L ${x2 - 12 * Math.cos(angle + 0.5)} ${y2 - 12 * Math.sin(angle + 0.5)}`;
    const showPackets = clamp01((progress - 0.55) / 0.35);

    return (
        <g>
            <path
                d={path}
                fill="none"
                stroke={baseColor}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                opacity={0.85}
            />
            <path
                d={path}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth + 0.5}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - p}
            />
            <path
                d={head}
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={clamp01((p - 0.82) / 0.18)}
            />
            {Array.from({ length: packets }, (_, index) => {
                const phase = loopPhase(seconds, speed, index / packets);
                const point = quadPoint(x1, y1, cx, cy, x2, y2, phase);
                const opacity =
                    showPackets * Math.sin(Math.PI * phase) * 0.95;
                return (
                    <g key={index} opacity={opacity}>
                        <circle
                            cx={point.x}
                            cy={point.y}
                            r={8}
                            fill={color}
                            opacity={0.22}
                        />
                        <circle
                            cx={point.x}
                            cy={point.y}
                            r={3.5}
                            fill={color}
                        />
                    </g>
                );
            })}
        </g>
    );
};

/** Small glowing dot on an SVG stage. */
export const GlowDot: React.FC<{
    x: number;
    y: number;
    color?: string;
    size?: number;
    opacity?: number;
}> = ({ x, y, color = BRAND.accent, size = 5, opacity = 1 }) => (
    <g opacity={opacity}>
        <circle cx={x} cy={y} r={size * 2} fill={color} opacity={0.18} />
        <circle cx={x} cy={y} r={size} fill={color} />
    </g>
);

/** Gentle deterministic breathing value around 1. */
export const breathe = (seconds: number, speed = 2, amount = 0.04) =>
    1 + Math.sin(seconds * speed) * amount;
