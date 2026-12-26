import React from "react";
import type { CSSProperties, ReactNode } from "react";
import { BRAND } from "../tokens";
import { birthStyle } from "../scene/Grammar";
import { TextAfterShape } from "../scene/Grammar";

/**
 * The panel every content component sits in: one border, one title, both born
 * in place. Components lay themselves out inside it, so a scene author never
 * places the frame or the heading by hand.
 */
export const ComponentFrame: React.FC<{
    seconds: number;
    at: number;
    labelAt: number;
    x: number;
    y: number;
    width: number;
    height: number;
    title: string;
    children: ReactNode;
}> = ({ seconds, at, labelAt, x, y, width, height, title, children }) => (
    <div style={{ position: "absolute", left: x, top: y, width, height, boxSizing: "border-box", ...birthStyle(seconds, at, 0.3) }}>
        <div
            style={{
                position: "absolute",
                inset: 0,
                borderRadius: 20,
                border: `1.5px solid ${BRAND.border}`,
                background: `linear-gradient(150deg, ${BRAND.surface} 0%, ${BRAND.background} 100%)`,
            }}
        />
        <div style={{ position: "absolute", inset: 0, padding: "18px 22px", boxSizing: "border-box", direction: "rtl" }}>
            <TextAfterShape
                seconds={seconds}
                shapeAt={labelAt}
                style={{
                    color: BRAND.text,
                    fontSize: 21,
                    fontWeight: 900,
                    textAlign: "right",
                    lineHeight: 1.2,
                }}
            >
                {title}
            </TextAfterShape>
            {children}
        </div>
    </div>
);

export const frameBodyStyle = (top: number): CSSProperties => ({
    position: "absolute",
    top,
    left: 22,
    right: 22,
    bottom: 18,
});

/**
 * Frames never touch. Two frames that share an edge stack their 1.5px borders
 * into one 2px seam, and their corner radii pull away from each other and open
 * a notch at every junction: one panel then reads as sitting over or inside the
 * other. Every panel is placed by these two helpers instead of by hand, so the
 * gutter is the same everywhere and the outer edges of a column line up.
 */
export const FRAME_GUTTER = 20;

export type PanelRect = { x: number; y: number; width: number; height: number };

const splitPanelSpan = (start: number, span: number, ratios: number[], gutter: number) => {
    const usable = Math.max(0, span - gutter * (ratios.length - 1));
    const sum = ratios.reduce((total, ratio) => total + ratio, 0) || 1;
    let at = start;
    return ratios.map((ratio) => {
        const size = (ratio / sum) * usable;
        const cell = { start: at, size };
        at += size + gutter;
        return cell;
    });
};

/** Panels side by side inside an area, one gutter apart, filling it edge to edge. */
export const panelColumns = (area: PanelRect, ratios: number[], gutter = FRAME_GUTTER): PanelRect[] =>
    splitPanelSpan(area.x, area.width, ratios, gutter).map((cell) => ({
        x: cell.start,
        y: area.y,
        width: cell.size,
        height: area.height,
    }));

/** Panels stacked inside an area, one gutter apart, filling it top to bottom. */
export const panelRows = (area: PanelRect, ratios: number[], gutter = FRAME_GUTTER): PanelRect[] =>
    splitPanelSpan(area.y, area.height, ratios, gutter).map((cell) => ({
        x: area.x,
        y: cell.start,
        width: area.width,
        height: cell.size,
    }));
