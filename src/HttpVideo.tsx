import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";

const FPS = 30;

const prog = (frame: number, startSec: number, durSec = 0.5) =>
  interpolate(frame, [startSec * FPS, (startSec + durSec) * FPS], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

const spr = (frame: number, startSec: number) =>
  spring({
    frame: Math.max(0, frame - startSec * FPS),
    fps: FPS,
    config: { damping: 16, stiffness: 120 },
  });

export const HttpVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;

  // Phase flags
  const inHook = sec < 3.5;
  const inQuestion = sec >= 3.5 && sec < 5.5;
  const serverActive = sec >= 5.5;
  const inRouting = sec >= 9.6 && sec < 13.7;
  const isOffline = sec >= 13.7;

  // Positions morph smoothly (no hard cuts!)
  const slideOut = prog(frame, 3.5, 0.55);
  const senderX = interpolate(slideOut, [0, 1], [860, 1020]);
  const friendX = interpolate(slideOut, [0, 1], [210, 60]);

  // Shot 1: Press send & arc flight
  const sendPress =
    sec >= 0.5 && sec < 0.5 + 0.25 ? 0.88 : 1;
  const arcP = prog(frame, 0.9, 2.3 - 0.9);
  const arcX = interpolate(arcP, [0, 1], [930, 320]);
  const arcY = 390 - Math.sin(arcP * Math.PI) * 145;
  const hookDelivered = sec >= 2.3;

  // Shot 2: Timeline zoom bar & "?"
  const qIn = prog(frame, 3.5, 0.45);
  const qOut = prog(frame, 5.5 - 0.2, 0.35);
  const pulse = 1 + Math.sin(frame * 0.16) * 0.06;

  // Shot 3: Server build & continuous 24/7 spin
  const srvIn = spr(frame, 5.5);
  const spinDeg = (frame * 6) % 360;
  const toSrvP = prog(frame, 6.4, 0.75);

  // Shot 4: Routing & 3-way filter
  const routeIn = prog(frame, 9.6, 0.4);
  const check1 = sec >= 9.6 + 0.6;
  const check2 = sec >= 9.6 + 1.1;
  const check3 = sec >= 9.6 + 1.5;
  const deliverP = prog(frame, 11.7, 0.75);
  const friendBounce =
    sec >= 11.7 + 0.7 && sec < 11.7 + 1.2
      ? 1 + Math.sin((sec - (11.7 + 0.7)) * Math.PI * 2) * 0.06
      : 1;

  // Shot 5: Offline strikethrough, bounce back & queue
  const strikeP = prog(frame, 13.7 + 0.35, 0.45);
  const tryP = interpolate(
    frame,
    [15.1 * FPS, (15.1 + 0.5) * FPS, (15.1 + 1.0) * FPS],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const queueP = spr(frame, 16.0);
  const wifiBack = sec >= 19.2 - 0.9;

  // Bottom caption (synced to spoken script)
  let caption = "بتدوس إرسال، والرسالة توصل لصاحبك في ثانية";
  if (sec >= 3.5 && sec < 5.5)
    caption = "حصل إيه جوه الثانية دي؟";
  else if (sec >= 5.5 && sec < 9.6)
    caption = "موبايلك بعت الرسالة لسيرفر — كمبيوتر شغّال طول الوقت";
  else if (sec >= 9.6 && sec < 13.7)
    caption = "السيرفر بيشوف رايحة لمين، وبعدين يبعتها لموبايل صاحبك";
  else if (sec >= 13.7)
    caption = "ولو صاحبك قافل النت... السيرفر بيحتفظ بيها لحد ما يرجع";

  // Active message bubble position after Shot 1
  const showToSrvBubble = sec >= 6.4 && sec < 6.4 + 0.85;
  const showDeliverBubble =
    sec >= 11.7 && sec < 11.7 + 0.8;
  const showTryBubble = sec >= 15.1 && sec < 15.1 + 1.05;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0e14" }}>
      <Audio src={staticFile("voice.mp3")} />

      <div
        style={{
          width: 1280,
          height: 720,
          transform: "scale(1.5)",
          transformOrigin: "top left",
          position: "relative",
          direction: "rtl",
          fontFamily: "'Cairo', 'Segoe UI', Tahoma, sans-serif",
          color: "#eef3fa",
          overflow: "hidden",
          backgroundImage:
            "radial-gradient(#1d2535 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      >
        {/* Top Minimal Label */}
        <div
          style={{
            position: "absolute",
            top: 40,
            right: 60,
            fontSize: 20,
            fontWeight: 800,
            color: "#93a3bc",
          }}
        >
          رحلة رسالة في ثانية واحدة
        </div>

        {/* SVG Connector Paths */}
        <svg
          viewBox="0 0 1280 720"
          style={{ position: "absolute", inset: 0, width: 1280, height: 720, direction: "ltr" }}
        >
          {/* Hook arc */}
          {inHook && (
            <path
              d="M930,360 Q625,180 320,360"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3.5"
              strokeDasharray="680"
              strokeDashoffset={680 * (1 - arcP)}
            />
          )}

          {/* Sender -> Server line */}
          {serverActive && (
            <path
              d="M1016,370 L772,370"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="3.5"
              strokeDasharray="260"
              strokeDashoffset={260 * (1 - toSrvP)}
            />
          )}

          {/* Server -> Friend line */}
          {sec >= 11.7 && (
            <path
              d="M508,370 L276,370"
              fill="none"
              stroke={isOffline ? "#ef4444" : "#10b981"}
              strokeWidth="3.5"
              strokeDasharray={isOffline ? "10 10" : "250"}
              strokeDashoffset={isOffline ? 0 : 250 * (1 - deliverP)}
            />
          )}

          {/* Strikethrough barrier when offline */}
          {isOffline && (
            <g opacity={strikeP}>
              <line x1="378" y1="342" x2="406" y2="398" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
              <line x1="406" y1="342" x2="378" y2="398" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
            </g>
          )}
        </svg>

        {/* Shot 2: Magnified 1-Second Timeline + "?" */}
        {inQuestion && (
          <div
            style={{
              position: "absolute",
              left: 310,
              right: 310,
              top: 290,
              opacity: qIn * (1 - qOut),
              textAlign: "center",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 16, color: "#93a3bc", direction: "ltr", fontFamily: "monospace", marginBottom: 14 }}>
              <span>0.0s</span>
              <span>1.0s</span>
            </div>
            <div style={{ height: 4, background: "#2b364d", borderRadius: 4, position: "relative" }}>
              <div style={{ position: "absolute", left: "50%", top: -48, transform: `translateX(-50%) scale(${pulse})`, width: 96, height: 96, borderRadius: 24, background: "#131823", border: "2px solid #3b82f6", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, fontWeight: 800 }}>
                ?
              </div>
            </div>
          </div>
        )}

        {/* Sender Phone (Mini Chat UI) */}
        <div
          style={{
            position: "absolute",
            left: senderX,
            top: 210,
            width: 210,
            height: 330,
            borderRadius: 28,
            background: "#131823",
            border: "2px solid #2b364d",
            padding: 16,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontSize: 15, fontWeight: 700, textAlign: "center", borderBottom: "1px solid #222c40", paddingBottom: 8 }}>
            {"موبايلك"}
          </div>
          <div style={{ background: "#1f2a3f", padding: "10px 12px", borderRadius: 14, fontSize: 15, alignSelf: "flex-start" }}>
            {"أهلاً، فاضي؟"}
          </div>
          <div
            style={{
              background: "#3b82f6",
              color: "#fff",
              borderRadius: 12,
              padding: "9px 0",
              textAlign: "center",
              fontSize: 16,
              fontWeight: 800,
              transform: `scale(${sendPress})`,
            }}
          >
            إرسال ↗
          </div>
        </div>

        {/* Friend Phone (Mini Chat UI) */}
        <div
          style={{
            position: "absolute",
            left: friendX,
            top: 210,
            width: 210,
            height: 330,
            borderRadius: 28,
            background: "#131823",
            border: `2px solid ${isOffline ? (wifiBack ? "#10b981" : "#ef4444") : "#2b364d"}`,
            padding: 16,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxSizing: "border-box",
            transform: `scale(${friendBounce})`,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 15, fontWeight: 700, borderBottom: "1px solid #222c40", paddingBottom: 8 }}>
            <span>{"أحمد"}</span>
            <span style={{ position: "relative", fontSize: 16 }}>
              {isOffline && !wifiBack ? "📵" : "📶"}
            </span>
          </div>

          <div
            style={{
              background: "#12322b",
              border: "1px solid #10b981",
              padding: "10px 12px",
              borderRadius: 14,
              fontSize: 15,
              opacity: (hookDelivered && inHook) || sec >= 11.7 + 0.7 ? 1 : 0.15,
            }}
          >
            {"أهلاً، فاضي؟"} <span style={{ fontSize: 12, color: "#6ee7b7" }}>✓✓</span>
          </div>

          <div style={{ fontSize: 13, textAlign: "center", color: isOffline && !wifiBack ? "#fca5a5" : "#6ee7b7", fontWeight: 700 }}>
            {isOffline && !wifiBack ? "✕ أوفلاين (قافل النت)" : "● متصل"}
          </div>
        </div>

        {/* Center Server (Builds in Shot 3 + 24/7 indicator + Queue in Shot 5) */}
        {serverActive && (
          <div
            style={{
              position: "absolute",
              left: 510,
              top: 215,
              width: 260,
              height: 320,
              borderRadius: 24,
              background: "#131823",
              border: `2px solid ${isOffline ? "#f59e0b" : "#3b82f6"}`,
              padding: 18,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity: srvIn,
              transform: `scale(${0.86 + 0.14 * srvIn})`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 22, fontWeight: 800 }}>السيرفر</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontFamily: "monospace", color: "#6ee7b7", direction: "ltr" }}>
                <span style={{ display: "inline-block", width: 12, height: 12, borderRadius: "50%", border: "2px solid #10b981", borderTopColor: "transparent", transform: `rotate(${spinDeg}deg)` }} />
                24/7
              </span>
            </div>

            {/* Stacked Server Units */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[0, 1, 2].map((u) => (
                <div
                  key={u}
                  style={{
                    height: 34,
                    borderRadius: 10,
                    background: "#1b2333",
                    border: "1px solid #2b364d",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 12px",
                    fontSize: 12,
                    color: "#8b9bb4",
                    direction: "ltr",
                    fontFamily: "monospace",
                  }}
                >
                  <span>node-0{u + 1}</span>
                  <span>● ●</span>
                </div>
              ))}
            </div>

            {/* Queue Slot (Shot 5) */}
            <div
              style={{
                borderRadius: 14,
                padding: "10px 12px",
                background: "rgba(245,158,11,0.14)",
                border: "1.5px dashed #f59e0b",
                fontSize: 14,
                fontWeight: 700,
                color: "#fde68a",
                textAlign: "center",
                opacity: queueP,
                transform: `translateY(${(1 - queueP) * 14}px)`,
              }}
            >
              ⏳ Queue: «{"أهلاً، فاضي؟"}»
            </div>
          </div>
        )}

        {/* Shot 4: Routing Filter Pills above Server */}
        {inRouting && (
          <div
            style={{
              position: "absolute",
              left: 440,
              right: 440,
              top: 120,
              display: "flex",
              justifyContent: "center",
              gap: 12,
              opacity: routeIn,
            }}
          >
            {["مينا", "سارة", "أحمد"].map((name, idx) => {
              const checked = (idx === 0 && check1) || (idx === 1 && check2) || (idx === 2 && check3);
              const isTarget = idx === 2;
              return (
                <div
                  key={name}
                  style={{
                    padding: "8px 18px",
                    borderRadius: 999,
                    background: "#131823",
                    border: `1.5px solid ${checked ? (isTarget ? "#10b981" : "#ef4444") : "#2b364d"}`,
                    fontSize: 16,
                    fontWeight: 700,
                    opacity: checked && !isTarget ? 0.35 : 1,
                    textDecoration: checked && !isTarget ? "line-through" : "none",
                  }}
                >
                  {name} {checked ? (isTarget ? "✓" : "✗") : ""}
                </div>
              );
            })}
          </div>
        )}

        {/* Moving Message Bubble (Hook Arc) */}
        {inHook && arcP > 0 && arcP < 1 && (
          <div
            style={{
              position: "absolute",
              left: arcX - 55,
              top: arcY - 22,
              background: "#3b82f6",
              color: "#fff",
              padding: "8px 16px",
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 700,
            }}
          >
            {"أهلاً، فاضي؟"}
          </div>
        )}

        {/* Moving Message Bubble (Sender -> Server) */}
        {showToSrvBubble && (
          <div
            style={{
              position: "absolute",
              left: interpolate(toSrvP, [0, 1], [960, 710]),
              top: 348,
              background: "#3b82f6",
              color: "#fff",
              padding: "7px 14px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            {"أهلاً، فاضي؟"}
          </div>
        )}

        {/* Moving Message Bubble (Server -> Friend) */}
        {showDeliverBubble && (
          <div
            style={{
              position: "absolute",
              left: interpolate(deliverP, [0, 1], [500, 250]),
              top: 348,
              background: "#10b981",
              color: "#fff",
              padding: "7px 14px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            {"أهلاً، فاضي؟"}
          </div>
        )}

        {/* Bouncing-back Bubble (Offline) */}
        {showTryBubble && (
          <div
            style={{
              position: "absolute",
              left: interpolate(tryP, [0, 1], [505, 405]),
              top: 348,
              background: "#f59e0b",
              color: "#0b0e14",
              padding: "7px 14px",
              borderRadius: 999,
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            {"أهلاً، فاضي؟"}
          </div>
        )}

        {/* Bottom Caption */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 42,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              background: "rgba(19,24,35,0.92)",
              border: "1px solid #2b364d",
              borderRadius: 14,
              padding: "12px 26px",
              fontSize: 21,
              fontWeight: 700,
            }}
          >
            {caption}
          </div>
        </div>

      </div>
    </AbsoluteFill>
  );
};