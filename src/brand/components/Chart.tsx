import React from "react";
import { BRAND } from "../tokens";
import { GRAMMAR, buildPlan, birthStyle, GlowTrace } from "../scene/Grammar";
import { clamp01, easeOutCubic } from "../scene/Motion";
import { ComponentFrame } from "./Frame";

export type ChartDatum = { label: string; value: number };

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
                {accentIndex >= 0 && accentIndex < data.length ? (
                    (() => {
                        const index = accentIndex;
                        const centre = plotRight - slot * (index + 0.5);
                        const barHeight = (data[index].value / max) * plotHeight;
                        const left = centre - barWidth / 2;
                        const top = plotBottom - barHeight;
                        return (
                            <GlowTrace
                                seconds={seconds}
                                at={plan.at[3 + index] + GRAMMAR.wipe}
                                closed
                                points={[
                                    { x: left, y: top },
                                    { x: left + barWidth, y: top },
                                    { x: left + barWidth, y: plotBottom },
                                    { x: left, y: plotBottom },
                                ]}
                                color={BRAND.accent}
                                outline={BRAND.accent}
                                width={1.5}
                                dotSize={4}
                            />
                        );
                    })()
                ) : null}
            </svg>
            {data.map((datum, index) => {
                const at = plan.at[3 + index];
                const grow = easeOutCubic(clamp01((seconds - at) / GRAMMAR.wipe));
                const barHeight = (datum.value / max) * plotHeight * grow;
                const centre = plotRight - slot * (index + 0.5);
                const accent = index === accentIndex;
                return (
                    <React.Fragment key={datum.label}>
                        <div
                            style={{
                                position: "absolute",
                                left: centre - barWidth / 2,
                                top: plotBottom - barHeight,
                                width: barWidth,
                                height: Math.max(barHeight, 0.01),
                                borderRadius: 8,
                                background: accent
                                    ? `linear-gradient(180deg, ${BRAND.accent} 0%, ${BRAND.accent}99 100%)`
                                    : `linear-gradient(180deg, ${BRAND.border} 0%, ${BRAND.surface} 100%)`,
                                border: `1px solid ${accent ? BRAND.accent : BRAND.border}`,
                                boxSizing: "border-box",
                                opacity: grow > 0 ? 1 : 0,
                            }}
                        />
                        <div
                            style={{
                                position: "absolute",
                                left: centre - slot / 2,
                                width: slot,
                                top: plotBottom - barHeight - 26,
                                textAlign: "center",
                                direction: "ltr",
                                fontFamily: BRAND.fontMono,
                                fontSize: 14,
                                fontWeight: 700,
                                color: accent ? BRAND.accent : BRAND.text,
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
        </ComponentFrame>
    );
};
