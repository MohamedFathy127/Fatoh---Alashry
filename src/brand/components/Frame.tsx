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
