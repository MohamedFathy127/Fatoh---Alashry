import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "./tokens";

export const Magnifier: React.FC<{
    startFrame: number;
    endFrame: number;
    startX: number;
}> = ({ startFrame, endFrame, startX }) => {
    const frame = useCurrentFrame();
    const x = interpolate(frame, [startFrame, startFrame + 60], [startX, 0.5], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const opacity = interpolate(
        frame,
        [startFrame - 4, startFrame + 6, endFrame - 8, endFrame],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    const zoom = interpolate(
        frame,
        [startFrame, startFrame + 60],
        [0.94, 1.08],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );

    return (
        <div
            style={{
                position: "absolute",
                left: `${x * 100}%`,
                top: "4%",
                width: 210,
                height: 210,
                translate: "-50% 0",
                scale: zoom,
                opacity,
                zIndex: 5,
                pointerEvents: "none",
            }}
        >
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    border: `8px solid ${BRAND.accent}`,
                    borderRadius: "50%",
                    backgroundColor: BRAND.background,
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    fontFamily: BRAND.fontArabic,
                    textAlign: "center",
                }}
            >
                <span style={{ color: BRAND.accent, fontSize: 34, fontWeight: 800 }}>
                    الرسالة
                </span>
                <span style={{ color: BRAND.text, fontSize: 25, fontWeight: 700 }}>
                    المستلم: صاحبك
                </span>
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "65%",
                    top: 190,
                    width: 15,
                    height: 84,
                    borderRadius: 12,
                    backgroundColor: BRAND.accent,
                    rotate: "42deg",
                    transformOrigin: "top center",
                }}
            />
        </div>
    );
};