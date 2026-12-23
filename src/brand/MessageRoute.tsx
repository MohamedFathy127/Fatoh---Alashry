import { interpolate, useCurrentFrame } from "remotion";
import { BRAND } from "./tokens";

export const MessageRoute: React.FC<{
    fromX: number;
    toX: number;
    startFrame: number;
    endFrame: number;
    holdUntilFrame?: number;
}> = ({ fromX, toX, startFrame, endFrame, holdUntilFrame }) => {
    const frame = useCurrentFrame();
    const centerX = interpolate(frame, [startFrame, endFrame], [fromX, toX], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const fadeStart = holdUntilFrame ?? endFrame;
    const opacity = interpolate(
        frame,
        [startFrame - 2, startFrame, fadeStart, fadeStart + 2],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
    );
    const movingLeft = toX < fromX;
    const trailStart = movingLeft ? centerX : fromX;
    const trailWidth = Math.abs(centerX - fromX);

    return (
        <div
            style={{
                position: "absolute",
                inset: 0,
                opacity,
                pointerEvents: "none",
                zIndex: 4,
            }}
        >
            <div
                style={{
                    position: "absolute",
                    left: `${trailStart * 100}%`,
                    top: "58%",
                    width: `${trailWidth * 100}%`,
                    height: 6,
                    translate: "0 -50%",
                    backgroundColor: BRAND.accent,
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: `${centerX * 100}%`,
                    top: "58%",
                    width: 164,
                    height: 72,
                    translate: "-50% -50%",
                    border: `5px solid ${BRAND.border}`,
                    borderRadius: 16,
                    backgroundColor: BRAND.accent,
                    color: BRAND.text,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: BRAND.fontArabic,
                    fontSize: 28,
                    fontWeight: 800,
                    direction: "rtl",
                }}
            >
                <span
                    style={{
                        position: "absolute",
                        [movingLeft ? "left" : "right"]: -22,
                        top: "50%",
                        width: 0,
                        height: 0,
                        translate: "0 -50%",
                        borderTop: "20px solid transparent",
                        borderBottom: "20px solid transparent",
                        [movingLeft ? "borderRight" : "borderLeft"]:
                            `24px solid ${BRAND.accent}`,
                    }}
                />
                رسالة
            </div>
        </div>
    );
};