import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { BRAND } from "../tokens";
import { clamp01, easeOutCubic } from "./Motion";

/**
 * The motion grammar.
 *
 * Measured from Codist's three sequences: Rules (14.5-19.5 s), W·X+B -> Activation
 * (827.5-832.5 s) and ReLU (868.5-873.5 s). STYLE.md is the prose; this file is the
 * only place the numbers live. A scene passes seconds and calls these helpers: it
 * never writes its own easing, its own build order, or its own step.
 *
 * The rules, in order of how much they change the result:
 * 1. Nothing travels. An element is born where it stays.
 * 2. Fixed build order: title -> container -> connector -> label -> fill.
 * 3. One change per step, step = 0.5 s.
 * 4. A rule is applied by recolouring a shape along its path, never by morphing it.
 * 5. The hold after the last change is part of the scene.
 */

export const GRAMMAR = {
    /** One change per step. 0.5 s in all three measured sequences. */
    step: 0.5,
    /** An element is born in place: fade + settle scale, no slide. */
    birth: 0.22,
    /** Glow at the insertion point, over by the time the element reads. */
    glow: 0.35,
    /** A connector draws along its own length. */
    connector: 0.45,
    /** A colour wipe travels along the shape's path. */
    wipe: 0.5,
    /** Build, first change to settled. Measured 3-5 s on technical diagrams. */
    minBuild: 3,
    maxBuild: 5,
    /** The hold after the last change. Below 0.8 s the element is not read. */
    hold: 1,
    minHold: 0.8,
} as const;

/** The build order. A scene may skip a slot; it may never reorder one. */
export const BUILD_ORDER = ["title", "container", "connector", "label", "fill"] as const;
export type BuildSlot = (typeof BUILD_ORDER)[number];

export type BuildPlan = {
    /** Start time of each change, aligned with the slots handed in. */
    at: number[];
    /** When the last change has finished. */
    settleAt: number;
    /** Shortest scene that still reads: build plus the hold. */
    minDuration: number;
};

/**
 * Turns a list of changes into start times, one step apart, and refuses a list
 * that breaks the build order. Slots may repeat (container, connector, container)
 * because a diagram is built link by link, left to right.
 */
export const buildPlan = (start: number, slots: BuildSlot[]): BuildPlan => {
    const introduced = new Set<BuildSlot>();
    let highestRank = -1;
    slots.forEach((slot) => {
        const rank = BUILD_ORDER.indexOf(slot);
        if (!introduced.has(slot)) {
            if (rank < highestRank) {
                throw new Error(
                    `motion grammar: "${slot}" was introduced after a later part. The order is ${BUILD_ORDER.join(" -> ")}.`,
                );
            }
            highestRank = rank;
            introduced.add(slot);
        }
    });
    const at = slots.map((_, index) => start + index * GRAMMAR.step);
    const settleAt = start + (slots.length - 1) * GRAMMAR.step + GRAMMAR.wipe;
    return { at, settleAt, minDuration: settleAt + GRAMMAR.hold };
};

/**
 * A staged build that hands its plan to the scene. Use it instead of counting
 * steps by hand: the order is enforced and the timing comes from GRAMMAR.
 */
export const StagedBuild: React.FC<{
    start: number;
    slots: BuildSlot[];
    children: (plan: BuildPlan) => ReactNode;
}> = ({ start, slots, children }) => <>{children(buildPlan(start, slots))}</>;

/**
 * Style for an element being born: it appears at its final position with a short
 * glow and a settle from 0.94, and it never slides in from anywhere.
 */
export const birthStyle = (seconds: number, at: number, glowScale = 1): CSSProperties => {
    const p = easeOutCubic(clamp01((seconds - at) / GRAMMAR.birth));
    const glowLeft = 1 - clamp01((seconds - at) / GRAMMAR.glow);
    return {
        opacity: p,
        transform: `scale(${0.94 + 0.06 * p})`,
        filter: glowLeft > 0 && glowScale > 0 ? `drop-shadow(0 0 ${14 * glowLeft * glowScale}px ${BRAND.accent}AA)` : undefined,
    };
};

/** A born element as a positioned wrapper, for stage elements. */
export const Born: React.FC<{
    seconds: number;
    at: number;
    style?: CSSProperties;
    children: ReactNode;
}> = ({ seconds, at, style, children }) => (
    <div style={{ ...style, ...birthStyle(seconds, at) }}>{children}</div>
);

