import { BRAND } from "./tokens";

export const Phone: React.FC<{
    label: string;
    role: "sender" | "recipient";
    messageText: string;
    sendText: string;
    onlineText: string;
    offlineText: string;
    x: number;
    y: number;
    offline?: boolean;
    messageOpacity?: number;
    opacity?: number;
    scale?: number;
    sendScale?: number;
}> = ({
    label,
    role,
    messageText,
    sendText,
    onlineText,
    offlineText,
    x,
    y,
    offline = false,
    messageOpacity = 0.15,
    opacity = 1,
    scale = 1,
    sendScale = 1,
}) => (
    <div
        style={{
            position: "absolute",
            left: x,
            top: y,
            width: 210,
            height: 330,
            borderRadius: 28,
            backgroundColor: BRAND.surface,
            border: `2px solid ${offline ? BRAND.accent : BRAND.border}`,
            padding: 16,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity,
            scale,
            zIndex: 2,
            color: BRAND.text,
            fontFamily: BRAND.fontArabic,
        }}
    >
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 15,
                fontWeight: 700,
                borderBottom: `1px solid ${BRAND.border}`,
                paddingBottom: 8,
            }}
        >
            <span>{label}</span>
            {role === "recipient" ? (
                <span style={{ fontSize: 16 }}>{offline ? "📵" : "📶"}</span>
            ) : null}
        </div>
        {role === "sender" ? (
            <>
                <div
                    style={{
                        alignSelf: "flex-start",
                        backgroundColor: BRAND.border,
                        padding: "10px 12px",
                        borderRadius: 14,
                        fontSize: 15,
                    }}
                >
                    {messageText}
                </div>
                <div
                    style={{
                        backgroundColor: BRAND.accent,
                        color: BRAND.text,
                        borderRadius: 12,
                        padding: "9px 0",
                        textAlign: "center",
                        fontSize: 16,
                        fontWeight: 800,
                        scale: sendScale,
                    }}
                >
                    {sendText}
                </div>
            </>
        ) : (
            <>
                <div
                    style={{
                        backgroundColor: "#12322B",
                        border: `1px solid ${BRAND.success}`,
                        padding: "10px 12px",
                        borderRadius: 14,
                        fontSize: 15,
                        opacity: messageOpacity,
                    }}
                >
                    {messageText}{" "}
                    <span style={{ fontSize: 12, color: "#6EE7B7" }}>✓✓</span>
                </div>
                <div
                    style={{
                        fontSize: 13,
                        textAlign: "center",
                        color: offline ? "#FCA5A5" : "#6EE7B7",
                        fontWeight: 700,
                    }}
                >
                    {offline ? offlineText : onlineText}
                </div>
            </>
        )}
    </div>
);

export const Server: React.FC<{
    visible: boolean;
    entrance: number;
    offline: boolean;
    queueOpacity: number;
    spinDegrees: number;
    label: string;
    queueText: string;
}> = ({
    visible,
    entrance,
    offline,
    queueOpacity,
    spinDegrees,
    label,
    queueText,
}) => {
    if (!visible) {
        return null;
    }

    return (
        <div
            style={{
                position: "absolute",
                left: 510,
                top: 215,
                width: 260,
                height: 320,
                borderRadius: 24,
                backgroundColor: BRAND.surface,
                border: `2px solid ${offline ? BRAND.warning : BRAND.accent}`,
                padding: 18,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: entrance,
                scale: 0.86 + 0.14 * entrance,
                zIndex: 2,
                color: BRAND.text,
                fontFamily: BRAND.fontArabic,
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <span style={{ fontSize: 22, fontWeight: 800 }}>{label}</span>
                <span
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        fontSize: 13,
                        fontFamily: BRAND.fontMono,
                        color: BRAND.success,
                        direction: "ltr",
                    }}
                >
                    <span
                        style={{
                            display: "inline-block",
                            width: 12,
                            height: 12,
                            borderRadius: "50%",
                            border: `2px solid ${BRAND.success}`,
                            borderTopColor: "transparent",
                            rotate: `${spinDegrees}deg`,
                        }}
                    />
                    24/7
                </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[0, 1, 2].map((unit) => (
                    <div
                        key={unit}
                        style={{
                            height: 34,
                            borderRadius: 10,
                            backgroundColor: BRAND.border,
                            border: `1px solid ${BRAND.border}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "0 12px",
                            fontSize: 12,
                            color: BRAND.muted,
                            direction: "ltr",
                            fontFamily: BRAND.fontMono,
                        }}
                    >
                        <span>node-0{unit + 1}</span>
                        <span>● ●</span>
                    </div>
                ))}
            </div>

            <div
                style={{
                    borderRadius: 14,
                    padding: "10px 12px",
                    backgroundColor: "rgba(245,158,11,0.14)",
                    border: `1.5px dashed ${BRAND.warning}`,
                    fontSize: 14,
                    fontWeight: 700,
                    color: "#FDE68A",
                    textAlign: "center",
                    opacity: queueOpacity,
                    translate: `0 ${(1 - queueOpacity) * 14}px`,
                }}
            >
                {queueText}
            </div>
        </div>
    );
};
