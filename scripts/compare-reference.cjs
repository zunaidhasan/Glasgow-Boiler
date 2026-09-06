const { PNG } = require('pngjs');
const fs = require('fs');

const toHex = (r, g, b) =>
  '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1).toUpperCase();

function bands(file, label) {
  const png = PNG.sync.read(fs.readFileSync(file));
  const { width, height, data } = png;
  console.log(`\n=== ${label} (${width}x${height}) - band dominant colors ===`);
  const bandH = 40;
  for (let y0 = 0; y0 + bandH <= height; y0 += bandH) {
    const count = new Map();
    for (let y = y0; y < y0 + bandH; y += 2) {
      for (let x = 0; x < width; x += 2) {
        const i = (y * width + x) * 4;
        const key = `${Math.round(data[i] / 24) * 24},${Math.round(data[i + 1] / 24) * 24},${Math.round(data[i + 2] / 24) * 24}`;
        count.set(key, (count.get(key) || 0) + 1);
      }
    }
    let best = [0, 0, 0], bestN = 0;
    let satBest = [0, 0, 0], satScore = 0;
    for (const [k, v] of count) {
      const [r, g, b] = k.split(',').map(Number);
      if (v > bestN) { bestN = v; best = [r, g, b]; }
      const sat = Math.max(r, g, b) - Math.min(r, g, b);
      if (v * (1 + sat / 60) > satScore) { satScore = v * (1 + sat / 60); satBest = [r, g, b]; }
    }
    console.log(
      `y=${String(y0).padStart(4)}-${String(y0 + bandH).padStart(4)}  bg=${toHex(...best)}  accent=${toHex(...satBest)}`
    );
  }
}

bands('design-reference.png', 'REFERENCE');
bands(process.env.MOCKUP || 'mockup-ref-width.png', 'MOCKUP');
