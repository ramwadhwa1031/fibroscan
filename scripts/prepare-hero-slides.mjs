import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'public', 'images');
const scratch = 'C:\\Users\\DELL\\.gemini\\antigravity\\brain\\951f787c-c7da-49a4-ad78-208adfc73474\\scratch';

// 1. Slide 1 — Preserve supplied transparent cutout from "FibroScan Portable Diagnostic Device.png"
// and restore solid white strictly inside the black LCD bezel (source PNG had alpha=0 inside LCD screen).
const s1Src = 'C:\\Users\\DELL\\Downloads\\FibroScan Portable Diagnostic Device.png';
const deviceBuf = await sharp(s1Src)
  .resize({ width: 1200, withoutEnlargement: true })
  .ensureAlpha()
  .png()
  .toBuffer();

const { width: dw, height: dh } = await sharp(deviceBuf).metadata();

// Measured bezel bounds at 1200x800: outerBezel(216..995, 173..656), innerTransparent(257..944, 220..611).
// Place crisp white LCD backing tucked safely 5px underneath the dark bezel edges.
const scaleX = (dw || 1200) / 1200;
const scaleY = (dh || 800) / 800;
const lcdSvg = Buffer.from(`
  <svg xmlns="http://www.w3.org/2000/svg" width="${dw}" height="${dh}" viewBox="0 0 ${dw} ${dh}">
    <rect
      x="${Math.round(252 * scaleX)}"
      y="${Math.round(215 * scaleY)}"
      width="${Math.round(698 * scaleX)}"
      height="${Math.round(401 * scaleY)}"
      rx="${Math.round(12 * scaleX)}"
      fill="#FFFFFF"
    />
  </svg>
`);

const s1Restored = await sharp({
  create: { width: dw, height: dh, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite([
    { input: lcdSvg, left: 0, top: 0 },
    { input: deviceBuf, left: 0, top: 0 },
  ])
  .png()
  .toBuffer();

// Trim empty outer transparent padding cleanly
const s1Trim = await sharp(s1Restored)
  .trim({ threshold: 4 })
  .png()
  .toBuffer();

await sharp(s1Trim).webp({ quality: 92, alphaQuality: 96 }).toFile(path.join(outDir, 'slide-1-hero.webp'));
const s1Meta = await sharp(s1Trim).metadata();

// Save check preview on sage-green backdrop to visually verify white LCD + transparent outer/handle hole
await sharp({
  create: {
    width: s1Meta.width + 80,
    height: s1Meta.height + 80,
    channels: 4,
    background: { r: 120, g: 152, b: 122, alpha: 1 },
  },
})
  .composite([{ input: s1Trim, left: 40, top: 40 }])
  .png()
  .toFile(path.join(scratch, 'slide-1-hero-check.png'));

// 2. Slide 2 — Optimize "FibroScan Machine in Modern Clinic.png"
const s2Meta = await sharp('C:\\Users\\DELL\\Downloads\\FibroScan Machine in Modern Clinic.png')
  .resize({ width: 1200, withoutEnlargement: true })
  .webp({ quality: 88 })
  .toFile(path.join(outDir, 'slide-2-hero.webp'));

// 3. Slide 3 — Optimize "FibroScan Liver Exam in Clinic.png"
const s3Meta = await sharp('C:\\Users\\DELL\\Downloads\\FibroScan Liver Exam in Clinic.png')
  .resize({ width: 1200, withoutEnlargement: true })
  .webp({ quality: 88 })
  .toFile(path.join(outDir, 'slide-3-hero.webp'));

console.log('slide-1-hero:', s1Meta.width, 'x', s1Meta.height);
console.log('slide-2-hero:', s2Meta.width, 'x', s2Meta.height);
console.log('slide-3-hero:', s3Meta.width, 'x', s3Meta.height);
