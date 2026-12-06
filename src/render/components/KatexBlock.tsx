import katex from "katex";
import React from "react";
import { THEME } from "../theme.js";

export interface KatexBlockProps {
  latex: string;
  highlighted?: boolean;
  isResult?: boolean;
  fontSize?: number;
}

export const KatexBlock: React.FC<KatexBlockProps> = ({
  latex,
  highlighted = false,
  isResult = false,
  fontSize = 40,
}) => {
  const html = katex.renderToString(latex, {
    strict: "error",
    throwOnError: false,
    displayMode: true,
  });

  const borderColor = highlighted
    ? THEME.colors.highlight
    : isResult
      ? THEME.colors.positive
      : THEME.colors.border;

  const bgColor = highlighted
    ? "rgba(226, 193, 90, 0.10)"
    : isResult
      ? "rgba(94, 201, 167, 0.08)"
      : THEME.colors.surface;

  return (
    <div
      className="lf-katex-block"
      style={{
        fontSize,
        lineHeight: 1.4,
        color: highlighted
          ? THEME.colors.highlight
          : isResult
            ? THEME.colors.positive
            : THEME.colors.text,
        padding: "12px 24px",
        borderRadius: 10,
        border: `${highlighted ? "2px" : "1px"} solid ${borderColor}`,
        backgroundColor: bgColor,
        boxShadow: highlighted ? "0 4px 16px rgba(0, 0, 0, 0.22)" : "none",
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
