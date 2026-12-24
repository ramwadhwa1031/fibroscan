import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const scratch = 'C:\\Users\\DELL\\.gemini\\antigravity\\brain\\951f787c-c7da-49a4-ad78-208adfc73474\\scratch';
const src = path.join(root, 'images', 'WhatsApp Image 2026-12-23 at 9.31.26 PM.jpeg');
const w = 640;
const h = 420;

// 1. Tighter, cleaner alpha mask around the real FibroScan mini+ 430 hardware.
// Keeps every real pixel unaltered in shape while removing stray wooden door & shadow slivers.
const maskSvg = `
<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="edgeSoft" x="-5%" y="-5%" width="110%" height="110%">
      <feGaussianBlur stdDeviation="0.5" />
    </filter>
    <mask id="deviceMask">
      <rect width="${w}" height="${h}" fill="black" />
      <g filter="url(#edgeSoft)">
        <!-- Left rounded handle + chassis + bumpers -->
        <path fill="white" d="
          M 101,74
          C 107,71 138,71 148,73
          L 161,85
          L 442,85
          L 456,72
          C 469,70 493,71 504,76
          C 515,82 522,96 524,118
          L 524,133
          L 509,144
          L 509,322
          L 522,337
          C 523,356 516,376 502,385
          C 490,390 462,390 448,388
          L 435,376
          L 174,376
          L 158,396
          C 142,397 117,396 105,391
          C 90,382 73,352 59,314
          C 44,272 37,232 39,196
          C 42,158 56,120 75,95
          C 85,82 94,76 101,74 Z
        " />
        <!-- Top orange M probe (tightened along top edge to remove dark door sliver) -->
        <path fill="white" d="
          M 205,51
          L 216,51
          L 217,41
          C 221,36 229,34 242,34
          C 278,35 327,37 355,40
          C 373,42 389,45 396,53
          L 399,59
          L 398,66
          C 392,75 379,81 362,84
          L 234,84
          C 225,81 219,75 217,66
          L 205,66 Z
        " />
        <!-- Right chrome probe connector -->
        <path fill="white" d="
          M 508,200
          L 549,201
          C 553,201 555,205 555,210
          C 555,215 553,219 549,219
          L 508,220 Z
        " />
        <!-- Clean hollow gap inside left carry handle -->
        <path fill="black" d="
          M 88,101
          L 89,140
          C 90,192 94,264 103,353
          C 104,359 98,357 93,346
          C 76,307 62,257 61,214
          C 60,176 69,137 83,105
          C 85,101 87,100 88,101 Z
        " />
      </g>
    </mask>
  </defs>
  <rect width="${w}" height="${h}" fill="white" mask="url(#deviceMask)" />
</svg>
`;

// Gentle exposure/contrast recovery ONLY (reduces blown-out LCD glare so the real FibroScan screen
// & chassis bezel stay crisp against light ivory/sage backgrounds — zero redrawing or recolouring).
const deviceRaw = await sharp(src)
  .extract({ left: 395, top: 28, width: w, height: h })
  .gamma(1.08)
  .modulate({ brightness: 0.94, saturation: 1.08 })
  .linear(1.07, -14)
  .ensureAlpha()
  .toBuffer();

const maskBuf = await sharp(Buffer.from(maskSvg)).extractChannel('red').raw().toBuffer();
const { data: rgbData, info } = await sharp(deviceRaw).raw().toBuffer({ resolveWithObject: true });
const rgba = Buffer.alloc(info.width * info.height * 4);
for (let i = 0; i < info.width * info.height; i++) {
  rgba[i * 4] = rgbData[i * info.channels];
  rgba[i * 4 + 1] = rgbData[i * info.channels + 1];
  rgba[i * 4 + 2] = rgbData[i * info.channels + 2];
  rgba[i * 4 + 3] = maskBuf[i];
}

const trimmed = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
  .trim()
  .png()
  .toBuffer();

await sharp(trimmed).webp({ quality: 92, alphaQuality: 96 }).toFile(path.join(root, 'public', 'images', 'device-cutout.webp'));

