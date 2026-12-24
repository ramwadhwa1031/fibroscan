import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const outDir = path.join(root, 'public', 'images');
const scratch = 'C:\\Users\\DELL\\.gemini\\antigravity\\brain\\951f787c-c7da-49a4-ad78-208adfc73474\\scratch';

// Load authentic real assets to integrate honestly into the editorial visuals
const liverPlate = await sharp(path.join(outDir, 'liver-3d-plate.webp'))
  .resize(300, 212, { fit: 'contain' })
  .png()
  .toBuffer();

const deviceThumb = await sharp(path.join(outDir, 'device-cutout.webp'))
  .ensureAlpha()
  .resize({ width: 312 })
  .png()
  .toBuffer();

// 1. STAGE 01 — PREPARE (1200x900)
// Clean architectural medical preparation checklist plate — zero fake hours, zero spa filler
const prepSvg = `
<svg width="1200" height="900" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#D7E0CE"/>
      <stop offset="55%" stop-color="#E9E2D5"/>
      <stop offset="100%" stop-color="#DDD5C7"/>
    </linearGradient>
    <filter id="cardShadow" x="-10%" y="-10%" width="120%" height="125%">
      <feDropShadow dx="0" dy="18" stdDeviation="24" flood-color="#1D342C" flood-opacity="0.14"/>
    </filter>
    <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="36"/>
    </filter>
  </defs>

  <rect width="1200" height="900" fill="url(#bg1)"/>

  <!-- Subtle architectural curves & acoustic motif -->
  <circle cx="980" cy="210" r="240" fill="#29483D" fill-opacity="0.06" filter="url(#softGlow)"/>
  <circle cx="1010" cy="650" r="290" fill="none" stroke="#29483D" stroke-opacity="0.10" stroke-width="1.5"/>
  <circle cx="1010" cy="650" r="360" fill="none" stroke="#D69A58" stroke-opacity="0.22" stroke-width="1.2"/>
  <circle cx="1010" cy="650" r="430" fill="none" stroke="#29483D" stroke-opacity="0.06" stroke-width="1"/>

  <!-- Left header typography -->
  <line x1="78" y1="108" x2="112" y2="108" stroke="#D69A58" stroke-width="2.5"/>
  <text x="128" y="114" fill="#29483D" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" letter-spacing="3.5">BEFORE YOUR VISIT</text>
  <text x="78" y="182" fill="#1D342C" font-family="Georgia, serif" font-size="56" font-weight="400">FibroScan</text>
  <text x="78" y="242" fill="#29483D" font-family="Georgia, serif" font-size="56" font-style="italic">Preparation</text>

  <!-- 3 sleek horizontal medical checklist cards -->
  <g filter="url(#cardShadow)">
    <rect x="78" y="294" width="600" height="124" rx="22" fill="#F5F1E9" stroke="#29483D" stroke-opacity="0.12" stroke-width="1.5"/>
    <rect x="78" y="446" width="600" height="124" rx="22" fill="#F5F1E9" stroke="#29483D" stroke-opacity="0.12" stroke-width="1.5"/>
    <rect x="78" y="598" width="600" height="124" rx="22" fill="#F5F1E9" stroke="#29483D" stroke-opacity="0.12" stroke-width="1.5"/>
  </g>

  <!-- Card 1 icon: Fasting droplet/cup -->
  <circle cx="144" cy="356" r="32" fill="#29483D"/>
  <path d="M144 337 C137 348 132 355 132 362 A12 12 0 0 0 156 362 C156 355 151 348 144 337 Z" fill="none" stroke="#E6B982" stroke-width="2.6" stroke-linejoin="round"/>
  <text x="198" y="346" fill="#1D342C" font-family="Georgia, serif" font-size="28">Fasting Guidance</text>
  <text x="198" y="379" fill="#464A45" font-family="Arial, Helvetica, sans-serif" font-size="18">Follow the instructions shared when booking</text>

  <!-- Card 2 icon: Shirt / comfortable clothing -->
  <circle cx="144" cy="508" r="32" fill="#29483D"/>
  <path d="M132 496 L140 492 Q144 498 148 492 L156 496 L163 506 L156 511 L154 507 L154 524 L134 524 L134 507 L132 511 L125 506 Z" fill="none" stroke="#E6B982" stroke-width="2.3" stroke-linejoin="round"/>
  <text x="198" y="498" fill="#1D342C" font-family="Georgia, serif" font-size="28">Loose Clothing</text>
  <text x="198" y="531" fill="#464A45" font-family="Arial, Helvetica, sans-serif" font-size="18">Easy access to the right side of the rib cage</text>

  <!-- Card 3 icon: Lab report / prescription -->
  <circle cx="144" cy="660" r="32" fill="#29483D"/>
  <rect x="132" y="644" width="24" height="32" rx="4" fill="none" stroke="#E6B982" stroke-width="2.3"/>
  <line x1="138" y1="654" x2="150" y2="654" stroke="#E6B982" stroke-width="2" stroke-linecap="round"/>
  <line x1="138" y1="661" x2="150" y2="661" stroke="#E6B982" stroke-width="2" stroke-linecap="round"/>
  <line x1="138" y1="668" x2="146" y2="668" stroke="#E6B982" stroke-width="2" stroke-linecap="round"/>
  <text x="198" y="650" fill="#1D342C" font-family="Georgia, serif" font-size="28">Prior Reports</text>
  <text x="198" y="683" fill="#464A45" font-family="Arial, Helvetica, sans-serif" font-size="18">Carry liver blood tests or ultrasound if available</text>

  <!-- Right architectural botanical card holding real machine + liver icon -->
  <g filter="url(#cardShadow)">
    <rect x="738" y="150" width="386" height="572" rx="34" fill="#29483D"/>
  </g>
  <rect x="756" y="168" width="350" height="536" rx="26" fill="none" stroke="#E6B982" stroke-opacity="0.32" stroke-width="1.2"/>
  <circle cx="931" cy="360" r="130" fill="#D69A58" fill-opacity="0.12" filter="url(#softGlow)"/>

  <text x="931" y="246" text-anchor="middle" fill="#E6B982" font-family="Arial, Helvetica, sans-serif" font-size="14" font-weight="700" letter-spacing="3.5">NON-INVASIVE VISIT</text>
  <text x="931" y="558" text-anchor="middle" fill="#EFEAE0" font-family="Georgia, serif" font-size="30">No Needles</text>
  <text x="931" y="596" text-anchor="middle" fill="#EFEAE0" font-family="Georgia, serif" font-size="30">No Sedation</text>
  <line x1="876" y1="624" x2="986" y2="624" stroke="#D69A58" stroke-opacity="0.7" stroke-width="1.6"/>
  <text x="931" y="658" text-anchor="middle" fill="#C9D4C0" font-family="Arial, Helvetica, sans-serif" font-size="16" letter-spacing="1.2">FibroScan mini+ 430</text>
</svg>
`;

