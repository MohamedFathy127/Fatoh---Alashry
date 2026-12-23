import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const GgcCacheScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const route = sceneProgress(localSeconds, 5, 12);
  const metric = sceneProgress(localSeconds, 14, 23);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 130, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>GOOGLE GLOBAL CACHE · GGC</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>الكاش ممكن يكون جوه شبكة مزود الإنترنت</div>
      </div>
      <SceneCard x={850} y={280} width={260} height={145}>
        <SceneLabel>GOOGLE CONTENT</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>محتوى جوجل</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 8 }}>المصدر</div>
      </SceneCard>
      <SceneCard x={490} y={280} width={270} height={145} accent>
        <SceneLabel color={BRAND.accent}>GGC CACHE</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>كاش داخل الشبكة</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 8 }}>يستضيفه مزود الخدمة</div>
      </SceneCard>
      <SceneCard x={130} y={280} width={270} height={145}>
        <SceneLabel>ISP NETWORK</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center" }}>مشاهدون</div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 8 }}>داخل شبكة المزود</div>
      </SceneCard>
      <SceneArrow x1={850} y1={350} x2={760} y2={350} progress={route} />
      <SceneArrow x1={490} y1={350} x2={400} y2={350} progress={route} />
      <SceneCard x={390} y={500} width={500} height={105} opacity={metric} accent>
        <div style={{ color: BRAND.success, fontFamily: BRAND.fontMono, fontSize: 27, fontWeight: 800, textAlign: "center" }}>70–90%</div>
        <div style={{ color: BRAND.text, fontSize: 16, fontWeight: 800, textAlign: "center", marginTop: 5 }}>من الترافيك القابل للتخزين — عادةً</div>
        <div style={{ color: BRAND.muted, fontSize: 12, textAlign: "center", marginTop: 4 }}>النسبة بتختلف من شبكة للتانية</div>
      </SceneCard>
    </div>
  );
};
