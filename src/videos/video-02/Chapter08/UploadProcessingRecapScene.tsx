import React from "react";
import { BRAND } from "../../../brand/tokens";
import { FlowPath, MotionLayer, StageSvg, enterStyle, prog } from "../../../brand/scene/Motion";
import { SceneCard, SceneLabel, sceneProgress } from "../../../brand/scene/Shared";

export const UploadProcessingRecapScene: React.FC<{ opacity: number; localSeconds: number }> = ({ opacity, localSeconds }) => {
  const upload = sceneProgress(localSeconds, 0.2, 2.2);
  const process = sceneProgress(localSeconds, 2.2, 5.8);
  const titleIn = prog(localSeconds, 0, 0.55);

  return (
    <div style={{ position: "absolute", inset: 0, opacity, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 145, textAlign: "center" }}>
        <div style={{ color: BRAND.text, fontSize: 32, fontWeight: 900, ...enterStyle(titleIn, { dy: -14 }) }}>كل الرحلة بدأت بفيديو اترفع</div>
      </div>

      <MotionLayer
        progress={upload}
        dx={24}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 900, y: 365 }}
      >
        <SceneCard x={760} y={290} width={280} height={150} accent>
          <SceneLabel color={BRAND.accent}>UPLOAD</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 28, fontWeight: 900, textAlign: "center", marginTop: 20 }}>رفع الفيديو</div>
          <div style={{ color: BRAND.muted, textAlign: "center", marginTop: 12 }}>الملف الأصلي</div>
        </SceneCard>
      </MotionLayer>

      <StageSvg>
        <FlowPath
          x1={745}
          y1={365}
          x2={570}
          y2={365}
          curve={-14}
          progress={sceneProgress(localSeconds, 1.8, 3.6)}
          seconds={localSeconds}
          packets={2}
          speed={0.9}
        />
      </StageSvg>

      <MotionLayer
        progress={process}
        dx={-24}
        dy={8}
        scaleFrom={0.92}
        origin={{ x: 375, y: 365 }}
      >
        <SceneCard x={220} y={290} width={310} height={150}>
          <SceneLabel>PROCESSING</SceneLabel>
          <div style={{ color: BRAND.text, fontSize: 27, fontWeight: 900, textAlign: "center", marginTop: 20 }}>تجهيز المحتوى</div>
          <div style={{ color: BRAND.accent, textAlign: "center", marginTop: 12, fontFamily: BRAND.fontMono }}>ENCODE · PREPARE</div>
        </SceneCard>
      </MotionLayer>

      <div style={{ position: "absolute", left: 0, right: 0, top: 510, color: BRAND.muted, textAlign: "center", fontSize: 18, ...enterStyle(prog(localSeconds, 3.2, 4.6), { dy: 12 }) }}>
        نسخ وجودات مناسبة لطرق مشاهدة مختلفة
      </div>
    </div>
  );
};
