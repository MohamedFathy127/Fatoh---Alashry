import { BRAND } from "../../brand/tokens";

/**
 * The shared backdrop every scene sits on: the dot grid at its authored
 * opacity plus the single red glow. It never carries content, so it may run
 * under the caption band (LAYOUT.md).
 */
export const StageBackdrop: React.FC = () => (
  <>
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: 0.16,
        backgroundImage: `radial-gradient(${BRAND.pattern} 1px, transparent 1px)`,
        backgroundSize: "28px 28px",
        pointerEvents: "none",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 360,
        top: 100,
        width: 560,
        height: 560,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${BRAND.accent}0D, transparent 68%)`,
        pointerEvents: "none",
      }}
    />
  </>
);
