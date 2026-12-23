import type { CSSProperties, FC, ReactNode } from "react";
import { BRAND } from "../../../brand/tokens";

type Position = {
    x: number;
    y: number;
};

type CardProps = {
    x: number;
    y: number;
    width?: number;
    height?: number;
    children: ReactNode;
    accent?: boolean;
    opacity?: number;
    scale?: number;
    padding?: number;
    style?: CSSProperties;
};

export const Card: FC<CardProps> = ({
    x,
    y,
    width = 260,
    height,
    children,
    accent = false,
    opacity,
    scale,
    padding,
    style,
}) => {
    return (
        <div
            style={{
                position: "absolute",
                left: x,
                top: y,
                width,
                height,
                boxSizing: "border-box",
                padding: padding ?? 22,
                borderRadius: 22,
                opacity,
                transform: scale === undefined ? undefined : `scale(${scale})`,
                background: BRAND.surface,
                border: `1px solid ${
                    accent ? BRAND.accent : BRAND.border
                }`,
                color: BRAND.text,
                boxShadow: accent
                    ? `0 0 35px ${BRAND.accent}22`
                    : "0 12px 35px #00000035",
                direction: "rtl",
                ...style,
            }}
        >
            {children}
        </div>
    );
};

type ArrowProps = {
    from?: Position;
    to?: Position;
    x1?: number;
    y1?: number;
    x2?: number;
    y2?: number;
    progress?: number;
    opacity?: number;
    color?: string;
    curve?: number;
    curved?: boolean;
};

export const Arrow: FC<ArrowProps> = ({
    from,
    to,
    x1,
    y1,
    x2,
    y2,
    progress = 1,
    opacity,
    color = BRAND.accent,
    curve = 0,
    curved = true,
}) => {
    const start = from ?? { x: x1 ?? 0, y: y1 ?? 0 };
    const end = to ?? { x: x2 ?? 0, y: y2 ?? 0 };
    const controlX = (start.x + end.x) / 2;
    const controlY = curved
        ? (start.y + end.y) / 2 + curve
        : (start.y + end.y) / 2;

    const path = curved
        ? `M ${start.x} ${start.y} Q ${controlX} ${controlY} ${end.x} ${end.y}`
        : `M ${start.x} ${start.y} L ${end.x} ${end.y}`;

    return (
        <svg
            width="1280"
            height="720"
            viewBox="0 0 1280 720"
            style={{
                position: "absolute",
                inset: 0,
                overflow: "visible",
                pointerEvents: "none",
                opacity,
            }}
        >
            <defs>
                <marker
                    id="chapter-one-arrow-head"
                    markerWidth="10"
                    markerHeight="10"
                    refX="7"
                    refY="3"
                    orient="auto"
                >
                    <path
                        d="M0,0 L0,6 L8,3 z"
                        fill={color}
                    />
                </marker>
            </defs>

            <path
                d={path}
                fill="none"
                stroke={color}
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="1"
                strokeDashoffset={1 - progress}
                pathLength="1"
                markerEnd={
                    progress > 0.96
                        ? "url(#chapter-one-arrow-head)"
                        : undefined
                }
                opacity={0.9}
            />
        </svg>
    );
};

type VideoThumbnailProps = {
    x?: number;
    y?: number;
    width?: number;
    size?: number;
    label?: string;
    progress?: number;
};

export const VideoThumbnail: FC<VideoThumbnailProps> = ({
    x,
    y,
    width,
    size,
    label = "VIDEO_01",
    progress = 0,
}) => {
    const thumbnailWidth = size ?? width ?? 300;

    return (
        <div
            style={{
                position: x === undefined || y === undefined ? "relative" : "absolute",
                left: x,
                top: y,
                width: thumbnailWidth,
                padding: 12,
                borderRadius: 20,
                background: BRAND.surface,
                border: `1px solid ${BRAND.border}`,
                boxSizing: "border-box",
                direction: "ltr",
                boxShadow: "0 15px 45px #00000055",
            }}
        >
            <div
                style={{
                    height: thumbnailWidth * 0.52,
                    borderRadius: 13,
                    background:
                        "linear-gradient(135deg, #292930 0%, #17171D 55%, #35191D 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        width: 58,
                        height: 58,
                        borderRadius: 50,
                        background: BRAND.accent,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#FFFFFF",
                        fontSize: 24,
                        paddingLeft: 4,
                        boxSizing: "border-box",
                    }}
                >
                    ▶
                </div>

                <div
                    style={{
                        position: "absolute",
                        top: 14,
                        left: 14,
                        color: BRAND.muted,
                        fontFamily: BRAND.fontMono,
                        fontSize: 11,
                        letterSpacing: 1,
                    }}
                >
                    {label}
                </div>

                <div
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        width: `${Math.max(0, Math.min(1, progress)) * 100}%`,
                        height: 4,
                        background: BRAND.accent,
                    }}
                />
            </div>

            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: 12,
                    color: BRAND.text,
                    fontSize: 14,
                    fontWeight: 700,
                }}
            >
                <span>الفيديو الأصلي</span>
                <span
                    style={{
                        color: BRAND.muted,
                        fontFamily: BRAND.fontMono,
                        fontSize: 10,
                    }}
                >
                    4K · MP4
                </span>
            </div>
        </div>
    );
};

