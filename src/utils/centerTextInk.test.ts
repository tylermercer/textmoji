import { describe, expect, it } from 'vitest';
import { centerTextInk, type LineInk } from '@utils/centerTextInk';

const ink = (left: number, right: number, ascent: number, descent: number): LineInk => ({
  actualBoundingBoxLeft: left,
  actualBoundingBoxRight: right,
  actualBoundingBoxAscent: ascent,
  actualBoundingBoxDescent: descent,
});

describe('centerTextInk', () => {
  it('returns nothing for no lines', () => {
    expect(centerTextInk([], 10, 64, 64)).toEqual([]);
  });

  it('centers one line on its glyphs', () => {
    // Glyphs span x 0..40 and y baseline-30..baseline+0.
    const [pos] = centerTextInk([ink(0, 40, 30, 0)], 36, 64, 64);
    expect(pos).toEqual({ x: 44, y: 79 });
  });

  it('accounts for glyphs that start left or right of the origin', () => {
    // Glyphs span x -2..38: 40 wide, center at 18 from the origin.
    const [pos] = centerTextInk([ink(2, 38, 20, 10)], 36, 64, 64);
    expect(pos.x).toBe(46);
    expect(pos.x - 2 + 40 / 2).toBe(64);
  });

  it('centers a block of lines vertically, each line horizontally', () => {
    const lines = [ink(0, 60, 30, 0), ink(0, 20, 30, 10)];
    const [a, b] = centerTextInk(lines, 40, 64, 64);
    // Ink spans first baseline -30 to second baseline +10 (40 + 10): 80 tall.
    expect(a.y - 30).toBe(64 - 40);
    expect(b.y + 10).toBe(64 + 40);
    expect(b.y - a.y).toBe(40);
    expect(a.x).toBe(34);
    expect(b.x).toBe(54);
  });
});
