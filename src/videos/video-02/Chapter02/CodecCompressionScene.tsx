import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

const BEFORE = Array.from({ length: 18 }, (_, i) => i);
const AFTER = Array.from({ length: 9 }, (_, i) => i);

export const CodecCompressionScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const packed = sceneProgress(localSeconds, 4, 7);
  const chips = sceneProgress(localSeconds, 12, 15);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>VIDEO CODEC</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 29, fontWeight: 900 }}>الكوديك بينظم تمثيل بيانات الفيديو</div>
        <div style={{ color: BRAND.muted, fontSize: 15, marginTop: 8 }}>تخيل شنطة كبيرة.. بنرتب اللي جواها بكفاءة</div>
      </div>

      <SceneCard x={125} y={270} width={390} height={190}>
        <SceneLabel>BEFORE · RAW DATA VIEW</SceneLabel>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 22 }}>
          {BEFORE.map((n) => (
            <div key={n} style={{ width: 42, height: 34, borderRadius: 7, background: BRAND.border, opacity: 0.85, transform: `scale(${1 - packed * 0.18})` }} />
          ))}
        </div>
        <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 18 }}>بيانات كتير محتاجة تمثيل ونقل</div>
      </SceneCard>

      <div style={{ position: "absolute", left: 560, top: 335, width: 160, textAlign: "center", opacity: packed }}>
        <svg width="100" height="70" viewBox="0 0 100 70">
          <path d="M8 35H84M68 18L86 35L68 52" fill="none" stroke={BRAND.accent} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 12 }}>ENCODE</div>
      </div>

      <SceneCard x={765} y={270} width={390} height={190} opacity={packed} accent>
        <SceneLabel color={BRAND.accent}>AFTER · ENCODED REPRESENTATION</SceneLabel>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 22 }}>
          {AFTER.map((n) => (
            <div key={n} style={{ width: 42, height: 34, borderRadius: 7, background: BRAND.accent, opacity: 0.72 + (n % 3) * 0.08 }} />
          ))}
        </div>
        <div style={{ color: BRAND.text, fontSize: 13, textAlign: "center", marginTop: 18 }}>تمثيل مضغوط قابل للتخزين والنقل</div>
      </SceneCard>

      <div style={{ position: "absolute", left: 0, right: 0, top: 520, display: "flex", justifyContent: "center", gap: 14, opacity: chips }}>
        {["H.264", "VP9", "AV1"].map((codec) => (
          <div key={codec} style={{ border: `1px solid ${BRAND.border}`, background: BRAND.surface, borderRadius: 12, padding: "12px 25px", color: BRAND.text, fontFamily: BRAND.fontMono, fontSize: 18, fontWeight: 700, direction: "ltr" }}>
            {codec}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 600, textAlign: "center", color: BRAND.muted, fontSize: 14, opacity: chips }}>
        أمثلة على تقنيات ترميز الفيديو — والاختيار بيختلف حسب الحالة
      </div>
    </div>
  );
};
