import { BRAND } from "./tokens";

export const Arrow: React.FC<{
    path: string;
    length: number;
    progress: number;
    color?: string;
    dashed?: boolean;
    opacity?: number;
}> = ({
    path,
    length,
    progress,
    color = BRAND.accent,
    dashed = false,
    opacity = 1,
}) => (
    <svg
        viewBox="0 0 1280 720"
        style={{
            position: "absolute",
            inset: 0,
            width: 1280,
            height: 720,
            overflow: "visible",
            pointerEvents: "none",
            zIndex: 1,
            opacity,
        }}
    >
        <path
            d={path}
            fill="none"
            stroke={color}
            strokeWidth={3.5}
            strokeDasharray={dashed ? "10 10" : length}
            strokeDashoffset={dashed ? 0 : length * (1 - progress)}
        />
    </svg>
);

export const BlockedCross: React.FC<{ opacity: number }> = ({ opacity }) => (
    <svg
        viewBox="0 0 1280 720"
        style={{
            position: "absolute",
            inset: 0,
            width: 1280,
            height: 720,
            pointerEvents: "none",
            zIndex: 3,
            opacity,
        }}
    >
        <g stroke={BRAND.accent} strokeWidth={5} strokeLinecap="round">
            <line x1="378" y1="342" x2="406" y2="398" />
            <line x1="406" y1="342" x2="378" y2="398" />
        </g>
    </svg>
);
