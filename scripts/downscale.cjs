const { PNG } = require('pngjs');
const fs = require('fs');

const src = PNG.sync.read(fs.readFileSync(process.argv[2]));
const targetW = 754;
const scale = targetW / src.width;
const targetH = Math.round(src.height * scale);

const out = new PNG({ width: targetW, height: targetH });

// Box-average downscale for accuracy
for (let y = 0; y < targetH; y++) {
  const sy0 = Math.floor(y / scale);
  const sy1 = Math.min(src.height, Math.floor((y + 1) / scale));
  for (let x = 0; x < targetW; x++) {
    const sx0 = Math.floor(x / scale);
    const sx1 = Math.min(src.width, Math.floor((x + 1) / scale));
    let r = 0, g = 0, b = 0, n = 0;
    for (let sy = sy0; sy < sy1; sy++) {
      for (let sx = sx0; sx < sx1; sx++) {
        const i = (sy * src.width + sx) * 4;
        r += src.data[i]; g += src.data[i + 1]; b += src.data[i + 2]; n++;
      }
    }
    const o = (y * targetW + x) * 4;
    out.data[o] = Math.round(r / n);
    out.data[o + 1] = Math.round(g / n);
    out.data[o + 2] = Math.round(b / n);
    out.data[o + 3] = 255;
  }
}

fs.writeFileSync(process.argv[3], PNG.sync.write(out));
console.log(`downscaled ${src.width}x${src.height} -> ${targetW}x${targetH}`);
