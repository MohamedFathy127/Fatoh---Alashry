import type { CSSProperties, ReactNode } from "react";
import {
    AbsoluteFill,
    Easing,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/Cairo";
import { loadFont as loadMonoFont } from "@remotion/google-fonts/IBMPlexMono";
import { BRAND } from "./tokens";

const { fontFamily } = loadFont("normal", {
    weights: ["400", "700", "800"],
    subsets: ["arabic", "latin"],
});

loadMonoFont("normal", {
    weights: ["400", "700"],
    subsets: ["latin"],
});

export const Stage: React.FC<{
    children: ReactNode;
}> = ({ children }) => (
    <AbsoluteFill
        style={{
            backgroundColor: BRAND.background,
            backgroundImage: `radial-gradient(${BRAND.pattern} 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
            color: BRAND.text,
            direction: "rtl",
            fontFamily,
            overflow: "hidden",
        }}
    >
        <div
            style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: BRAND.stageWidth,
                height: BRAND.stageHeight,
                scale: 1.5,
                transformOrigin: "top left",
            }}
        >
            {children}
        </div>
    </AbsoluteFill>
);

export const StageCue: React.FC<{
    text: string;
    style: CSSProperties;
}> = ({ text, style }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const entrance = spring({
        frame,
        fps,
        config: { damping: 16, stiffness: 120 },
    });

    return (
        <div
            style={{
                position: "absolute",
                zIndex: 6,
                color: BRAND.accent,
                fontSize: 38,
                fontWeight: 800,
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                opacity: interpolate(entrance, [0, 1], [0, 1]),
                scale: interpolate(entrance, [0, 1], [0.95, 1], {
                    easing: Easing.out(Easing.cubic),
                }),
                ...style,
            }}
        >
            {text}
        </div>
    );
};
