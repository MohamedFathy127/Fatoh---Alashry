import React from "react";
import { BRAND } from "../../../brand/tokens";
import { clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { MotionLayer } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const BigQuestionScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const reveal = sceneProgress(localSeconds, 4.5, 7.5);
  const revealEase = easeOutCubic(reveal);
  const titleIn = prog(localSeconds, 0, 0.6);
  const leftIn = prog(localSeconds, 0.15, 0.85);
  const rightIn = prog(localSeconds, 0.4, 1.1);
  const bottomIn = sceneProgress(localSeconds, 6.8, 8.4);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 165,
          left: 100,
          right: 100,
          textAlign: "center",
          color: BRAND.text,
          fontSize: 30,
          fontWeight: 900,
          ...enterStyle(titleIn, { dy: -14 }),
        }}
      >
        إزاي كل الطلبات دي تتخدم في نفس الوقت؟
      </div>

      <MotionLayer
        progress={leftIn}
        dx={28}
        dy={12}
        scaleFrom={0.94}
        origin={{ x: 385, y: 370 }}
      >
        <SceneCard x={205} y={275} width={360} height={190} accent>
          <SceneLabel>ONE GIANT COMPUTER?</SceneLabel>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 5 }}>
            <svg width="90" height="78" viewBox="0 0 90 78">
              <rect x="10" y="7" width="70" height="48" rx="7" fill="none" stroke={BRAND.text} strokeWidth="3" />
              <path d="M29 66H61M45 55V66" stroke={BRAND.text} strokeWidth="3" strokeLinecap="round" />
              <path d="M25 22H65M25 32H55" stroke={BRAND.accent} strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
          <div style={{ textAlign: "center", color: BRAND.text, fontSize: 21, fontWeight: 800 }}>كمبيوتر عملاق؟</div>
          <div
            style={{
              position: "absolute",
              top: 75,
              right: 154,
              color: BRAND.accent,
              fontSize: 38,
              fontWeight: 900,
              opacity: clamp01(reveal),
              transform: `scale(${0.4 + revealEase * 0.6}) rotate(${(1 - revealEase) * -25}deg)`,
              textShadow: `0 0 ${14 + revealEase * 10}px ${BRAND.accent}55`,
            }}
          >
            ×
          </div>
        </SceneCard>
      </MotionLayer>

      <MotionLayer
        progress={rightIn}
        dx={-28}
        dy={12}
        scaleFrom={0.94}
        origin={{ x: 895, y: 370 }}
      >
        <SceneCard x={715} y={275} width={360} height={190}>
          <SceneLabel>ONE SERVER PER USER?</SceneLabel>
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 12 }}>
            {[1, 2, 3, 4].map((n, index) => {
              const serverIn = prog(localSeconds, 0.55 + index * 0.12, 1.0 + index * 0.12);
              return (
                <div
                  key={n}
                  style={{
                    width: 48,
                    height: 58,
                    borderRadius: 9,
                    border: `1px solid ${BRAND.border}`,
                    background: BRAND.background,
                    display: "grid",
                    placeItems: "center",
                    color: BRAND.muted,
                    fontFamily: BRAND.fontMono,
                    fontSize: 11,
                    ...enterStyle(serverIn, { dy: 10, scaleFrom: 0.8 }),
                  }}
                >
                  S{n}
                </div>
              );
            })}
          </div>
          <div style={{ textAlign: "center", color: BRAND.text, fontSize: 21, fontWeight: 800, marginTop: 12 }}>سيرفر لكل مستخدم؟</div>
          <div
            style={{
              position: "absolute",
              top: 75,
              right: 154,
              color: BRAND.accent,
              fontSize: 38,
              fontWeight: 900,
              opacity: clamp01(reveal),
              transform: `scale(${0.4 + revealEase * 0.6}) rotate(${(1 - revealEase) * 25}deg)`,
              textShadow: `0 0 ${14 + revealEase * 10}px ${BRAND.accent}55`,
            }}
          >
            ×
          </div>
        </SceneCard>
      </MotionLayer>

      <div
        style={{
          position: "absolute",
          top: 510,
          left: 0,
          right: 0,
          textAlign: "center",
          color: BRAND.accent,
          fontSize: 22,
          fontWeight: 900,
          ...enterStyle(bottomIn, { dy: 14, scaleFrom: 0.96 }),
        }}
      >
        الحقيقة أعقد وأذكى من كده
      </div>
    </div>
  );
};
