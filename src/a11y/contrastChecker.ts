export function parseHexColor(hex: string): { r: number; g: number; b: number } | null {
  const c = hex.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(c)) {
    return { r: parseInt(c[0] + c[0], 16), g: parseInt(c[1] + c[1], 16), b: parseInt(c[2] + c[2], 16) };
  }
  if (/^[0-9a-f]{6}$/i.test(c)) {
    return { r: parseInt(c.slice(0, 2), 16), g: parseInt(c.slice(2, 4), 16), b: parseInt(c.slice(4, 6), 16) };
  }
  return null;
}

function linearize(ch: number): number {
  const s = Math.max(0, Math.min(255, ch)) / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

export function computeContrastRatio(fgHex: string, bgHex: string): number {
  const fg = parseHexColor(fgHex);
  const bg = parseHexColor(bgHex);
  if (!fg || !bg) throw new Error('Invalid hex color');
  const l1 = 0.2126 * linearize(fg.r) + 0.7152 * linearize(fg.g) + 0.0722 * linearize(fg.b);
  const l2 = 0.2126 * linearize(bg.r) + 0.7152 * linearize(bg.g) + 0.0722 * linearize(bg.b);
  return Math.round(((Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)) * 100) / 100;
}

export function evaluateWcagContrast(fgHex: string, bgHex: string) {
  const ratio = computeContrastRatio(fgHex, bgHex);
  return {
    ratio,
    aaNormal: ratio >= 4.5,
    aaLarge: ratio >= 3.0,
    aaaNormal: ratio >= 7.0,
  };
}
