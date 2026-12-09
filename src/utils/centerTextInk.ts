/**
 * The parts of a line's `TextMetrics` (measured with `textAlign = "left"` and
 * `textBaseline = "alphabetic"`) that say where its glyphs are drawn.
 */
export interface LineInk {
  actualBoundingBoxLeft: number;
  actualBoundingBoxRight: number;
  actualBoundingBoxAscent: number;
  actualBoundingBoxDescent: number;
}

export interface LinePosition {
  /** The x to pass to `fillText` with `textAlign = "left"`. */
  x: number;
  /** The baseline y to pass to `fillText` with `textBaseline = "alphabetic"`. */
  y: number;
}

/**
 * Positions lines of text so that their glyphs, not their font boxes, are
 * centered at (`centerX`, `centerY`): each line horizontally, and the block of
 * lines (with baselines `lineHeight` apart) vertically. Centering on the font
 * box leaves the text visibly off center, since fonts put different amounts of
 * space above and below their glyphs.
 */
export function centerTextInk(
  lines: readonly LineInk[],
  lineHeight: number,
  centerX: number,
  centerY: number,
): LinePosition[] {
  if (lines.length === 0) return [];

  let top = Infinity;
  let bottom = -Infinity;
  lines.forEach((line, i) => {
    const baseline = i * lineHeight;
    top = Math.min(top, baseline - line.actualBoundingBoxAscent);
    bottom = Math.max(bottom, baseline + line.actualBoundingBoxDescent);
  });
  const offsetY = centerY - (top + bottom) / 2;

  return lines.map((line, i) => ({
    x: centerX - (line.actualBoundingBoxRight - line.actualBoundingBoxLeft) / 2,
    y: offsetY + i * lineHeight,
  }));
}
