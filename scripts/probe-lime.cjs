const { PNG } = require('pngjs');
const fs = require('fs');

const png = PNG.sync.read(fs.readFileSync('design-reference.png'));
const { width, height, data } = png;

// Find rows containing saturated lime/yellow pixels and report their x-extent
function limeRows(y0, y1) {
  console.log(`\n=== lime/yellow pixels y=${y0}-${y1} ===`);
  for (let y = y0; y < Math.min(y1, height); y += 6) {
    let minX = -1, maxX = -1, count = 0;
    for (let x = 0; x < width; x += 2) {
      const i = (y * width + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      if (g > 180 && r > 160 && b < 120 && Math.abs(r - g) < 70) {
        if (minX < 0) minX = x;
        maxX = x;
        count++;
      }
    }
    if (count > 3) console.log(`y=${y}: x=${minX}-${maxX} (${count}px)`);
  }
}

// Also sample the exact lime color
function sampleLime(y0, y1) {
  const count = new Map();
  for (let y = y0; y < Math.min(y1, height); y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      if (g > 180 && r > 160 && b < 120) {
        const key = `${Math.round(r / 8) * 8},${Math.round(g / 8) * 8},${Math.round(b / 8) * 8}`;
        count.set(key, (count.get(key) || 0) + 1);
      }
    }
  }
  const top = [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);
  top.forEach(([k, v]) => {
    const [r, g, b] = k.split(',').map(Number);
    console.log(`lime #${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1).toUpperCase()} x${v}`);
  });
}

limeRows(380, 620);
limeRows(780, 1060);
limeRows(1500, 1800);
console.log('\n=== exact lime colors (all) ===');
sampleLime(380, 1800);
