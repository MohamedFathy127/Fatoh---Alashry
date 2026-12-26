import React from "react";
import { BRAND } from "../tokens";
import { birthStyle, entranceAt } from "../scene/Grammar";

/**
 * Title: a scene headline, born in place, with an optional mono kicker above it.
 * The scene gives words; the component owns the type scale and the layout.
 */
export const Title: React.FC<{
    seconds: number;
    start: number;
    text: string;
    kicker?: string;
    x?: number;
    y?: number;
    width?: number;
    size?: number;
    accent?: boolean;
}> = ({ seconds, start, text, kicker, x = 0, y = 34, width = BRAND.stageWidth, size = 34, accent = false }) => (
    <div style={{ position: "absolute", left: x, top: y, width, textAlign: "center", direction: "rtl" }}>
        {kicker ? (
            <div
                style={{
                    ...birthStyle(seconds, entranceAt(start, 0)),
                    color: BRAND.accent,
                    fontFamily: BRAND.fontMono,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: 1.4,
                    direction: "ltr",
                    textAlign: "center",
                    marginBottom: 8,
                }}
            >
                {kicker}
            </div>
        ) : null}
        <div
            style={{
                ...birthStyle(seconds, entranceAt(start, kicker ? 1 : 0)),
                color: accent ? BRAND.accent : BRAND.text,
                fontSize: size,
                fontWeight: 900,
                lineHeight: 1.25,
            }}
        >
            {text}
        </div>
    </div>
);
