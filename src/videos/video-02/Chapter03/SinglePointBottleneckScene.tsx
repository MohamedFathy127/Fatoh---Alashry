import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const SinglePointBottleneckScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const crowd = sceneProgress(localSeconds, 5, 13);
  const pressure = sceneProgress(localSeconds, 15, 27);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 142, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>THE SINGLE-ORIGIN BOTTLENECK</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>كل الطلبات رايحة لنفس المكان؟</div>
      </div>
      <SceneCard x={490} y={260} width={300} height={166} accent>
        <div style={{ textAlign: "center", color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 12 }}>ONE CENTRAL LIBRARY</div>
        <div style={{ textAlign: "center", color: BRAND.text, fontSize: 27, fontWeight: 900, marginTop: 18 }}>مكتبة واحدة</div>
        <div style={{ textAlign: "center", color: BRAND.muted, fontSize: 15, marginTop: 9 }}>مصدر واحد لكل الطلبات</div>
        <div style={{ position: "absolute", left: 18, right: 18, bottom: 13, height: 5, borderRadius: 9, background: BRAND.border, overflow: "hidden" }}>
          <div style={{ width: `${pressure * 100}%`, height: "100%", background: BRAND.accent }} />
        </div>
      </SceneCard>
      <svg viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0, width: 1280, height: 720 }}>
        {[0,1,2,3,4].map((n) => {
          const x = 170 + n * 235;
          const p = sceneProgress(localSeconds, 2 + n * 0.7, 7 + n * 0.7);
          return <g key={n} opacity={crowd * p}>
            <path d={`M ${x+38} 505 Q ${x+38} 470 640 426`} fill="none" stroke={BRAND.accent} strokeWidth="2.5" strokeDasharray="7 8" />
            <circle cx={x+38} cy="505" r="25" fill={BRAND.surface} stroke={BRAND.border} strokeWidth="2" />
            <rect x={x+28} y="495" width="20" height="17" rx="3" fill="none" stroke={BRAND.text} strokeWidth="2" />
            <path d={`M ${x+38} 512 L ${x+38} 519`} stroke={BRAND.text} strokeWidth="2" />
          </g>;
        })}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 590, textAlign: "center", color: BRAND.warning, fontSize: 18, fontWeight: 800, opacity: pressure }}>
        ضغط زائد · تأخير · نقطة فشل واحدة
      </div>
    </div>
  );
};
