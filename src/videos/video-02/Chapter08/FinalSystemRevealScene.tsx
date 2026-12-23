import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const FinalSystemRevealScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const flow = sceneProgress(localSeconds, 0.2, 3.2);
  const reveal = sceneProgress(localSeconds, 3.2, 7.5);
  const final = sceneProgress(localSeconds, 7.5, 10.5);
  const stages = ["UPLOAD","PROCESS","DISTRIBUTE","DELIVER","ADAPT","PROTECT","SCALE"];
  return <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 105, textAlign: "center" }}>
      <SceneLabel color={BRAND.accent}>THE BIG PICTURE</SceneLabel>
      <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>السر مش في قوة سيرفر واحد</div>
    </div>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, display: "flex", justifyContent: "center", gap: 10, direction: "ltr", opacity: flow }}>
      {stages.map((s,i)=><React.Fragment key={s}>
        <div style={{ width: 130, height: 94, borderRadius: 15, border: `1px solid ${i===6?BRAND.accent:BRAND.border}`, background: i===6?BRAND.accent+"15":BRAND.surface, display: "grid", placeItems: "center", color: i===6?BRAND.accent:BRAND.text, fontFamily: BRAND.fontMono, fontSize: 12, fontWeight: 800 }}>{s}</div>
      </React.Fragment>)}
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 455, textAlign: "center", opacity: reveal }}>
      <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900 }}>القوة الحقيقية في إن كل الأجزاء تشتغل مع بعض</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 535, textAlign: "center", opacity: final }}>
      <div style={{ color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 15, fontWeight: 800, letterSpacing: 1 }}>ONE VIDEO · A WHOLE INFRASTRUCTURE</div>
      <div style={{ width: 72, height: 4, borderRadius: 9, background: BRAND.accent, margin: "18px auto" }} />
      <div style={{ color: BRAND.muted, fontSize: 17 }}>فتوح والعشري</div>
    </div>
  </div>;
};