const prepPng = await sharp(Buffer.from(prepSvg))
  .composite([{ input: deviceThumb, left: 775, top: 286 }])
  .webp({ quality: 90 })
  .toBuffer();

await fs.writeFile(path.join(outDir, 'step-01-prepare.webp'), prepPng);
await fs.writeFile(path.join(scratch, 'step-01-prepare.webp'), prepPng);

// 2. STAGE 04 — RESULTS (1200x900)
// Crisp luxury clinical report layout preview — ZERO fake numbers, ZERO fake patient info
const resultsSvg = `
<svg width="1200" height="900" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg4" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#29483D"/>
      <stop offset="60%" stop-color="#1E362E"/>
      <stop offset="100%" stop-color="#29483D"/>
    </linearGradient>
    <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#29483D"/>
      <stop offset="55%" stop-color="#D69A58"/>
      <stop offset="100%" stop-color="#769072"/>
    </linearGradient>
    <filter id="sheetShadow" x="-12%" y="-12%" width="124%" height="128%">
      <feDropShadow dx="0" dy="26" stdDeviation="28" flood-color="#0E1C17" flood-opacity="0.45"/>
    </filter>
    <filter id="glow4" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="45"/>
    </filter>
  </defs>

  <rect width="1200" height="900" fill="url(#bg4)"/>
  <circle cx="220" cy="200" r="240" fill="#D69A58" fill-opacity="0.16" filter="url(#glow4)"/>
  <circle cx="1040" cy="700" r="260" fill="#C9D4C0" fill-opacity="0.16" filter="url(#glow4)"/>
  <circle cx="600" cy="450" r="460" fill="none" stroke="#E9E2D5" stroke-opacity="0.06" stroke-width="1.5"/>

  <!-- Left context header -->
  <line x1="74" y1="138" x2="108" y2="138" stroke="#E6B982" stroke-width="2.5"/>
  <text x="124" y="144" fill="#E6B982" font-family="Arial, Helvetica, sans-serif" font-size="15" font-weight="700" letter-spacing="3.5">CLINICAL DOCUMENTATION</text>
  <text x="74" y="218" fill="#EFEAE0" font-family="Georgia, serif" font-size="52">Results Ready</text>
  <text x="74" y="276" fill="#E6B982" font-family="Georgia, serif" font-size="52" font-style="italic">for Your Doctor</text>
  <text x="74" y="336" fill="#E9E2D5" fill-opacity="0.80" font-family="Arial, Helvetica, sans-serif" font-size="20">Clear measurements recorded to</text>
  <text x="74" y="366" fill="#E9E2D5" fill-opacity="0.80" font-family="Arial, Helvetica, sans-serif" font-size="20">support clinical interpretation and</text>
  <text x="74" y="396" fill="#E9E2D5" fill-opacity="0.80" font-family="Arial, Helvetica, sans-serif" font-size="20">ongoing follow-up care.</text>

  <!-- Floating clean editorial report sheet (NO fake numeric patient readings!) -->
  <g filter="url(#sheetShadow)">
    <rect x="520" y="92" width="600" height="716" rx="30" fill="#F2EDE4"/>
  </g>

  <!-- Report Header -->
  <rect x="520" y="92" width="600" height="128" rx="30" fill="#E9E2D5"/>
  <rect x="520" y="180" width="600" height="40" fill="#E9E2D5"/>
  <line x1="564" y1="220" x2="1076" y2="220" stroke="#29483D" stroke-opacity="0.18" stroke-width="1.5"/>
  <text x="566" y="148" fill="#29483D" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="3">TRICITY FIBROSCAN DIAGNOSTIC</text>
  <text x="566" y="188" fill="#1D342C" font-family="Georgia, serif" font-size="34">Assessment Summary</text>

  <!-- Metric Row 1: VCTE Stiffness -->
  <rect x="564" y="256" width="512" height="148" rx="20" fill="#FFFFFF" stroke="#29483D" stroke-opacity="0.10" stroke-width="1.5"/>
  <text x="594" y="298" fill="#B67B3A" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="2.5">VCTE · LIVER STIFFNESS</text>
  <text x="594" y="330" fill="#1D342C" font-family="Georgia, serif" font-size="26">Elasticity Profile (kPa)</text>
  <rect x="594" y="354" width="448" height="18" rx="9" fill="#E9E2D5"/>
  <rect x="594" y="354" width="448" height="18" rx="9" fill="url(#waveGrad)" opacity="0.72"/>
  <circle cx="718" cy="363" r="11" fill="#F2EDE4" stroke="#29483D" stroke-width="3"/>

  <!-- Metric Row 2: CAP Fat -->
  <rect x="564" y="428" width="512" height="148" rx="20" fill="#FFFFFF" stroke="#29483D" stroke-opacity="0.10" stroke-width="1.5"/>
  <text x="594" y="470" fill="#B67B3A" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" letter-spacing="2.5">CAP · STEATOSIS INDEX</text>
  <text x="594" y="502" fill="#1D342C" font-family="Georgia, serif" font-size="26">Liver Fat Profile (dB/m)</text>
  <!-- Soft schematic wave bars (no numeric fake data!) -->
  <path d="M594 544 Q648 518 702 536 T810 532 T918 524 T1042 534" fill="none" stroke="#29483D" stroke-width="3" stroke-linecap="round"/>
  <path d="M594 544 Q648 532 702 544 T810 540 T918 536 T1042 542" fill="none" stroke="#D69A58" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/>

  <!-- Footer review band inside report -->
  <rect x="564" y="608" width="512" height="156" rx="20" fill="#DCE3D5"/>
  <text x="594" y="654" fill="#1D342C" font-family="Georgia, serif" font-size="24">Physician Review</text>
  <line x1="594" y1="684" x2="964" y2="684" stroke="#29483D" stroke-opacity="0.22" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="594" y1="708" x2="884" y2="708" stroke="#29483D" stroke-opacity="0.16" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="594" y1="732" x2="812" y2="732" stroke="#29483D" stroke-opacity="0.14" stroke-width="2.5" stroke-linecap="round"/>
  <text x="594" y="754" fill="#29483D" font-family="Arial, Helvetica, sans-serif" font-size="11.5" font-weight="600" letter-spacing="1.4">ILLUSTRATIVE REPORT LAYOUT</text>
</svg>
`;

const resultsPng = await sharp(Buffer.from(resultsSvg))
  .composite([{ input: liverPlate, left: 106, top: 472 }])
  .webp({ quality: 90 })
  .toBuffer();

await fs.writeFile(path.join(outDir, 'step-04-results.webp'), resultsPng);
await fs.writeFile(path.join(scratch, 'step-04-results.webp'), resultsPng);

console.log('Generated step-01-prepare.webp & step-04-results.webp');
