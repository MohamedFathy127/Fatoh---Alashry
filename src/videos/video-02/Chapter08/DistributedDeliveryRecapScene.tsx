import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const DistributedDeliveryRecapScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const origin = sceneProgress(localSeconds, 0.1, 1.4);
  const copies = sceneProgress(localSeconds, 1.4, 3.2);
  return <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
      <SceneLabel color={BRAND.accent}>THE JOURNEY · 02</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900 }}>المحتوى بيتوزع ويتقرب من المشاهد</div>
    </div>
    <SceneCard x={490} y={275} width={300} height={130} accent opacity={origin}>
      <SceneLabel color={BRAND.accent}>CONTENT</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 18 }}>المحتوى الأصلي</div>
    </SceneCard>
    {[[180,260],[900,260],[540,465]].map(([x,y],i)=><React.Fragment key={i}>
      <SceneArrow x1={640} y1={410} x2={x+80} y2={y+20} progress={copies} color={BRAND.success}/>
      <SceneCard x={x} y={y} width={160} height={95} opacity={copies}>
        <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 12, textAlign: "center" }}>EDGE / CACHE</div>
        <div style={{ color: BRAND.text, fontSize: 19, fontWeight: 900, textAlign: "center", marginTop: 12 }}>نسخة قريبة</div>
      </SceneCard>
    </React.Fragment>)}
    <div style={{ position: "absolute", left: 0, right: 0, top: 590, color: BRAND.muted, textAlign: "center", fontSize: 17, opacity: copies }}>CDN · GGC · مراكز وشبكات موزعة</div>
  </div>;
};
