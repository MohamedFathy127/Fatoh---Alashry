import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const AdaptiveDecisionScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const assess = sceneProgress(localSeconds, 0.5, 3);
  const high = sceneProgress(localSeconds, 3, 5.5);
  const low = sceneProgress(localSeconds, 5.5, 8);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 138, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>ADAPTIVE BITRATE STREAMING</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>المشغل بيختار الجودة حسب الظروف</div>
      </div>
      <SceneCard x={455} y={255} width={370} height={150} accent opacity={assess}>
        <SceneLabel color={BRAND.accent}>PLAYER DECISION</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center", marginTop: 16 }}>سرعة الاتصال + حالة التشغيل</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 10 }}>تقدير مستمر للظروف المتاحة</div>
      </SceneCard>
      <SceneArrow x1={640} y1={415} x2={340} y2={505} progress={high} color={BRAND.success} />
      <SceneArrow x1={640} y1={415} x2={940} y2={505} progress={low} color={BRAND.warning} />
      <SceneCard x={130} y={500} width={280} height={112} opacity={high}>
        <SceneLabel color={BRAND.success}>FAST CONNECTION</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>جودة أعلى</div>
        <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 15, textAlign: "center", marginTop: 7 }}>1080p</div>
      </SceneCard>
      <SceneCard x={870} y={500} width={280} height={112} opacity={low}>
        <SceneLabel color={BRAND.warning}>SLOW CONNECTION</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>جودة أقل</div>
        <div style={{ color: BRAND.warning, fontFamily: BRAND.fontMono, fontSize: 15, textAlign: "center", marginTop: 7 }}>360p</div>
      </SceneCard>
    </div>
  );
};
