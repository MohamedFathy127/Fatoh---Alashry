import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

const BEFORE = Array.from({ length: 14 }, (_, i) => i);
const AFTER = Array.from({ length: 9 }, (_, i) => i);

export const CodecCompressionScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const packed = sceneProgress(localSeconds, 4, 7);
  const chips = sceneProgress(localSeconds, 12, 15);
  const packedEase = easeOutCubic(packed);
  const titleIn = prog(localSeconds, 0, 0.55);
  const beforeIn = prog(localSeconds, 0.15, 0.85);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 29, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>الكوديك بينظم تمثيل بيانات الفيديو</div>
        <div style={{ color: BRAND.muted, fontSize: 15, marginTop: 8, ...enterStyle(prog(localSeconds, 0.15, 0.75), { dy: 10 }) }}>تخيل شنطة كبيرة.. بنرتب اللي جواها بكفاءة</div>
      </div>

      <MotionLayer
        progress={beforeIn}
        dx={24}
        dy={12}
        scaleFrom={0.94}
        origin={{ x: 320, y: 365 }}
      >
        <SceneCard x={125} y={270} width={390} height={190}>
          <SceneLabel>BEFORE · RAW DATA VIEW</SceneLabel>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 22 }}>
            {BEFORE.map((n) => {
              const cellIn = prog(localSeconds, 0.25 + n * 0.025, 0.7 + n * 0.025);
              return (
                <div
                  key={n}
                  style={{
                    width: 42,
                    height: 34,
                    borderRadius: 7,
                    background: BRAND.border,
                    opacity: clamp01(cellIn) * (0.85 - packed * 0.15),
                    transform: `scale(${(1 - packed * 0.18) * (0.8 + easeOutCubic(cellIn) * 0.2)})`,
                  }}
                />
              );
            })}
          </div>
          <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 18 }}>بيانات كتير محتاجة تمثيل ونقل</div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 560, top: 335, width: 160, textAlign: "center", opacity: clamp01(packed) }}>
        <svg width="100" height="70" viewBox="0 0 100 70">
          <path
            d="M8 35H84M68 18L86 35L68 52"
            fill="none"
            stroke={BRAND.accent}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - packedEase}
          />
        </svg>
        <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 12, ...enterStyle(packed, { dy: 8 }) }}>ENCODE</div>
      </div>

      <MotionLayer
        progress={packed}
        dx={-26}
        dy={12}
        scaleFrom={0.92}
        origin={{ x: 960, y: 365 }}
      >
        <SceneCard x={765} y={270} width={390} height={190} accent>
          <SceneLabel color={BRAND.accent}>AFTER · ENCODED REPRESENTATION</SceneLabel>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", marginTop: 22 }}>
            {AFTER.map((n) => {
              const cellIn = prog(localSeconds, 4.5 + n * 0.06, 5.0 + n * 0.06);
              return (
                <div
                  key={n}
                  style={{
                    width: 42,
                    height: 34,
                    borderRadius: 7,
                    background: BRAND.accent,
                    opacity: (0.72 + (n % 3) * 0.08) * clamp01(cellIn),
                    transform: `scale(${0.6 + easeOutCubic(cellIn) * 0.4})`,
                  }}
                />
              );
            })}
          </div>
          <div style={{ color: BRAND.text, fontSize: 13, textAlign: "center", marginTop: 18 }}>تمثيل مضغوط قابل للتخزين والنقل</div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 496, display: "flex", justifyContent: "center", gap: 14, opacity: clamp01(chips) }}>
        {["H.264", "VP9", "AV1"].map((codec, index) => {
          const chipIn = prog(localSeconds, 12 + index * 0.16, 12.5 + index * 0.16);
          return (
            <div
              key={codec}
              style={{
                border: `1px solid ${BRAND.border}`,
                background: BRAND.surface,
                borderRadius: 12,
                padding: "12px 25px",
                color: BRAND.text,
                fontFamily: BRAND.fontMono,
                fontSize: 18,
                fontWeight: 700,
                direction: "ltr",
                ...enterStyle(chipIn, { dy: 14, scaleFrom: 0.85 }),
              }}
            >
              {codec}
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 120, right: 120, top: 562, textAlign: "center", color: BRAND.muted, fontSize: 14, ...enterStyle(chips, { dy: 10 }) }}>
        أمثلة على تقنيات ترميز الفيديو — والاختيار بيختلف حسب الحالة
      </div>
    </div>
  );
};
