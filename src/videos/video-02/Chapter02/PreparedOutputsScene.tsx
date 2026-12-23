import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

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

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 142, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>READY FOR DIFFERENT PLAYBACK CONDITIONS</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 29, fontWeight: 900 }}>النتيجة: اختيارات تشغيل متعددة</div>
      </div>

      <div style={{ position: "absolute", left: 260, right: 260, top: 260, display: "flex", flexDirection: "column", gap: 13 }}>
        {OUTPUTS.map((item, index) => {
          const progress = sceneProgress(localSeconds, 0.6 + index * 0.45, 2.5 + index * 0.45);
          return (
            <div key={item.quality} style={{ display: "flex", alignItems: "center", gap: 18, opacity: reveal * progress, transform: `translateX(${(1 - progress) * 18}px)` }}>
              <div style={{ width: 100, color: BRAND.text, fontFamily: BRAND.fontMono, fontSize: 17, fontWeight: 700, direction: "ltr" }}>{item.quality}</div>
              <div style={{ flex: 1, height: 18, borderRadius: 99, background: BRAND.border, overflow: "hidden" }}>
                <div style={{ width: `${item.width / 2}%`, height: "100%", borderRadius: 99, background: index === 3 ? BRAND.accent : BRAND.muted }} />
              </div>
              <div style={{ width: 140, color: BRAND.muted, fontSize: 14, textAlign: "right" }}>{item.use}</div>
            </div>
          );
        })}
      </div>

      <SceneCard x={320} y={535} width={640} height={78} opacity={note} accent>
        <div style={{ color: BRAND.text, fontSize: 18, fontWeight: 800, textAlign: "center" }}>
          مش كل فيديو لازم يطلع منه كل النسخ دي
        </div>
        <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 5 }}>
          التجهيز بيتحدد حسب المحتوى وإمكانيات التشغيل
        </div>
      </SceneCard>
    </div>
  );
};
