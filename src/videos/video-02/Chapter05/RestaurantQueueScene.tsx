import React from "react";
import { BRAND } from "../../../brand/tokens";
import { SceneCard, SceneLabel, SceneArrow, sceneProgress } from "../Chapter01/Shared";

export const RestaurantQueueScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const queue = sceneProgress(localSeconds, 0.4, 2.2);
  const overload = sceneProgress(localSeconds, 1.8, 3.8);
  const idle = sceneProgress(localSeconds, 4, 7);
  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 132, textAlign: "center" }}>
        <SceneLabel color={BRAND.accent}>THE QUEUE PROBLEM</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 31, fontWeight: 900 }}>كل الزباين واقفين عند كاشير واحد</div>
      </div>
      <SceneCard x={760} y={285} width={300} height={118} accent opacity={queue}>
        <SceneLabel color={BRAND.accent}>ONE CASHIER</SceneLabel>
        <div style={{ color: BRAND.text, fontSize: 25, fontWeight: 900, textAlign: "center" }}>كاشير واحد</div>
        <div style={{ color: BRAND.accent, fontSize: 14, textAlign: "center", marginTop: 8 }}>ضغط متراكم</div>
      </SceneCard>
      <SceneCard x={180} y={255} width={390} height={190} opacity={queue}>
        <SceneLabel>WAITING CUSTOMERS</SceneLabel>
        <div style={{ display: "flex", justifyContent: "center", gap: 13, marginTop: 20, direction: "ltr" }}>
          {[0, 1, 2, 3].map((n) => (
            <div key={n} style={{ width: 58, height: 58, borderRadius: 15, border: `1px solid ${BRAND.border}`, background: BRAND.background, display: "grid", placeItems: "center", color: BRAND.text, fontFamily: BRAND.fontMono, fontSize: 20, opacity: queue }}>
              {String(n + 1).padStart(2, "0")}
            </div>
          ))}
        </div>
        <div style={{ color: BRAND.muted, fontSize: 15, textAlign: "center", marginTop: 17 }}>طابور طويل من الطلبات</div>
      </SceneCard>
      <SceneArrow x1={750} y1={345} x2={585} y2={345} progress={overload} color={BRAND.accent} />
      <div style={{ position: "absolute", left: 250, top: 490, display: "flex", gap: 18, opacity: idle }}>
        {["كاشير 2", "كاشير 3", "كاشير 4"].map((name) => (
          <div key={name} style={{ width: 170, height: 72, borderRadius: 17, border: `1px solid ${BRAND.border}`, background: BRAND.surface, display: "grid", placeItems: "center", color: BRAND.muted, fontSize: 18 }}>
            {name} · فاضي
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 594, textAlign: "center", color: BRAND.warning, fontSize: 18, fontWeight: 800, opacity: idle }}>
        المشكلة في توزيع الشغل.. مش في عدد الكاشيرات
      </div>
    </div>
  );
};
