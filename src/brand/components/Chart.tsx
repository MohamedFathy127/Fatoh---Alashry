import React from "react";
import { BRAND } from "../tokens";
import { GRAMMAR, buildPlan, birthStyle, GlowTrace, insetBox } from "../scene/Grammar";
import { clamp01, easeOutCubic } from "../scene/Motion";
import { ComponentFrame } from "./Frame";

export type ChartDatum = { label: string; value: number };

/** One bar is one shape: the fill, its radius and the trace drawn on it all come from here. */
const BAR_RADIUS = 8;
const TRACE_WIDTH = 1.5;
/** The value label clears the bar top by this much: the trace light runs along
 *  the bar's own top edge, and the label may never crowd it. */
const VALUE_GAP = 34;

/**
 * Chart: a column chart from plain data. Give it labels and values; it works out
 * the scale, the baseline, the bar widths and the order the bars fill in.
 */
export const Chart: React.FC<{
    seconds: number;
    start: number;
    x: number;
    y: number;
    width: number;
    height: number;
    title: string;
    data: ChartDatum[];
    unit?: string;
    accentIndex?: number;
}> = ({ seconds, start, x, y, width, height, title, data, unit = "", accentIndex = -1 }) => {
    const plan = buildPlan(start, ["container", "connector", "label", ...data.map(() => "fill" as const)]);
    const bodyTop = 70;
    const plotLeft = 18;
    const plotRight = width - 44;
    const plotTop = bodyTop + 18;
    const plotBottom = height - 44;
    const plotHeight = plotBottom - plotTop;
    const max = Math.max(...data.map((d) => d.value), 1);
    const slot = (plotRight - plotLeft) / data.length;
    const barWidth = Math.min(52, slot * 0.52);
    const accent = accentIndex >= 0 && accentIndex < data.length ? accentIndex : -1;
    const accentCentre = accent >= 0 ? plotRight - slot * (accent + 0.5) : 0;
    const accentHeight = accent >= 0 ? (data[accent].value / max) * plotHeight : 0;
    const accentTrace =
        accent >= 0
            ? insetBox(
                  {
                      x: accentCentre - barWidth / 2,
                      y: plotBottom - accentHeight,
                      width: barWidth,
                      height: accentHeight,
                      radius: BAR_RADIUS,
                  },
                  TRACE_WIDTH / 2,
              )
            : null;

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
                {[0, 0.5, 1].map((g) => (
                    <line
                        key={g}
                        x1={plotLeft}
                        x2={plotRight}
                        y1={plotBottom - plotHeight * g}
                        y2={plotBottom - plotHeight * g}
                        stroke={BRAND.pattern}
                        strokeWidth={1}
                        opacity={clamp01((seconds - plan.at[1]) / GRAMMAR.connector)}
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
            </svg>
            {data.map((datum, index) => {
                const at = plan.at[3 + index];
                const grow = easeOutCubic(clamp01((seconds - at) / GRAMMAR.wipe));
                const barHeight = (datum.value / max) * plotHeight * grow;
                const centre = plotRight - slot * (index + 0.5);
                const isAccent = index === accent;
                return (
                    <React.Fragment key={datum.label}>
                        <div
                            style={{
                                position: "absolute",
                                left: centre - barWidth / 2,
                                top: plotBottom - barHeight,
                                width: barWidth,
                                height: Math.max(barHeight, 0.01),
                                borderRadius: BAR_RADIUS,
                                background: isAccent
                                    ? `linear-gradient(180deg, ${BRAND.accent} 0%, ${BRAND.accent}99 100%)`
                                    : `linear-gradient(180deg, ${BRAND.border} 0%, ${BRAND.surface} 100%)`,
                                border: isAccent ? undefined : `1px solid ${BRAND.border}`,
                                boxSizing: "border-box",
                                opacity: grow > 0 ? 1 : 0,
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                left: centre - slot / 2,
                                width: slot,
                                top: plotBottom - barHeight - VALUE_GAP,
                                textAlign: "center",
                                direction: "ltr",
                                fontFamily: BRAND.fontMono,
                                fontSize: 14,
                                fontWeight: 700,
                                color: isAccent ? BRAND.accent : BRAND.text,
                                ...birthStyle(seconds, at + GRAMMAR.wipe),
                            }}
                        >
                            {datum.value}
                            {unit}
                        </div>
                        <div
                            style={{
                                position: "absolute",
                                left: centre - slot / 2,
                                width: slot,
                                top: plotBottom + 10,
                                textAlign: "center",
                                color: BRAND.muted,
                                fontSize: 13,
                                ...birthStyle(seconds, at + GRAMMAR.wipe),
                            }}
                        >
                            {datum.label}
                        </div>
                    </React.Fragment>
                );
            })}
            {/* The accent outline is drawn on the bar's own rounded geometry, over the
                fill, so the highlight and the bar are one shape and not a box on a box. */}
            {accentTrace ? (
                <svg width={width} height={height} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
                    <GlowTrace
                        seconds={seconds}
                        at={plan.at[3 + accent] + GRAMMAR.wipe}
                        box={accentTrace}
                        color={BRAND.accent}
                        outline={BRAND.accent}
                        width={TRACE_WIDTH}
                        dotSize={4}
                    />
                </svg>
            ) : null}
        </ComponentFrame>
    );
};
