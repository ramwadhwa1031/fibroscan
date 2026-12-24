import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'public', 'images');
const rawDir = path.join(root, 'images');
const scratch = 'C:\\Users\\DELL\\.gemini\\antigravity\\brain\\951f787c-c7da-49a4-ad78-208adfc73474\\scratch';

const liverPlate = await sharp(path.join(outDir, 'liver-3d-plate.webp'))
  .ensureAlpha()
  .resize({ width: 340 })
  .png()
  .toBuffer();

const deviceThumb = await sharp(path.join(outDir, 'device-cutout.webp'))
  .ensureAlpha()
  .resize({ width: 260 })
  .png()
  .toBuffer();

// 1. FAQ Visual (1200x900) — replaces the empty spa lounge chair on Home Page
const faqSvg = `
<svg width="1200" height="900" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="faqBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#29483D"/>
      <stop offset="62%" stop-color="#1E362E"/>
      <stop offset="100%" stop-color="#29483D"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="42"/>
    </filter>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="125%">
      <feDropShadow dx="0" dy="18" stdDeviation="20" flood-color="#0E1C17" flood-opacity="0.35"/>
    </filter>
  </defs>

  <rect width="1200" height="900" fill="url(#faqBg)"/>
  <circle cx="920" cy="260" r="240" fill="#D69A58" fill-opacity="0.18" filter="url(#glow)"/>
  <circle cx="260" cy="700" r="260" fill="#C9D4C0" fill-opacity="0.16" filter="url(#glow)"/>
  <circle cx="920" cy="280" r="280" fill="none" stroke="#E9E2D5" stroke-opacity="0.10" stroke-width="1.5"/>
  <circle cx="920" cy="280" r="350" fill="none" stroke="#D69A58" stroke-opacity="0.22" stroke-width="1.2"/>

  <!-- Top eyebrow & title -->
  <line x1="76" y1="108" x2="112" y2="108" stroke="#E6B982" stroke-width="2.5"/>
  <text x="128" y="114" fill="#E6B982" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" letter-spacing="3.5">PATIENT SUPPORT</text>
  <text x="76" y="188" fill="#EFEAE0" font-family="Georgia, serif" font-size="56">Have Questions</text>
  <text x="76" y="250" fill="#E6B982" font-family="Georgia, serif" font-size="56" font-style="italic">Before You Visit?</text>

  <!-- Floating clean Q&A highlight pills -->
  <g filter="url(#shadow)">
    <rect x="76" y="318" width="490" height="106" rx="22" fill="#EFEAE0"/>
    <rect x="76" y="448" width="490" height="106" rx="22" fill="#DCE3D5"/>
    <rect x="76" y="578" width="490" height="106" rx="22" fill="#EFEAE0"/>
  </g>

  <circle cx="132" cy="371" r="24" fill="#29483D"/>
  <text x="132" y="379" text-anchor="middle" fill="#E6B982" font-family="Georgia, serif" font-size="24">?</text>
  <text x="176" y="365" fill="#1D342C" font-family="Georgia, serif" font-size="26">Pain-Free &amp; Non-Invasive</text>
  <text x="176" y="395" fill="#464A45" font-family="Arial, Helvetica, sans-serif" font-size="16.5">External probe · No needles or surgery</text>

  <circle cx="132" cy="501" r="24" fill="#29483D"/>
  <text x="132" y="509" text-anchor="middle" fill="#E6B982" font-family="Georgia, serif" font-size="24">?</text>
  <text x="176" y="495" fill="#1D342C" font-family="Georgia, serif" font-size="26">VCTE &amp; CAP Assessment</text>
  <text x="176" y="525" fill="#464A45" font-family="Arial, Helvetica, sans-serif" font-size="16.5">Liver stiffness &amp; fat on mini+ 430</text>

  <circle cx="132" cy="631" r="24" fill="#29483D"/>
  <text x="132" y="639" text-anchor="middle" fill="#E6B982" font-family="Georgia, serif" font-size="24">?</text>
  <text x="176" y="625" fill="#1D342C" font-family="Georgia, serif" font-size="26">Fast Direct Guidance</text>
  <text x="176" y="655" fill="#464A45" font-family="Arial, Helvetica, sans-serif" font-size="16.5">Call or WhatsApp +91 84276 43831</text>

  <!-- Right bottom device pedestal -->
  <rect x="646" y="522" width="470" height="270" rx="28" fill="#172B24" stroke="#E6B982" stroke-opacity="0.34" stroke-width="1.5"/>
  <text x="881" y="756" text-anchor="middle" fill="#C9D4C0" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="600" letter-spacing="2">TRICITY FIBROSCAN DIAGNOSTIC</text>

  <!-- Bottom tagline -->
  <text x="76" y="764" fill="#E9E2D5" fill-opacity="0.72" font-family="Arial, Helvetica, sans-serif" font-size="16" letter-spacing="0.6">Ground Floor, near Khullar Dental, Phase 11, Mohali</text>
</svg>
`;

