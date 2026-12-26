import React from "react";
import { BRAND } from "../tokens";
import { GRAMMAR, buildPlan, birthStyle, DrawConnector } from "../scene/Grammar";
import { clamp01, easeOutCubic } from "../scene/Motion";
import { ComponentFrame } from "./Frame";

export type ScatterPoint = { x: number; y: number; label?: string };

/** One point is one shape: its dot, its glow and the label under it all read from here. */
const POINT_RADIUS = 6;
/** The point label starts this far below the dot's own edge, so it never crowds it. */
const LABEL_GAP = 8;

/**
 * ScatterPlot: points on two axes, with an optional trend line. Give it the
 * points and the axis ranges; it scales them, places them and births them one
 * grammar step apart.
 */
export const ScatterPlot: React.FC<{
    seconds: number;
    start: number;
    x: number;
    y: number;
    width: number;
    height: number;
    title: string;
    points: ScatterPoint[];
    xMax?: number;
    yMax?: number;
    xLabel?: string;
    yLabel?: string;
    trend?: boolean;
    accentIndex?: number;
}> = ({
    seconds,
    start,
    x,
    y,
    width,
    height,
    title,
    points,
    xMax = 10,
    yMax = 100,
    xLabel,
    yLabel,
    trend = true,
    accentIndex = -1,
}) => {
    const plan = buildPlan(start, ["container", "connector", "label", ...points.map(() => "fill" as const), "fill"]);
    const plotLeft = 56;
    const plotRight = width - 30;
    const plotTop = 96;
    const plotBottom = height - 54;
    const sx = (value: number) => plotLeft + (value / xMax) * (plotRight - plotLeft);
    const sy = (value: number) => plotBottom - (value / yMax) * (plotBottom - plotTop);

    const n = points.length;
    const meanX = points.reduce((sum, p) => sum + p.x, 0) / n;
    const meanY = points.reduce((sum, p) => sum + p.y, 0) / n;
    const covariance = points.reduce((sum, p) => sum + (p.x - meanX) * (p.y - meanY), 0);
    const variance = points.reduce((sum, p) => sum + (p.x - meanX) ** 2, 0);
    const slope = variance === 0 ? 0 : covariance / variance;
    const intercept = meanY - slope * meanX;
    const trendAt = plan.at[3 + n];

    return (
        <ComponentFrame
            seconds={seconds}
            at={plan.at[0]}
            labelAt={plan.at[2]}
            x={x}
            y={y}
            width={width}
            height={height}
            title={title}
        >
            <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
                {[0, 0.25, 0.5, 0.75, 1].map((g) => (
                    <line
                        key={g}
                        x1={plotLeft}
                        x2={plotRight}
                        y1={plotBottom - (plotBottom - plotTop) * g}
                        y2={plotBottom - (plotBottom - plotTop) * g}
                        stroke={BRAND.pattern}
                        strokeWidth={1}
                        opacity={clamp01((seconds - plan.at[1]) / GRAMMAR.connector) * 0.9}
                    />
                ))}
                <line
                    x1={plotRight}
                    x2={plotLeft}
                    y1={plotBottom}
                    y2={plotBottom}
                    stroke={BRAND.border}
                    strokeWidth={2}
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - easeOutCubic(clamp01((seconds - plan.at[1]) / GRAMMAR.connector))}
                />
                <line
                    x1={plotRight}
                    x2={plotRight}
                    y1={plotBottom}
                    y2={plotTop}
                    stroke={BRAND.border}
                    strokeWidth={2}
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - easeOutCubic(clamp01((seconds - plan.at[1]) / GRAMMAR.connector))}
                />
                {trend && n > 1 ? (
                    <DrawConnector
                        seconds={seconds}
                        at={trendAt}
                        x1={sx(0)}
                        y1={sy(clamp01((intercept + slope * 0) / yMax) * yMax)}
                        x2={sx(xMax)}
                        y2={sy(clamp01((intercept + slope * xMax) / yMax) * yMax)}
                        curve={0}
                        color={BRAND.warning}
                        width={2}
                    />
                ) : null}
            </svg>
            {points.map((point, index) => {
                const at = plan.at[3 + index];
                const accent = index === accentIndex;
                return (
                    <React.Fragment key={`${point.x}-${point.y}-${index}`}>
                        <div
                            style={{
                                position: "absolute",
                                left: sx(point.x) - POINT_RADIUS,
                                top: sy(point.y) - POINT_RADIUS,
                                width: POINT_RADIUS * 2,
                                height: POINT_RADIUS * 2,
                                borderRadius: "50%",
                                background: accent ? BRAND.accent : BRAND.text,
                                boxShadow: accent ? `0 0 18px ${BRAND.accent}88` : "none",
                                ...birthStyle(seconds, at),
                            }}
                        />
                        {point.label ? (
                            <div
                                style={{
                                    position: "absolute",
                                    left: sx(point.x) - 40,
                                    width: 80,
                                    top: sy(point.y) + POINT_RADIUS + LABEL_GAP,
                                    textAlign: "center",
                                    color: accent ? BRAND.accent : BRAND.muted,
                                    fontSize: 11,
                                    fontFamily: BRAND.fontMono,
                                    direction: "ltr",
                                    ...birthStyle(seconds, at + GRAMMAR.wipe),
                                }}
                            >
                                {point.label}
                            </div>
                        ) : null}
                    </React.Fragment>
                );
            })}
            {xLabel ? (
                <div
                    style={{
                        position: "absolute",
                        left: plotLeft,
                        width: plotRight - plotLeft,
                        top: height - 40,
                        textAlign: "center",
                        color: BRAND.muted,
                        fontSize: 12,
                        ...birthStyle(seconds, plan.at[1] + GRAMMAR.connector),
                    }}
                >
                    {xLabel}
                </div>
            ) : null}
            {yLabel ? (
                <div
                    style={{
                        position: "absolute",
                        left: plotRight - 96,
                        width: 96,
                        top: plotTop - 26,
                        textAlign: "right",
                        color: BRAND.muted,
                        fontSize: 12,
                        ...birthStyle(seconds, plan.at[1] + GRAMMAR.connector),
                    }}
                >
                    {yLabel}
                </div>
            ) : null}
        </ComponentFrame>
    );
};
