import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const CacheHitMissScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const hit = sceneProgress(localSeconds, 2, 8);
  const miss = sceneProgress(localSeconds, 9, 16);
  const note = sceneProgress(localSeconds, 17, 21);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 128, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>CACHE HIT / CACHE MISS</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>مش كل فيديو موجود في كل كاش</div>
      </div>
      <SceneCard x={690} y={260} width={390} height={150} accent>
        <SceneLabel color={BRAND.success}>POPULAR CONTENT</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>فيديو مشهور</div>
        <div style={{ color: BRAND.success, fontSize: 17, fontWeight: 800, textAlign: "center", marginTop: 12, opacity: hit }}>موجود في الكاش المناسب</div>
      </SceneCard>
      <SceneCard x={200} y={260} width={390} height={150}>
        <SceneLabel color={BRAND.warning}>LESS REQUESTED / NEW</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>فيديو جديد أو نادر</div>
        <div style={{ color: BRAND.warning, fontSize: 17, fontWeight: 800, textAlign: "center", marginTop: 12, opacity: miss }}>ممكن ييجي من مكان تاني</div>
      </SceneCard>
      <SceneArrow x1={885} y1={420} x2={885} y2={505} progress={hit} color={BRAND.success} />
      <SceneArrow x1={395} y1={420} x2={395} y2={505} progress={miss} color={BRAND.warning} />
      <div style={{ position: "absolute", left: 200, right: 200, top: 525, textAlign: "center", opacity: note }}>
        <div style={{ color: BRAND.text, fontSize: 19, fontWeight: 800 }}>اختيار مكان التقديم مش جغرافيًا وبس</div>
        <div style={{ color: BRAND.muted, fontSize: 15, marginTop: 8 }}>الطلب · الأداء · التوافر · السعة المتاحة</div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 635, textAlign: "center", color: BRAND.accent, fontSize: 17, fontWeight: 800, opacity: note }}>
        المسافة والضغط على الشبكة بقوا أقل
      </div>
    </div>
  );
};
