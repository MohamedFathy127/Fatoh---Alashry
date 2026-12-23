import type { ReactNode } from "react";
import { Caption } from "./Caption";
import { Stage } from "./Stage";
import { BRAND } from "./tokens";

export const BrandedVideo: React.FC<{
    title: string;
    caption: string;
    children: ReactNode;
    showTitle?: boolean;
}> = ({ title, caption, children, showTitle = true }) => (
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
        <Caption>{caption}</Caption>
    </Stage>
);
