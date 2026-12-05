import React from "react";
import { THEME } from "../render/theme.js";

export interface Surface3DProps {
  title?: string;
  xLabel: string;
  yLabel: string;
  zLabel: string;
  /** Deterministic calc-generated grid: rows = y, cols = x, values = z */
  grid: number[][];
  frame: number;
  durationFrames: number;
  motion?: string;
}

/**
 * Deterministic 3D term-structure surface renderer (WP-15, E5).
 * Uses a pure function of `frame` for camera azimuth (no Math.random, no physics).
 */
export const Surface3D: React.FC<Surface3DProps> = ({
  title,
  xLabel,
  yLabel,
  zLabel,
  grid,
  frame,
  durationFrames,
  motion = "default",
}) => {
  const w = 1200;
  const h = 540;
  const progress =
    motion === "none" || durationFrames <= 1
      ? 0
      : Math.min(1, Math.max(0, frame / (durationFrames - 1)));
  const azimuth = 0.65 + 0.25 * progress;
  const cosA = Math.cos(azimuth);
  const sinA = Math.sin(azimuth);

  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  const flat = grid.flat();
  const zMin = flat.length > 0 ? Math.min(...flat) : 0;
  const zMax = flat.length > 0 ? Math.max(...flat, zMin + 1) : 1;

  const project = (ix: number, iy: number, zVal: number): [number, number] => {
    const nx = cols > 1 ? ix / (cols - 1) - 0.5 : 0;
    const ny = rows > 1 ? iy / (rows - 1) - 0.5 : 0;
    const nz = (zVal - zMin) / (zMax - zMin);
    const rx = nx * cosA - ny * sinA;
    const ry = nx * sinA + ny * cosA;
    const sx = w / 2 + rx * 520;
    const sy = h * 0.72 + ry * 180 - nz * 240;
    return [sx, sy];
  };

  const segments: { d: string; key: string }[] = [];
  for (let r = 0; r < rows; r++) {
    const pts: string[] = [];
    for (let c = 0; c < cols; c++) {
      const [sx, sy] = project(c, r, grid[r]?.[c] ?? zMin);
      pts.push(`${c === 0 ? "M" : "L"} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    segments.push({ d: pts.join(" "), key: `r_${String(r)}` });
  }
  for (let c = 0; c < cols; c++) {
    const pts: string[] = [];
    for (let r = 0; r < rows; r++) {
      const [sx, sy] = project(c, r, grid[r]?.[c] ?? zMin);
      pts.push(`${r === 0 ? "M" : "L"} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    segments.push({ d: pts.join(" "), key: `c_${String(c)}` });
  }

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", width: "100%" }}>
      {title && <div style={{ fontSize: 32, marginBottom: 12 }}>{title}</div>}
      <svg width={w} height={h} viewBox={`0 0 ${String(w)} ${String(h)}`}>
        {segments.map((seg) => (
          <path
            key={seg.key}
            d={seg.d}
            fill="none"
            stroke={THEME.colors.accent}
            strokeWidth={2}
            strokeOpacity={0.85}
          />
        ))}
        <text x={w - 140} y={h - 24} fill={THEME.colors.textMuted} fontSize={20}>
          {xLabel} × {yLabel} → {zLabel}
        </text>
      </svg>
    </div>
  );
};
