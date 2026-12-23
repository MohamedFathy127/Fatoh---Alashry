import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const SegmentedVideoScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const split = sceneProgress(localSeconds, 1, 5);
  const variants = sceneProgress(localSeconds, 5, 10);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 138, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>SEGMENTED STREAMING</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900 }}>الفيديو بيتبعت على أجزاء صغيرة</div>
      </div>
      <SceneCard x={900} y={300} width={230} height={150}>
        <SceneLabel>SOURCE</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 23, fontWeight: 900, textAlign: "center", marginTop: 24 }}>فيديو واحد</div>
        <div style={{ color: BRAND.muted, fontSize: 13, textAlign: "center", marginTop: 8 }}>ملف طويل</div>
      </SceneCard>
      <SceneArrow x1={895} y1={375} x2={790} y2={375} progress={split} />
      <SceneCard x={490} y={270} width={300} height={210} accent opacity={split}>
        <SceneLabel color={BRAND.accent}>SMALL SEGMENTS</SceneLabel>
        <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 28 }}>
          {["01","02","03","04"].map((n,i)=><div key={n} style={{ width: 48, height: 56, borderRadius: 9, border: `1px solid ${BRAND.border}`, background: BRAND.background, display: "grid", placeItems: "center", color: i===2?BRAND.accent:BRAND.text, fontFamily: BRAND.fontMono, fontSize: 15 }}>{n}</div>)}
        </div>
        <div style={{ color: BRAND.muted, fontSize: 14, textAlign: "center", marginTop: 22 }}>مقاطع متتابعة</div>
      </SceneCard>
      <SceneArrow x1={485} y1={375} x2={390} y2={375} progress={variants} />
      <SceneCard x={130} y={255} width={260} height={240} opacity={variants}>
        <SceneLabel>AVAILABLE QUALITIES</SceneLabel>
        {["1080p","720p","360p"].map((q,i)=><div key={q} style={{ marginTop: i===0?7:9, height: 42, borderRadius: 9, border: `1px solid ${i===0?BRAND.accent:BRAND.border}`, display: "grid", placeItems: "center", color: BRAND.text, fontFamily: BRAND.fontMono, fontSize: 16, background: BRAND.background }}>{q}</div>)}
      </SceneCard>
      <div style={{ position: "absolute", left: 0, right: 0, top: 555, textAlign: "center", color: BRAND.muted, fontSize: 17, opacity: variants }}>
        لكل جزء، فيه مستويات جودة متاحة للاختيار
      </div>
    </div>
  );
};
