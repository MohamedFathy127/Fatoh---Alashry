import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneArrow, SceneCard, SceneLabel, VideoGlyph, sceneProgress } from "../Chapter01/Shared";

export const ProcessingPipelineScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const first = sceneProgress(localSeconds, 0.4, 2.1);
  const second = sceneProgress(localSeconds, 2.2, 4.4);
  const third = sceneProgress(localSeconds, 4.6, 6.4);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 154, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>VIDEO PROCESSING</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>الفيديو بيدخل مرحلة التجهيز</div>
      </div>

      <SceneCard x={900} y={300} width={230} height={170} opacity={first} accent>
        <div style={{ display: "flex", justifyContent: "center" }}><VideoGlyph size={58} /></div>
        <div style={{ color: BRAND.text, fontSize: 20, fontWeight: 900, textAlign: "center", marginTop: 10 }}>الأصل</div>
        <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 6, direction: "ltr" }}>SOURCE 4K</div>
      </SceneCard>

      <SceneArrow x1={895} y1={385} x2={790} y2={385} progress={second} />

      <SceneCard x={525} y={270} width={260} height={230} opacity={second} accent>
        <SceneLabel color={BRAND.accent}>PROCESSING</SceneLabel>
        <div style={{ display: "grid", placeItems: "center", height: 95 }}>
          <svg width="100" height="85" viewBox="0 0 100 85">
            <rect x="8" y="12" width="84" height="60" rx="10" fill="none" stroke={BRAND.border} strokeWidth="3" />
            <path d="M24 32H76M24 44H66M24 56H56" stroke={BRAND.accent} strokeWidth="4" strokeLinecap="round" />
            <circle cx="77" cy="56" r="5" fill={BRAND.success} />
          </svg>
        </div>
        <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center" }}>تجهيز وتحويل</div>
        <div style={{ color: BRAND.muted, fontFamily: BRAND.fontMono, fontSize: 11, textAlign: "center", marginTop: 7, direction: "ltr" }}>ENCODE · PACKAGE</div>
      </SceneCard>

      <SceneArrow x1={515} y1={385} x2={405} y2={385} progress={third} />

      <SceneCard x={145} y={300} width={250} height={170} opacity={third}>
        <SceneLabel>READY TO DELIVER</SceneLabel>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 20 }}>
          {["360", "720", "1080", "4K"].map((q, i) => (
            <div key={q} style={{ width: 45, height: 54, borderRadius: 9, border: `1px solid ${BRAND.border}`, background: BRAND.background, display: "grid", placeItems: "center", color: i === 3 ? BRAND.accent : BRAND.text, fontFamily: BRAND.fontMono, fontSize: 10 }}>
              {q}
            </div>
          ))}
        </div>
        <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 15 }}>نسخ وتجهيزات مناسبة</div>
      </SceneCard>

      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", color: BRAND.muted, fontSize: 17, opacity: third }}>
        مش مجرد رفع.. دي مرحلة تجهيز قبل المشاهدة
      </div>
    </div>
  );
};
