export function parseHex(value) {
  const match = /^#?([0-9a-f]{6})$/i.exec(value.trim());
  if (!match) throw new Error('Use six hexadecimal digits, such as #336699.');
  return [0, 2, 4].map(i => parseInt(match[1].slice(i, i + 2), 16));
}
export function hex(rgb) {
  return '#' + rgb.map(n => Math.round(n).toString(16).padStart(2, '0')).join('');
}
export function luminance(rgb) {
  const [r, g, b] = rgb.map(n => {
    const v = n / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}
export function repair(fg, bg, target = 4.5) {
  if (![3, 4.5, 7].includes(target)) throw new Error('Unsupported target.');
  if (contrast(fg, bg) >= target) return fg;
  const candidates = [];
  for (const end of [0, 255]) {
    for (let step = 1; step <= 255; step++) {
      const rgb = fg.map(v => Math.round(v + (end - v) * step / 255));
      if (contrast(rgb, bg) >= target) {
        candidates.push(rgb);
        break;
      }
    }
  }
  const distance = rgb => rgb.reduce((sum, v, i) => sum + (v - fg[i]) ** 2, 0);
  return candidates.sort((a, b) => distance(a) - distance(b))[0] ?? null;
}
