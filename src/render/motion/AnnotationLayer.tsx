import { evolvePath } from "@remotion/paths";
import React from "react";
import { THEME } from "../theme.js";

export interface AnnotationLayerProps {
  kind: "underline" | "circle" | "arrow";
  width: number;
  height: number;
  progress: number;
  motion?: string;
}

export const AnnotationLayer: React.FC<AnnotationLayerProps> = ({
  kind,
  width,
  height,
  progress,
  motion = "default",
}) => {
  const t = motion === "none" ? 1 : Math.min(1, Math.max(0, progress));
  const d =
    kind === "underline"
      ? `M 8 ${String(height - 6)} L ${String(width - 8)} ${String(height - 6)}`
      : kind === "circle"
        ? `M ${String(width / 2)} 4 A ${String(width / 2 - 4)} ${String(height / 2 - 4)} 0 1 0 ${String(width / 2 + 0.1)} 4 Z`
        : `M 8 ${String(height / 2)} L ${String(width - 12)} ${String(height / 2)}`;

  const evolved = evolvePath(t, d);

  return (
    <svg
      width={width}
      height={height}
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <path
        d={d}
        fill="none"
        stroke={THEME.colors.highlight}
        strokeWidth={3}
        strokeLinecap="round"
        strokeDasharray={evolved.strokeDasharray}
        strokeDashoffset={evolved.strokeDashoffset}
      />
    </svg>
  );
};
