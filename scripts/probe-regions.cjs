const { PNG } = require('pngjs');
const fs = require('fs');

const png = PNG.sync.read(fs.readFileSync('design-reference.png'));
const { width, height, data } = png;

// Horizontal color profile: for each x-column band, average color in a y-range
function profile(y0, y1, label) {
  console.log(`\n=== ${label} (y=${y0}-${y1}) — horizontal profile, 16 columns ===`);
  const cols = 16;
  const colW = Math.floor(width / cols);
  for (let c = 0; c < cols; c++) {
    const x0 = c * colW, x1 = Math.min(width, (c + 1) * colW);
    let r = 0, g = 0, b = 0, n = 0;
    for (let y = y0; y < Math.min(y1, height); y += 2) {
      for (let x = x0; x < x1; x += 2) {
        const i = (y * width + x) * 4;
        r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
      }
    }
    r = Math.round(r / n); g = Math.round(g / n); b = Math.round(b / n);
    const hex = '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1).toUpperCase();
    process.stdout.write(hex.padEnd(9));
  }
  console.log();
}

// Orange banner area (~y 530-570 per ascii rows 45-47)
profile(525, 575, 'orange banner zone');
// Packages area (~y 800-880 where lime bands appeared)
profile(795, 885, 'packages upper (yellow?)');
profile(885, 1000, 'packages lower');
// Red/dark band near bottom (~y 1990-2020 ascii rows 166-168)
profile(1985, 2025, 'bottom red/dark band');
// reviews dark band (~y 1404-1520)
profile(1404, 1520, 'navy mid band');
