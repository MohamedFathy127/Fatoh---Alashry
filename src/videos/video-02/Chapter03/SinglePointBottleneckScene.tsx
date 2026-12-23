import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, clamp01, easeOutCubic, enterStyle, prog } from "../Chapter01/Motion";
import { SceneCard, sceneProgress } from "../Chapter01/Shared";

export const SinglePointBottleneckScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const crowd = sceneProgress(localSeconds, 5, 13);
  const pressure = sceneProgress(localSeconds, 15, 27);
  const titleIn = prog(localSeconds, 0, 0.6);
  const cardIn = prog(localSeconds, 0.15, 0.85);
  const pressurePulse = 1 + Math.sin(localSeconds * 2.4) * 0.006 * pressure;

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 142, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 30, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>كل الطلبات رايحة لنفس المكان؟</div>
      </div>

      <StageSvg>
        {[0, 1, 2, 3, 4].map((n) => {
          const x = 170 + n * 235;
          const p = sceneProgress(localSeconds, 2 + n * 0.7, 7 + n * 0.7);
          const eased = easeOutCubic(p);
          return (
            <g key={n}>
              <FlowPath
                x1={x + 38}
                y1={505}
                x2={640}
                y2={428}
                curve={-70}
                progress={p}
                seconds={localSeconds}
                packets={1}
                speed={0.95 + n * 0.05}
              />
              <g
                opacity={clamp01(crowd) * clamp01(p)}
                transform={`translate(${x + 38} 505) scale(${0.6 + eased * 0.4}) translate(${-(x + 38)} -505)`}
              >
                <circle cx={x + 38} cy="505" r="25" fill={BRAND.surface} stroke={BRAND.border} strokeWidth="2" />
                <rect x={x + 28} y="495" width="20" height="17" rx="3" fill="none" stroke={BRAND.text} strokeWidth="2" />
                <path d={`M ${x + 38} 512 L ${x + 38} 519`} stroke={BRAND.text} strokeWidth="2" />
              </g>
            </g>
          );
        })}
      </StageSvg>

      <MotionLayer
        progress={cardIn}
        dy={18}
        scaleFrom={0.93}
        origin={{ x: 640, y: 343 }}
      >
        <SceneCard x={490} y={260} width={300} height={166} accent>
          <div style={{ textAlign: "center", color: BRAND.accent, fontFamily: BRAND.fontMono, fontSize: 12 }}>ONE CENTRAL LIBRARY</div>
          <div style={{ textAlign: "center", color: BRAND.text, fontSize: 27, fontWeight: 900, marginTop: 18 }}>مكتبة واحدة</div>
          <div style={{ textAlign: "center", color: BRAND.muted, fontSize: 15, marginTop: 9 }}>مصدر واحد لكل الطلبات</div>
          <div style={{ position: "absolute", left: 18, right: 18, bottom: 13, height: 5, borderRadius: 9, background: BRAND.border, overflow: "hidden" }}>
            <div style={{ width: `${clamp01(pressure) * 100}%`, height: "100%", background: BRAND.accent, transform: `scaleY(${pressurePulse})` }} />
          </div>
        </SceneCard>
      </MotionLayer>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 590,
          textAlign: "center",
          color: BRAND.warning,
          fontSize: 18,
          fontWeight: 800,
          textShadow: `0 0 ${10 * pressure}px ${BRAND.warning}45`,
          ...enterStyle(pressure, { dy: 14 }),
        }}
      >
        ضغط زائد · تأخير · نقطة فشل واحدة
      </div>
    </div>
  );
};
