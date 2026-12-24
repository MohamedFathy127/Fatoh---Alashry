import React from "react";
import { BRAND } from "../../../brand/tokens";
import { MotionLayer, clamp01, easeOutCubic, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, sceneProgress } from "../../../brand/scene/Shared";

const OUTPUTS = [
  { quality: "360p", use: "اتصال محدود", width: 72 },
  { quality: "720p", use: "شاشة متوسطة", width: 112 },
  { quality: "1080p", use: "دقة أعلى", width: 152 },
  { quality: "4K", use: "تفاصيل أكثر", width: 192 },
];

export const PreparedOutputsScene: React.FC<{ opacity: number; localSeconds: number }> = ({
  opacity,
  localSeconds,
}) => {
  const reveal = sceneProgress(localSeconds, 0.4, 2.7);
  const note = sceneProgress(localSeconds, 5.2, 7.2);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 142, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 29, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>النتيجة: اختيارات تشغيل متعددة</div>
      </div>

      <div style={{ position: "absolute", left: 260, right: 260, top: 262, display: "flex", flexDirection: "column", gap: 15 }}>
        {OUTPUTS.map((item, index) => {
          const progress = sceneProgress(localSeconds, 0.6 + index * 0.45, 2.5 + index * 0.45);
          const eased = easeOutCubic(progress);
          return (
            <div
              key={item.quality}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                opacity: clamp01(reveal) * clamp01(progress),
                transform: `translateX(${(1 - eased) * 22}px) scale(${0.96 + eased * 0.04})`,
              }}
            >
              <div style={{ width: 100, color: BRAND.text, fontFamily: BRAND.fontMono, fontSize: 17, fontWeight: 700, direction: "ltr" }}>{item.quality}</div>
              <div style={{ flex: 1, height: 18, borderRadius: 99, background: BRAND.border, overflow: "hidden" }}>
                <div style={{ width: `${(item.width / 2) * clamp01(progress)}%`, height: "100%", borderRadius: 99, background: index === 3 ? BRAND.accent : BRAND.muted, boxShadow: index === 3 ? `0 0 12px ${BRAND.accent}55` : "none" }} />
              </div>
              <div style={{ width: 140, color: BRAND.muted, fontSize: 14, textAlign: "right" }}>{item.use}</div>
            </div>
          );
        })}
      </div>

      <MotionLayer
        progress={note}
        dy={18}
        scaleFrom={0.94}
        origin={{ x: 640, y: 528 }}
      >
        <SceneCard x={320} y={472} width={640} height={112} accent>
          <div style={{ color: BRAND.text, fontSize: 18, fontWeight: 800, textAlign: "center" }}>
            مش كل فيديو لازم يطلع منه كل النسخ دي
          </div>
          <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 5 }}>
            التجهيز بيتحدد حسب المحتوى وإمكانيات التشغيل
          </div>
        </SceneCard>
      </MotionLayer>
    </div>
  );
};
