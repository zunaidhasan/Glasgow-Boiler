const { PNG } = require('pngjs');
const fs = require('fs');

const png = PNG.sync.read(fs.readFileSync('design-reference.png'));
const { width, height, data } = png;
console.log('dimensions:', width, 'x', height);

// Downsampled color grid: average 12x12 blocks to find the layout structure
const block = 12;
const rows = Math.floor(height / block);
const cols = Math.floor(width / block);
const grid = [];

for (let by = 0; by < rows; by++) {
  const row = [];
  for (let bx = 0; bx < cols; bx++) {
    let r = 0, g = 0, b = 0, count = 0;
    for (let y = by * block; y < (by + 1) * block; y++) {
      for (let x = bx * block; x < (bx + 1) * block; x++) {
        const i = (y * width + x) * 4;
        r += data[i]; g += data[i + 1]; b += data[i + 2];
        count++;
      }
    }
    r = Math.round(r / count); g = Math.round(g / count); b = Math.round(b / count);
    row.push([r, g, b]);
  }
  grid.push(row);
}

// Quantize each block into a category for an ASCII map
function classify([r, g, b]) {
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  if (r > 240 && g > 240 && b > 240) return '.';                       // white
  if (lum > 225) return ',';                                           // very light
  if (lum > 180) return 'l';                                           // light tint
  if (Math.abs(r - g) < 30 && Math.abs(g - b) < 30 && lum < 90) return 'K'; // near black
  if (g > r + 12 && g > b + 8) return 'G';                             // green
  if (r > g + 40 && r > b + 40 && lum > 60) return 'R';                // red/orange
  if (lum < 110) return 'D';                                           // dark
  return 'm';                                                          // mid / photo
}

const lines = grid.map((row) => row.map(classify).join(''));
console.log('\n=== ASCII LAYOUT MAP (each char = 12px block) ===');
lines.forEach((l, i) => console.log(String(i).padStart(3, ' ') + ' ' + l));

// Dominant colors of the whole image
const colorCount = new Map();
for (let y = 0; y < height; y += 3) {
  for (let x = 0; x < width; x += 3) {
    const i = (y * width + x) * 4;
    const key = `${Math.round(data[i] / 12) * 12},${Math.round(data[i + 1] / 12) * 12},${Math.round(data[i + 2] / 12) * 12}`;
    colorCount.set(key, (colorCount.get(key) || 0) + 1);
  }
}
const top = [...colorCount.entries()].sort((a, b) => b[1] - a[1]).slice(0, 14);
console.log('\n=== TOP COLORS ===');
top.forEach(([k, v]) => {
  const [r, g, b] = k.split(',').map(Number);
  console.log(`#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}  count=${v}`);
});