const faqWebp = await sharp(Buffer.from(faqSvg))
  .composite([
    { input: liverPlate, left: 716, top: 185 },
    { input: deviceThumb, left: 752, top: 546 },
  ])
  .webp({ quality: 90 })
  .toBuffer();

await fs.writeFile(path.join(outDir, 'faq-visual.webp'), faqWebp);
await fs.writeFile(path.join(scratch, 'faq-visual.webp'), faqWebp);

// 2. Slide 2 — Cleanly framed real probe examination photo from 9.31.27 PM (1).jpeg
const slide2Photo = await sharp(path.join(rawDir, 'WhatsApp Image 2026-12-23 at 9.31.27 PM (1).jpeg'))
  .resize(560, 748, { fit: 'cover', position: 'center' })
  .composite([
    {
      input: Buffer.from(`<svg width="560" height="748"><rect width="560" height="748" rx="34" fill="white"/></svg>`),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

const slide2Frame = Buffer.from(`
  <svg width="640" height="820" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="s2" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="0" dy="22" stdDeviation="24" flood-color="#091511" flood-opacity="0.52"/>
      </filter>
    </defs>
    <g filter="url(#s2)">
      <rect x="40" y="36" width="560" height="748" rx="34" fill="#1D342C"/>
    </g>
    <rect x="34" y="30" width="572" height="760" rx="38" fill="none" stroke="#E6B982" stroke-opacity="0.58" stroke-width="2"/>
  </svg>
`);

const slide2Out = await sharp({
  create: { width: 640, height: 820, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite([
    { input: slide2Frame },
    { input: slide2Photo, left: 40, top: 36 },
  ])
  .webp({ quality: 90, alphaQuality: 95 })
  .toBuffer();

await fs.writeFile(path.join(outDir, 'slide-2-exam.webp'), slide2Out);

// 3. Slide 3 — Tight, clean framing of real Mohali FibroScan trolley + echosens screen + orange M probe
const slide3Photo = await sharp(path.join(rawDir, 'WhatsApp Image 2026-12-23 at 9.31.25 PM.jpeg'))
  .extract({ left: 455, top: 245, width: 520, height: 470 })
  .gamma(1.08)
  .modulate({ brightness: 0.94, saturation: 1.08 })
  .linear(1.06, -12)
  .resize(760, 624, { fit: 'cover' })
  .composite([
    {
      input: Buffer.from(`<svg width="760" height="624"><rect width="760" height="624" rx="34" fill="white"/></svg>`),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

const slide3Frame = Buffer.from(`
  <svg width="840" height="700" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="s3" x="-12%" y="-12%" width="124%" height="128%">
        <feDropShadow dx="0" dy="22" stdDeviation="24" flood-color="#1D342C" flood-opacity="0.34"/>
      </filter>
    </defs>
    <g filter="url(#s3)">
      <rect x="40" y="38" width="760" height="624" rx="34" fill="#29483D"/>
    </g>
    <rect x="34" y="32" width="772" height="636" rx="38" fill="none" stroke="#29483D" stroke-opacity="0.28" stroke-width="2"/>
  </svg>
`);

const slide3Out = await sharp({
  create: { width: 840, height: 700, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
})
  .composite([
    { input: slide3Frame },
    { input: slide3Photo, left: 40, top: 38 },
  ])
  .webp({ quality: 90, alphaQuality: 95 })
  .toBuffer();

await fs.writeFile(path.join(outDir, 'slide-3-suite.webp'), slide3Out);
await fs.writeFile(path.join(scratch, 'slide-3-suite.webp'), slide3Out);

console.log('Generated faq-visual.webp, slide-2-exam.webp, slide-3-suite.webp');
