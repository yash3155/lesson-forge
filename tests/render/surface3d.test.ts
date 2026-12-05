import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { hashString } from "../../src/core/hash.js";
import { Surface3D } from "../../src/plugins/surface3d.js";

describe("WP-15 3D surface scene", () => {
  it("renders a term-structure surface deterministically (same frame -> same hash)", () => {
    const grid = [
      [0.04, 0.045, 0.05],
      [0.042, 0.048, 0.055],
      [0.045, 0.052, 0.06],
    ];
    const htmlA = renderToStaticMarkup(
      React.createElement(Surface3D, {
        title: "Term Structure",
        xLabel: "Maturity",
        yLabel: "Time",
        zLabel: "Rate",
        grid,
        frame: 15,
        durationFrames: 90,
      }),
    );
    const htmlB = renderToStaticMarkup(
      React.createElement(Surface3D, {
        title: "Term Structure",
        xLabel: "Maturity",
        yLabel: "Time",
        zLabel: "Rate",
        grid,
        frame: 15,
        durationFrames: 90,
      }),
    );
    expect(hashString(htmlA)).toBe(hashString(htmlB));
    expect(htmlA).toContain("<svg");
  });
});
