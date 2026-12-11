"use client";

import { useMemo } from "react";
import {
  measurePixelText,
  PIXEL_GLYPH_HEIGHT,
  PIXEL_GLYPH_WIDTH,
  PIXEL_LETTER_SPACING,
  getGlyph,
} from "@/lib/pixelFont";

type PixelTextProps = {
  text: string;
  /** height of one font pixel in CSS pixels (default 3) */
  scale?: number;
  className?: string;
  color?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
  glow?: boolean;
};

/**
 * Draws text with a hand-authored 5x7 bitmap font. Crisp at every size,
 * no font downloads, accessible through aria-label.
 */
export function PixelText({
  text,
  scale = 3,
  className = "",
  color = "currentColor",
  as: Tag = "span",
  glow = false,
}: PixelTextProps) {
  const width = measurePixelText(text);
  const height = PIXEL_GLYPH_HEIGHT;

  const rects = useMemo(() => {
    const out: { x: number; y: number }[] = [];
    let cursor = 0;
    for (const char of text) {
      const glyph = getGlyph(char);
      glyph.rows.forEach((row, y) => {
        for (let x = 0; x < row.length; x++) {
          if (row[x] === "1") out.push({ x: cursor + x, y });
        }
      });
      cursor += PIXEL_GLYPH_WIDTH + PIXEL_LETTER_SPACING;
    }
    return out;
  }, [text]);

  return (
    <Tag
      className={className}
      role="img"
      aria-label={text}
      style={{
        display: "inline-block",
        lineHeight: 0,
        filter: glow ? "drop-shadow(0 0 6px rgba(56,189,248,0.55))" : undefined,
      }}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        width={Math.max(1, width) * scale}
        height={height * scale}
        viewBox={`0 0 ${Math.max(1, width)} ${height}`}
        shapeRendering="crispEdges"
        style={{ display: "block", overflow: "visible" }}
      >
        {rects.map((rect, index) => (
          <rect
            key={index}
            x={rect.x}
            y={rect.y}
            width={1}
            height={1}
            fill={color}
          />
        ))}
      </svg>
    </Tag>
  );
}

export default PixelText;
