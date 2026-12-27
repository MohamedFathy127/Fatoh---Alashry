import type { ReactNode } from "react";
import { Caption } from "./Caption";
import { Stage } from "./Stage";
import { BRAND } from "./tokens";

export const BrandedVideo: React.FC<{
    title: string;
    caption: string;
    children: ReactNode;
    showTitle?: boolean;
    /** Current frame, passed through so the caption can animate its entry. */
    frame?: number;
    /** First frame of the current caption, from the video's own timings. */
    captionEnterFrame?: number;
}> = ({
    title,
    caption,
    children,
    showTitle = true,
    frame,
    captionEnterFrame,
}) => (
    <Stage>
        {showTitle ? (
            <div
                style={{
                    position: "absolute",
                    top: 40,
                    right: 60,
                    color: BRAND.muted,
                    fontSize: 20,
                    fontWeight: 800,
                    zIndex: 8,
                }}
            >
                {title}
            </div>
        ) : null}
        {children}
        <Caption frame={frame} enterFrame={captionEnterFrame}>
            {caption}
        </Caption>
    </Stage>
);