type CountryProps = {
    x: number;
    y: number;
    code: string;
    name: string;
    detail: string;
    device?: string;
    opacity?: number;
    frame?: number;
    delay?: number;
};

export const Country: FC<CountryProps> = ({
    x,
    y,
    code,
    name,
    detail,
    opacity,
}) => {
    return (
        <Card x={x} y={y} width={260} opacity={opacity}>
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    direction: "rtl",
                }}
            >
                <div
                    style={{
                        width: 54,
                        height: 54,
                        borderRadius: 16,
                        background: "#25252D",
                        border: `1px solid ${BRAND.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: BRAND.accent,
                        fontFamily: BRAND.fontMono,
                        fontWeight: 700,
                        fontSize: 15,
                        direction: "ltr",
                    }}
                >
                    {code}
                </div>

                <div style={{ flex: 1 }}>
                    <div
                        style={{
                            color: BRAND.text,
                            fontSize: 21,
                            fontWeight: 800,
                        }}
                    >
                        {name}
                    </div>

                    <div
                        style={{
                            color: BRAND.muted,
                            fontSize: 13,
                            marginTop: 5,
                        }}
                    >
                        {detail}
                    </div>
                </div>

                <div
                    style={{
                        width: 8,
                        height: 8,
                        borderRadius: 50,
                        background: BRAND.success,
                        boxShadow: `0 0 12px ${BRAND.success}88`,
                    }}
                />
            </div>
        </Card>
    );
};

type RevealLensProps = {
    x?: number;
    y?: number;
    size?: number;
    label?: string;
    frame?: number;
    progress?: number;
    children?: ReactNode;
};

export const RevealLens: FC<RevealLensProps> = ({
    x = 550,
    y = 270,
    size = 180,
    label = "الحقيقة",
    progress = 1,
    children,
}) => {
    return (
        <div
            style={{
                position: "absolute",
                left: x,
                top: y,
                width: size,
                opacity: progress,
                transform: `scale(${0.94 + progress * 0.06})`,
                height: size,
                borderRadius: "50%",
                boxSizing: "border-box",
                border: `5px solid ${BRAND.accent}`,
                background: "#E5242F12",
                boxShadow: `0 0 0 12px #E5242F12, 0 0 45px #E5242F35`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                textAlign: "center",
            }}
        >
            <div
                style={{
                    padding: 16,
                    color: BRAND.text,
                    direction: "rtl",
                }}
            >
                {children ?? (
                    <div
                        style={{
                            fontSize: 18,
                            fontWeight: 800,
                        }}
                    >
                        {label}
                    </div>
                )}
            </div>

            <div
                style={{
                    position: "absolute",
                    width: 48,
                    height: 12,
                    borderRadius: 20,
                    background: BRAND.accent,
                    right: -28,
                    bottom: 3,
                    transform: "rotate(45deg)",
                }}
            />
        </div>
    );
};

type EyebrowProps = {
    children: ReactNode;
};

export const Label: FC<{ children: ReactNode; color?: string }> = ({
    children,
    color = BRAND.muted,
}) => (
    <div
        style={{
            color,
            fontFamily: BRAND.fontMono,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: 1,
            direction: "ltr",
            marginBottom: 14,
        }}
    >
        {children}
    </div>
);

export const Eyebrow: FC<EyebrowProps> = ({ children }) => (
    <div
        style={{
            color: BRAND.accent,
            fontFamily: BRAND.fontMono,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: 1.5,
            direction: "rtl",
        }}
    >
        {children}
    </div>
);

type BigTextProps = {
    children: ReactNode;
    size?: number;
    align?: "right" | "center" | "left";
    color?: string;
};

export const BigText: FC<BigTextProps> = ({
    children,
    size = 34,
    align = "right",
    color = BRAND.text,
}) => (
    <div
        style={{
            color,
            fontFamily: BRAND.fontArabic,
            fontSize: size,
            lineHeight: 1.45,
            fontWeight: 800,
            textAlign: align,
            direction: "rtl",
        }}
    >
        {children}
    </div>
);

export const SmallText: FC<{
    children: ReactNode;
    color?: string;
}> = ({ children, color = BRAND.muted }) => (
    <div
        style={{
            color,
            fontFamily: BRAND.fontArabic,
            fontSize: 17,
            lineHeight: 1.6,
            direction: "rtl",
        }}
    >
        {children}
    </div>
);