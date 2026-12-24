import React from "react";
import { BRAND } from "../../../brand/tokens";
import { clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { sceneProgress } from "../../../brand/scene/Shared";

const STAGES = ["UPLOAD", "PROCESS", "DISTRIBUTE", "DELIVER", "ADAPT", "PROTECT", "SCALE"];

export const FinalSystemRevealScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const reveal = sceneProgress(localSeconds, 3.2, 7.5);
  const final = sceneProgress(localSeconds, 7.5, 10.5);
  const titleIn = prog(localSeconds, 0, 0.55);
  const pulse = 1 + Math.sin(localSeconds * 2.6) * 0.02;

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 105, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>السر مش في قوة سيرفر واحد</div>
      </div>

      <div style={{ position: "absolute", left: 100, right: 100, top: 300, display: "flex", justifyContent: "center", gap: 10, direction: "ltr" }}>
        {STAGES.map((s, i) => {
          const stageIn = prog(localSeconds, 0.2 + i * 0.22, 0.7 + i * 0.22);
          const eased = easeOutCubic(stageIn);
          const last = i === 6;
          return (
            <div
              key={s}
              style={{
                width: 130,
                height: 94,
                borderRadius: 15,
                border: `1px solid ${last ? BRAND.accent : BRAND.border}`,
                background: last ? BRAND.accent + "15" : BRAND.surface,
                display: "grid",
                placeItems: "center",
                color: last ? BRAND.accent : BRAND.text,
                fontFamily: BRAND.fontMono,
                fontSize: 12,
                fontWeight: 800,
                opacity: clamp01(stageIn),
                transform: `translateY(${(1 - eased) * 20}px) scale(${(0.68 + eased * 0.32) * (last ? pulse : 1)})`,
                boxShadow: last ? `0 0 ${10 + eased * 14}px ${BRAND.accent}38` : "none",
              }}
            >
              {s}
            </div>
          );
        })}
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 455, textAlign: "center", ...enterStyle(reveal, { dy: 16, scaleFrom: 0.96 }) }}>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900 }}>القوة الحقيقية في إن كل الأجزاء تشتغل مع بعض</div>
      </div>

      <div style={{ position: "absolute", left: 0, right: 0, top: 535, textAlign: "center", ...enterStyle(final, { dy: 14 }) }}>
        <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 15, fontWeight: 800, letterSpacing: 1 }}>ONE VIDEO · A WHOLE INFRASTRUCTURE</div>
        <div style={{ width: 72, height: 4, borderRadius: 9, background: BRAND.accent, margin: "18px auto" }} />
        <div style={{ color: BRAND.muted, fontSize: 17 }}>Vedok</div>
      </div>
    </div>
  );
};
