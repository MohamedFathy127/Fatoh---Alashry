import { BRAND } from "./tokens";

export const Caption: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => (
    <div
        dir="rtl"
        style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 42,
            display: "flex",
            justifyContent: "center",
            zIndex: 8,
        }}
    >
        <div
            style={{
                backgroundColor: "rgba(24,24,29,0.92)",
                border: `1px solid ${BRAND.border}`,
                borderRadius: 14,
                padding: "12px 26px",
                maxWidth: 1120,
                boxSizing: "border-box",
                color: BRAND.text,
                fontSize: 21,
                fontWeight: 700,
                lineHeight: 1.4,
                textAlign: "center",
            }}
        >
            {children}
        </div>
    </div>
);
