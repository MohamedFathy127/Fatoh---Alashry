import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const CdnLibraryScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const branches = sceneProgress(localSeconds, 5, 15);
  const close = sceneProgress(localSeconds, 16, 27);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>CONTENT DELIVERY NETWORK · CDN</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>بدل ما كل الناس تروح للمكتبة الرئيسية</div>
      </div>
      <SceneCard x={505} y={250} width={270} height={132} accent>
        <SceneLabel>ORIGIN</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 24, fontWeight: 900, textAlign: "center" }}>المكتبة الرئيسية</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 7 }}>المصدر الأساسي للمحتوى</div>
      </SceneCard>
      <SceneArrow x1={640} y1={385} x2={300} y2={490} progress={branches} />
      <SceneArrow x1={640} y1={385} x2={640} y2={490} progress={branches} />
      <SceneArrow x1={640} y1={385} x2={980} y2={490} progress={branches} />
      {[
        {x:160, label:"فرع قريب 01", tag:"EDGE CACHE"},
        {x:500, label:"فرع قريب 02", tag:"EDGE CACHE"},
        {x:840, label:"فرع قريب 03", tag:"EDGE CACHE"},
      ].map((item, i) => {
        const p = sceneProgress(localSeconds, 7 + i * 1.1, 11 + i * 1.1);
        return <SceneCard key={item.tag+i} x={item.x} y={500} width={280} height={112} opacity={branches*p}>
          <SceneLabel>{item.tag}</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 21, fontWeight: 900, textAlign: "center" }}>{item.label}</div>
          <div style={{ color: BRAND.success, fontSize: 13, textAlign: "center", marginTop: 7, opacity: close }}>نسخ من المحتوى الشائع</div>
        </SceneCard>;
      })}
      <div style={{ position: "absolute", left: 250, right: 250, top: 640, textAlign: "center", color: BRAND.muted, fontSize: 14, opacity: close }}>
        المحتوى الأقرب في الشبكة المناسبة = نقل أكثر كفاءة
      </div>
    </div>
  );
};
