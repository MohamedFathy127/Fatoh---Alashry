import { BRAND } from "./tokens";
import { clamp01, easeOutCubic } from "./scene/Motion";

/**
 * Caption — STYLE.md §«الكابشن — المواصفة الكاملة».
 *
 * Plain burned-in text: no box, no background fill, no border, no radius, no
 * shadow. The text sits on the dot grid itself, pinned to `top: 604` inside the
 * 1280x720 stage, centred, max 1020 wide, 26px Cairo at weight 700.
 *
 * Progressive entry: over 8 frames, `opacity` 0 -> 1 and `translateY` 7px -> 0,
 * measured from the first frame of the current caption. Pass `frame` and
 * `enterFrame` to animate; without them the caption renders fully visible so
 * existing callers keep working unchanged.
 */
export const Caption: React.FC<{
    children: React.ReactNode;
    frame?: number;
    enterFrame?: number;
}> = ({ children, frame, enterFrame }) => {
    const t =
        frame === undefined || enterFrame === undefined
            ? 1
            : easeOutCubic(clamp01((frame - enterFrame) / 8));

    return (
        <div
            dir="rtl"
            style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 604,
                display: "flex",
                justifyContent: "center",
                zIndex: 8,
                pointerEvents: "none",
            }}
        >
            <div
                style={{
                    maxWidth: 1020,
                    width: "100%",
                    opacity: t,
                    transform: `translateY(${(1 - t) * 7}px)`,
                }}
            >
                <div
                    style={{
                        color: BRAND.text,
                        fontSize: 26,
                        fontWeight: 700,
                        lineHeight: 1.45,
                        textAlign: "center",
                    }}
                >
                    {children}
                </div>
            </div>
        </div>
    );
};