/** The light point an element is born from, drawn at the insertion point. */
export const GlowSeed: React.FC<{
    seconds: number;
    at: number;
    x: number;
    y: number;
    color?: string;
    size?: number;
}> = ({ seconds, at, x, y, color = BRAND.accent, size = 4 }) => {
    const life = clamp01((seconds - at) / (GRAMMAR.glow * 1.6));
    if (life >= 1) {
        return null;
    }
    const intensity = Math.sin(Math.PI * life);
    return (
        <div
            style={{
                position: "absolute",
                left: x - size * 3,
                top: y - size * 3,
                width: size * 6,
                height: size * 6,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${color} 0%, ${color}00 70%)`,
                opacity: intensity,
                pointerEvents: "none",
            }}
        />
    );
};

/** Quadratic connector path shared by the draw and the recolour. */
export const connectorPath = (x1: number, y1: number, x2: number, y2: number, curve = -24) => {
    const cx = (x1 + x2) / 2;
    const cy = (y1 + y2) / 2 + curve;
    return `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`;
};

/** A point on the connector, 0..1, for the signal light. */
export const pointOnConnector = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    t: number,
    curve = -24,
) => {
    const cx = (x1 + x2) / 2;
    const cy = (y1 + y2) / 2 + curve;
    const inv = 1 - t;
    return {
        x: inv * inv * x1 + 2 * inv * t * cx + t * t * x2,
        y: inv * inv * y1 + 2 * inv * t * cy + t * t * y2,
    };
};

/**
 * Draws a connector along its own length, in the neutral colour, with the
 * arrowhead landing at the end. It does not carry packets: nothing moves until
 * a signal is explicitly sent along it.
 */
export const DrawConnector: React.FC<{
    seconds: number;
    at: number;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    curve?: number;
    color?: string;
    width?: number;
}> = ({ seconds, at, x1, y1, x2, y2, curve = -24, color = BRAND.border, width = 3 }) => {
    const p = easeOutCubic(clamp01((seconds - at) / GRAMMAR.connector));
    if (seconds < at) {
        return null;
    }
    const d = connectorPath(x1, y1, x2, y2, curve);
    const angle = Math.atan2(y2 - (y1 + y2) / 2 - curve, x2 - (x1 + x2) / 2);
    const head = `M ${x2 - 11 * Math.cos(angle - 0.5)} ${y2 - 11 * Math.sin(angle - 0.5)} L ${x2} ${y2} L ${x2 - 11 * Math.cos(angle + 0.5)} ${y2 - 11 * Math.sin(angle + 0.5)}`;
    return (
        <g>
            <path
                d={d}
                fill="none"
                stroke={color}
                strokeWidth={width}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - p}
            />
            <path
                d={head}
                fill="none"
                stroke={color}
                strokeWidth={width}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={clamp01((p - 0.75) / 0.25)}
            />
        </g>
    );
};

/**
 * Applies a rule by recolouring a shape along its path. The shape does not change
 * form: the new colour travels from one end of the same path to the other.
 */
export const ColourWipe: React.FC<{
    seconds: number;
    at: number;
    d: string;
    from?: string;
    to?: string;
    width?: number;
    duration?: number;
}> = ({ seconds, at, d, from, to = BRAND.accent, width = 3, duration = GRAMMAR.wipe }) => {
    const p = clamp01((seconds - at) / duration);
    if (p <= 0) {
        return null;
    }
    return (
        <g>
            {from ? <path d={d} fill="none" stroke={from} strokeWidth={width} strokeLinecap="round" /> : null}
            <path
                d={d}
                fill="none"
                stroke={to}
                strokeWidth={width}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - easeOutCubic(p)}
            />
        </g>
    );
};

/**
 * The only travelling motion the grammar allows: one light running along a
 * connector that is already drawn, carrying the signal. It runs once and stops.
 */
export const SignalLight: React.FC<{
    seconds: number;
    at: number;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    curve?: number;
    color?: string;
}> = ({ seconds, at, x1, y1, x2, y2, curve = -24, color = BRAND.accent }) => {
    const t = clamp01((seconds - at) / GRAMMAR.connector);
    if (t <= 0 || t >= 1) {
        return null;
    }
    const point = pointOnConnector(x1, y1, x2, y2, easeOutCubic(t), curve);
    const fade = Math.sin(Math.PI * t);
    return (
        <g opacity={fade}>
            <circle cx={point.x} cy={point.y} r={9} fill={color} opacity={0.2} />
            <circle cx={point.x} cy={point.y} r={3.5} fill={color} />
        </g>
    );
};

/* ------------------------------------------------------------------ *
 * The four motion patterns, named as in the Codist spec.
 * A scene calls these instead of composing the primitives by hand.
 * ------------------------------------------------------------------ */

type Pt = { x: number; y: number };

const polylineLength = (points: Pt[]) => {
    let total = 0;
    for (let i = 1; i < points.length; i += 1) {
        total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
    }
    return total;
};

/** Point at 0..1 along a polyline, by arc length. */
export const pointOnPolyline = (points: Pt[], t: number): Pt => {
    const total = polylineLength(points);
    if (total === 0 || points.length < 2) {
        return points[0] ?? { x: 0, y: 0 };
    }
    let left = clamp01(t) * total;
    for (let i = 1; i < points.length; i += 1) {
        const seg = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
        if (left <= seg || i === points.length - 1) {
            const local = seg === 0 ? 0 : left / seg;
            return {
                x: points[i - 1].x + (points[i].x - points[i - 1].x) * local,
                y: points[i - 1].y + (points[i].y - points[i - 1].y) * local,
            };
        }
        left -= seg;
    }
    return points[points.length - 1];
};

const polylinePath = (points: Pt[], closed = false) =>
    points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") + (closed ? " Z" : "");

/**
 * GlowTrace: a glowing dot runs the outline of a shape and the outline is
 * drawn behind it. Nothing travels except the light; the shape itself is born
 * where it stays.
 */
export const GlowTrace: React.FC<{
    seconds: number;
    at: number;
    points: Pt[];
    closed?: boolean;
    color?: string;
    outline?: string;
    width?: number;
    dotSize?: number;
    duration?: number;
}> = ({
    seconds,
    at,
    points,
    closed = false,
    color = BRAND.accent,
    outline = BRAND.border,
    width = 2.5,
    dotSize = 5,
    duration = GRAMMAR.wipe,
}) => {
    const p = clamp01((seconds - at) / duration);
    if (p <= 0 || points.length < 2) {
        return null;
    }
    const d = polylinePath(points, closed);
    const ease = easeOutCubic(p);
    const dot = pointOnPolyline(closed ? [...points, points[0]] : points, ease);
    return (
        <g>
            <path
                d={d}
                fill="none"
                stroke={outline}
                strokeWidth={width}
                strokeLinecap="round"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - ease}
            />
            <circle cx={dot.x} cy={dot.y} r={dotSize * 2.4} fill={color} opacity={0.16} />
            <circle cx={dot.x} cy={dot.y} r={dotSize} fill={color} opacity={0.95} />
        </g>
    );
};

/**
 * TextAfterShape: text that appears only after the shape it names. It cannot
 * be scheduled before its shape: the birth time is the shape's time plus the
 * grammar's wipe, so a label never leads the thing it labels.
 */
export const textAfterShapeAt = (shapeAt: number) => shapeAt + GRAMMAR.wipe;

export const TextAfterShape: React.FC<{
    seconds: number;
    shapeAt: number;
    style?: CSSProperties;
    children: ReactNode;
}> = ({ seconds, shapeAt, style, children }) => (
    <div style={{ ...style, ...birthStyle(seconds, textAfterShapeAt(shapeAt)) }}>{children}</div>
);

/**
 * PulseAlongPath: the signal pulses that travel along an already drawn
 * connector. Each pulse runs once and stops; they are spaced by the grammar
 * step so only one thing moves at a time.
 */
export const PulseAlongPath: React.FC<{
    seconds: number;
    at: number;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    curve?: number;
    color?: string;
    pulses?: number;
}> = ({ seconds, at, x1, y1, x2, y2, curve = -24, color = BRAND.accent, pulses = 1 }) => (
    <g>
        {Array.from({ length: pulses }, (_, index) => (
            <SignalLight
                key={index}
                seconds={seconds}
                at={at + index * GRAMMAR.step}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                curve={curve}
                color={color}
            />
        ))}
    </g>
);

/**
 * SequentialEntrance: one scene, several elements, one entrance per grammar
 * step, in the order handed in. The scene author passes a list and gets each
 * item's birth time; it never counts steps by hand.
 */
export const SequentialEntrance: React.FC<{
    seconds: number;
    start: number;
    count: number;
    children: (index: number, at: number) => ReactNode;
}> = ({ start, count, children }) => (
    <>{Array.from({ length: count }, (_, index) => children(index, start + index * GRAMMAR.step))}</>
);

/** Birth time of the i-th element in a sequential entrance. */
export const entranceAt = (start: number, index: number) => start + index * GRAMMAR.step;
