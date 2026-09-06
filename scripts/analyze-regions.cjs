const { PNG } = require('pngjs');
const fs = require('fs');

const png = PNG.sync.read(fs.readFileSync('design-reference.png'));
const { width, height, data } = png;

// Average color of a region + dominant saturated color
function region(x0, y0, x1, y1, label) {
  let r = 0, g = 0, b = 0, n = 0;
  const count = new Map();
  for (let y = y0; y < Math.min(y1, height); y++) {
    for (let x = x0; x < Math.min(x1, width); x++) {
      const i = (y * width + x) * 4;
      r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
      const key = `${Math.round(data[i] / 8) * 8},${Math.round(data[i + 1] / 8) * 8},${Math.round(data[i + 2] / 8) * 8}`;
      count.set(key, (count.get(key) || 0) + 1);
    }
  }
  const avg = [r / n, g / n, b / n].map(Math.round);
  const hex = (c) => '#' + ((1 << 24) | (c[0] << 16) | (c[1] << 8) | c[2]).toString(16).slice(1);
  // dominant saturated (non-gray) color
  let best = null, bestScore = 0;
  for (const [k, v] of count) {
    const [cr, cg, cb] = k.split(',').map(Number);
    const sat = Math.max(cr, cg, cb) - Math.min(cr, cg, cb);
    const score = v * (1 + sat / 40);
    if (score > bestScore) { bestScore = score; best = [cr, cg, cb]; }
  }
  console.log(`${label}: avg=${hex(avg)} dominant=${hex(best)}`);
}

region(0, 0, 754, 60, 'header (top)');
region(0, 48, 470, 300, 'hero left (text zone)');
region(470, 48, 754, 300, 'hero right (image zone)');
region(0, 320, 754, 400, 'trust strip');
region(0, 420, 754, 640, 'calculator section');
region(0, 660, 754, 780, 'why choose us');
region(0, 800, 754, 1050, 'packages cards');
region(0, 1100, 754, 1230, 'dark band 1 (how it works?)');
region(0, 1420, 754, 1650, 'dark band 2 (reviews?)');
region(0, 1660, 754, 1740, 'final CTA red band');
region(0, 1740, 754, 2086, 'footer');
