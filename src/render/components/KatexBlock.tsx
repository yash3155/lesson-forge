import katex from "katex";
import React from "react";
import { THEME } from "../theme.js";

export interface KatexBlockProps {
  latex: string;
  highlighted?: boolean;
  fontSize?: number;
}

export const KatexBlock: React.FC<KatexBlockProps> = ({
  latex,
  highlighted = false,
  fontSize = 40,
}) => {
  const html = katex.renderToString(latex, {
    strict: "error",
    throwOnError: false,
    displayMode: true,
  });

  return (
    <div
      className="lf-katex-block"
      style={{
        fontSize,
        lineHeight: 1.4,
        color: highlighted ? THEME.colors.highlight : THEME.colors.text,
        padding: "12px 24px",
        borderRadius: 12,
        border: highlighted
          ? `2px solid ${THEME.colors.highlight}`
          : `1px solid ${THEME.colors.border}`,
        backgroundColor: highlighted ? "rgba(251, 191, 36, 0.08)" : THEME.colors.surface,
      }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