const cutMeta = await sharp(trimmed).metadata();
await sharp({
  create: { width: cutMeta.width + 80, height: cutMeta.height + 80, channels: 4, background: { r: 233, g: 226, b: 213, alpha: 1 } },
})
  .composite([{ input: trimmed, left: 40, top: 40 }])
  .png()
  .toFile(path.join(scratch, 'cutout-ivory-check.png'));

// 2. Clean alpha cutout of our museum anatomical liver plate for WebGL 3D relief shading!
// Uses flood-fill from image edges on cream paper background so interior highlights stay 100% opaque.
const anatSrc = path.join(root, 'public', 'images', 'illustrations', 'liver-anatomy-overview-1152.webp');
const anatBuf = await sharp(anatSrc).resize(900).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const aw = anatBuf.info.width;
const ah = anatBuf.info.height;
const data = Buffer.from(anatBuf.data);

const visited = new Uint8Array(aw * ah);
const queue = new Int32Array(aw * ah);
let head = 0;
let tail = 0;

function isPaper(idx) {
  const r = data[idx * 4];
  const g = data[idx * 4 + 1];
  const b = data[idx * 4 + 2];
  const lum = r * 0.299 + g * 0.587 + b * 0.114;
  const chroma = Math.max(r, g, b) - Math.min(r, g, b);
  return lum > 192 && chroma < 38;
}

// Seed border pixels
for (let x = 0; x < aw; x++) {
  for (const y of [0, ah - 1]) {
    const idx = y * aw + x;
    if (!visited[idx] && isPaper(idx)) { visited[idx] = 1; queue[tail++] = idx; }
  }
}
for (let y = 0; y < ah; y++) {
  for (const x of [0, aw - 1]) {
    const idx = y * aw + x;
    if (!visited[idx] && isPaper(idx)) { visited[idx] = 1; queue[tail++] = idx; }
  }
}

while (head < tail) {
  const idx = queue[head++];
  const x = idx % aw;
  const y = (idx - x) / aw;
  const neighbors = [];
  if (x > 0) neighbors.push(idx - 1);
  if (x < aw - 1) neighbors.push(idx + 1);
  if (y > 0) neighbors.push(idx - aw);
  if (y < ah - 1) neighbors.push(idx + aw);
  for (const n of neighbors) {
    if (!visited[n] && isPaper(n)) {
      visited[n] = 1;
      queue[tail++] = n;
    }
  }
}

// Soft alpha edge fade around liver silhouette + remove bottom ground shadow smear cleanly
for (let y = 0; y < ah; y++) {
  for (let x = 0; x < aw; x++) {
    const idx = y * aw + x;
    if (visited[idx]) {
      data[idx * 4 + 3] = 0;
    } else if (y > ah * 0.76) {
      const r = data[idx * 4], g = data[idx * 4 + 1], b = data[idx * 4 + 2];
      // Floor shadow is pale greyish-beige (low r-b difference, high blue); liver rim is warm terracotta (high r-b)
      if ((r - b) < 42 && b > 110 && y > ah * 0.79) {
        data[idx * 4 + 3] = 0;
      }
    }
  }
}

// Feather alpha channel slightly (1px) for silky smooth WebGL edges
const alphaOut = await sharp(data, { raw: { width: aw, height: ah, channels: 4 } })
  .extractChannel('alpha')
  .blur(1.1)
  .raw()
  .toBuffer();

for (let i = 0; i < aw * ah; i++) {
  data[i * 4 + 3] = alphaOut[i];
}

const anatTrim = await sharp(data, { raw: { width: aw, height: ah, channels: 4 } })
  .trim()
  .png()
  .toBuffer();

await sharp(anatTrim).webp({ quality: 92, alphaQuality: 96 }).toFile(path.join(root, 'public', 'images', 'liver-3d-plate.webp'));

const aMeta = await sharp(anatTrim).metadata();
await sharp({
  create: { width: aMeta.width + 80, height: aMeta.height + 80, channels: 4, background: { r: 41, g: 72, b: 61, alpha: 1 } },
})
  .composite([{ input: anatTrim, left: 40, top: 40 }])
  .png()
  .toFile(path.join(scratch, 'liver-plate-check.png'));

console.log('Done! device-cutout:', cutMeta.width, 'x', cutMeta.height, '| liver-3d-plate:', aMeta.width, 'x', aMeta.height);
