import { BRAND } from "./tokens";

export const MessageBubble: React.FC<{
    x: number;
    y: number;
    color?: string;
    children: React.ReactNode;
}> = ({ x, y, color = BRAND.accent, children }) => (
    <div
        style={{
            position: "absolute",
            left: x,
            top: y,
            backgroundColor: color,
            color: BRAND.text,
            padding: "8px 16px",
            borderRadius: 999,
            fontSize: 15,
            fontWeight: 700,
            whiteSpace: "nowrap",
            zIndex: 4,
        }}
    >
        {children}
    </div>
);
