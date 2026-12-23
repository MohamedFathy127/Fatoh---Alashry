import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, sceneProgress } from "../Chapter01/Shared";

export const BufferProblemScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const drop = sceneProgress(localSeconds, 2, 5);
  const buffer = sceneProgress(localSeconds, 5, 8);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>THE CONNECTION KEEPS CHANGING</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>الإنترنت مش سرعته ثابتة طول الوقت</div>
      </div>
      <SceneCard x={390} y={265} width={500} height={190} accent>
        <SceneLabel>PLAYBACK BUFFER</SceneLabel>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 15, marginTop: 18 }}>
          {[0,1,2,3,4,5].map((n) => (
            <div key={n} style={{ width: 48, height: 54, borderRadius: 9, border: `1px solid ${BRAND.border}`, background: n < 2 + Math.round((1-drop)*3) ? BRAND.success+"30" : BRAND.background, display: "grid", placeItems: "center", color: BRAND.text, fontFamily: BRAND.fontMono, fontSize: 12 }}>
              {n+1}
            </div>
          ))}
        </div>
        <div style={{ color: BRAND.muted, textAlign: "center", fontSize: 14, marginTop: 18 }}>البيانات الجاهزة للتشغيل</div>
      </SceneCard>
      <div style={{ position: "absolute", left: 0, right: 0, top: 500, textAlign: "center", color: BRAND.warning, fontSize: 19, fontWeight: 800, opacity: drop }}>
        السرعة قلت → البيانات بتوصل أبطأ
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 550, textAlign: "center", color: BRAND.text, fontSize: 17, opacity: buffer }}>
        لو استمرينا بنفس الجودة، احتمال التقطيع يزيد
      </div>
    </div>
  );
};
