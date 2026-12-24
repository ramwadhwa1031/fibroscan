import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const ARTIFACT_DIR = 'C:\\Users\\DELL\\.gemini\\antigravity\\brain\\951f787c-c7da-49a4-ad78-208adfc73474';
const RAW_DIR = path.join(ROOT, 'images');
const PUBLIC_IMG = path.join(ROOT, 'public', 'images');

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function latestFile(dir, prefix) {
  try {
    const entries = await fs.readdir(dir);
    const matches = entries.filter((name) => name.startsWith(prefix) && /\.(jpg|jpeg|png|webp)$/i.test(name));
    if (!matches.length) return null;
    matches.sort();
    return path.join(dir, matches[matches.length - 1]);
  } catch {
    return null;
  }
}

async function exportResponsive({ input, outDir, slug, widths, extract, cropAspect }) {
  await ensureDir(outDir);
  let base = sharp(input).rotate();
  if (extract) {
    base = base.extract(extract);
  }
  const meta = await base.metadata();
  let width = extract ? extract.width : meta.width || 1200;
  let height = extract ? extract.height : meta.height || 800;

  if (cropAspect) {
    const targetRatio = cropAspect;
    const currentRatio = width / height;
    if (currentRatio > targetRatio) {
      const nextW = Math.round(height * targetRatio);
      const left = Math.round((width - nextW) / 2);
      base = base.extract({ left, top: 0, width: nextW, height });
      width = nextW;
    } else if (currentRatio < targetRatio) {
      const nextH = Math.round(width / targetRatio);
      const top = Math.round((height - nextH) / 2);
      base = base.extract({ left: 0, top, width, height: nextH });
      height = nextH;
    }
  }

  const buffer = await base.toBuffer();
  const actualWidths = Array.from(
    new Set(widths.filter((w) => w <= width).concat([width])),
  ).sort((a, b) => a - b);

  if (actualWidths.length === 0) actualWidths.push(width);

  for (const w of actualWidths) {
    const avifPath = path.join(outDir, `${slug}-${w}.avif`);
    const webpPath = path.join(outDir, `${slug}-${w}.webp`);
    await sharp(buffer).resize({ width: w, withoutEnlargement: true }).avif({ quality: 62, effort: 4 }).toFile(avifPath);
    await sharp(buffer).resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toFile(webpPath);
  }

  const relDir = path.relative(path.join(ROOT, 'public'), outDir).replace(/\\/g, '/');
  return {
    basePath: `/${relDir}/${slug}`,
    widths: actualWidths,
    width,
    height,
  };
}

async function main() {
  const equipDir = path.join(PUBLIC_IMG, 'equipment');
  const galleryDir = path.join(PUBLIC_IMG, 'gallery');
  const illusDir = path.join(PUBLIC_IMG, 'illustrations');
  const origDir = path.join(PUBLIC_IMG, 'original');
  const genDir = path.join(PUBLIC_IMG, 'generated');

  await Promise.all([equipDir, galleryDir, illusDir, origDir, genDir].map(ensureDir));

  // Copy authentic originals safely with clean web-friendly filenames
  const origCopies = [
    ['WhatsApp Image 2026-12-23 at 9.31.26 PM.jpeg', 'fibroscan-mini-plus-centre.jpg'],
    ['WhatsApp Image 2026-12-23 at 9.31.25 PM.jpeg', 'fibroscan-suite-centre.jpg'],
    ['WhatsApp Image 2026-12-23 at 9.31.27 PM (2).jpeg', 'echosens-mini-430-brochure.jpg'],
    ['WhatsApp Image 2026-12-23 at 9.31.27 PM (1).jpeg', 'fibroscan-mini-exam-ref.jpg'],
    ['WhatsApp Image 2026-12-23 at 9.31.28 PM.jpeg', 'fibroscan-supine-ref.jpg'],
    ['WhatsApp Image 2026-12-23 at 9.31.24 PM.jpeg', 'fibroscan-conditions-ref.jpg'],
    ['WhatsApp Image 2026-12-23 at 9.31.27 PM.jpeg', 'fibroscan-definition-ref.jpg'],
  ];
  for (const [srcName, dstName] of origCopies) {
    await fs.copyFile(path.join(RAW_DIR, srcName), path.join(origDir, dstName));
  }

  // Locate generated editorial artworks
  const liverHero = (await latestFile(ARTIFACT_DIR, 'liver_hero_editorial')) || '';
  const liverAnatomy = (await latestFile(ARTIFACT_DIR, 'liver_anatomy_overview')) || '';
  const fibrosisTissue = (await latestFile(ARTIFACT_DIR, 'liver_fibrosis_progression')) || '';
  const fattyLiver = (await latestFile(ARTIFACT_DIR, 'fatty_liver_steatosis')) || '';
  const conceptWave = (await latestFile(ARTIFACT_DIR, 'fibroscan_concept_wave')) || '';
  const procRoom = (await latestFile(ARTIFACT_DIR, 'boutique_consultation_room')) || '';
  const procPrep = (await latestFile(ARTIFACT_DIR, 'minimalist_editorial_still_life')) || '';
  const procWave = (await latestFile(ARTIFACT_DIR, 'travertine_water_ripples')) || '';
  const procResults = (await latestFile(ARTIFACT_DIR, 'fibroscan_luxury_folio')) || '';
  const ogBackdrop = (await latestFile(ARTIFACT_DIR, 'fibroscan_luxury_hero_bg')) || '';

  const manifest = {};

  // Authentic centre photos — rectangular framing ONLY (no AI alteration of machine!)
  // Tight clean crop around the FibroScan mini+ display, orange probe & stainless trolley rim
  manifest['centre-unit-closeup'] = await exportResponsive({
    input: path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.26 PM.jpeg'),
    outDir: equipDir,
    slug: 'fibroscan-mini-plus-closeup',
    widths: [480, 615],
    extract: { left: 405, top: 32, width: 615, height: 425 },
  });

  manifest['centre-unit-full'] = await exportResponsive({
    input: path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.26 PM.jpeg'),
    outDir: equipDir,
    slug: 'fibroscan-mini-plus-full',
    widths: [480, 800, 1280, 1600],
  });

  manifest['centre-room-full'] = await exportResponsive({
    input: path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.25 PM.jpeg'),
    outDir: equipDir,
    slug: 'fibroscan-suite-full',
    widths: [480, 800, 1200, 1600],
  });

  // Supplied manufacturer / educational references
  manifest['ref-mini-exam'] = await exportResponsive({
    input: path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.27 PM (1).jpeg'),
    outDir: galleryDir,
    slug: 'ref-mini-exam',
    widths: [480, 768],
  });

  manifest['ref-brochure'] = await exportResponsive({
    input: path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.27 PM (2).jpeg'),
    outDir: galleryDir,
    slug: 'ref-brochure',
    widths: [480, 800, 1034],
  });

  manifest['ref-supine-exam'] = await exportResponsive({
    input: path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.28 PM.jpeg'),
    outDir: galleryDir,
    slug: 'ref-supine-exam',
    widths: [480, 768],
  });

  manifest['ref-conditions-graphic'] = await exportResponsive({
    input: path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.24 PM.jpeg'),
    outDir: galleryDir,
    slug: 'ref-conditions-graphic',
    widths: [480, 800, 1000],
  });

  manifest['ref-quote-graphic'] = await exportResponsive({
    input: path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.27 PM.jpeg'),
    outDir: galleryDir,
    slug: 'ref-quote-graphic',
    widths: [480, 800, 1200],
  });

  // AI editorial supporting artworks
  manifest['liver-hero'] = await exportResponsive({
    input: liverHero,
    outDir: illusDir,
    slug: 'liver-hero-editorial',
    widths: [480, 760, 1024],
  });

  manifest['liver-anatomy'] = await exportResponsive({
    input: liverAnatomy,
    outDir: illusDir,
    slug: 'liver-anatomy-overview',
    widths: [480, 800, 1200],
  });

  manifest['fibrosis-tissue'] = await exportResponsive({
    input: fibrosisTissue,
    outDir: illusDir,
    slug: 'liver-fibrosis-progression',
    widths: [480, 800, 1280],
  });

  manifest['fatty-liver'] = await exportResponsive({
    input: fattyLiver,
    outDir: illusDir,
    slug: 'fatty-liver-steatosis',
    widths: [480, 800, 1280],
  });

  manifest['concept-wave'] = await exportResponsive({
    input: conceptWave,
    outDir: illusDir,
    slug: 'fibroscan-concept-wave',
    widths: [480, 800, 1200],
  });

  manifest['proc-room'] = await exportResponsive({
    input: procRoom,
    outDir: illusDir,
    slug: 'procedure-02-positioning',
    widths: [480, 800, 1200],
  });

  // Fallbacks use generated editorial artworks gracefully if optional generation was rate-limited
  manifest['proc-prep'] = await exportResponsive({
    input: procPrep || liverHero,
    outDir: illusDir,
    slug: 'procedure-01-prep',
    widths: [480, 800, 1024],
    cropAspect: 4 / 3,
  });

  manifest['proc-exam'] = await exportResponsive({
    input: procWave || conceptWave,
    outDir: illusDir,
    slug: 'procedure-03-examination',
    widths: [480, 800, 1200],
    cropAspect: 4 / 3,
  });

  manifest['proc-results'] = await exportResponsive({
    input: procResults || fibrosisTissue,
    outDir: illusDir,
    slug: 'procedure-04-results',
    widths: [480, 800, 1200],
    cropAspect: 4 / 3,
  });

  // Full-bleed Venetian botanical green + ivory arch background for parallax sections
  if (ogBackdrop) {
    manifest['arch-botanical-bg'] = await exportResponsive({
      input: ogBackdrop,
      outDir: illusDir,
      slug: 'arch-botanical-bg',
      widths: [640, 1024, 1344],
    });
  }

  // Hero Slider Slide 1 — REAL FibroScan mini+ hardware pixels (zero AI alteration)
  // framed onto a luxury Venetian botanical green + ivory arch architectural stage
  const realMiniBuf = await sharp(path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.26 PM.jpeg'))
    .rotate()
    .extract({ left: 405, top: 32, width: 615, height: 425 })
    .resize(740, 512, { fit: 'cover' })
    .composite([
      {
        input: Buffer.from(
          `<svg width="740" height="512"><rect width="740" height="512" rx="30" fill="white"/></svg>`,
        ),
        blend: 'dest-in',
      },
    ])
    .png()
    .toBuffer();

  const stageShadow = Buffer.from(`
    <svg width="1280" height="840" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="blurShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
        <linearGradient id="stageScrim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1A2F27" stop-opacity="0.72"/>
          <stop offset="55%" stop-color="#29483D" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#E9E2D5" stop-opacity="0.16"/>
        </linearGradient>
      </defs>
      <rect width="1280" height="840" fill="url(#stageScrim)"/>
      <circle cx="960" cy="420" r="350" fill="none" stroke="#E9E2D5" stroke-opacity="0.16" stroke-width="1.5"/>
      <circle cx="640" cy="420" r="420" fill="none" stroke="#D69A58" stroke-opacity="0.22" stroke-width="1"/>
      <rect x="270" y="182" width="740" height="512" rx="34" fill="#101E19" fill-opacity="0.58" filter="url(#blurShadow)"/>
      <rect x="262" y="156" width="756" height="528" rx="36" fill="none" stroke="#E6BC8A" stroke-opacity="0.55" stroke-width="2"/>
    </svg>
  `);

  const heroMiniStagePath = path.join(genDir, 'hero-mini-stage-src.png');
  const stageBase = ogBackdrop
    ? sharp(ogBackdrop).resize(1280, 840, { fit: 'cover' })
    : sharp({
        create: { width: 1280, height: 840, channels: 4, background: { r: 41, g: 72, b: 61, alpha: 1 } },
      });

  await stageBase
    .composite([
      { input: stageShadow },
      { input: realMiniBuf, left: 270, top: 164 },
    ])
    .png()
    .toFile(heroMiniStagePath);

  manifest['hero-slide-mini-stage'] = await exportResponsive({
    input: heroMiniStagePath,
    outDir: equipDir,
    slug: 'hero-mini-stage',
    widths: [640, 960, 1280],
  });

  // Hero Slider Slide 4 — Warmly color-graded editorial variant of the real Mohali suite photo
  const suiteGradedPath = path.join(genDir, 'hero-suite-graded-src.jpg');
  await sharp(path.join(RAW_DIR, 'WhatsApp Image 2026-12-23 at 9.31.25 PM.jpeg'))
    .rotate()
    .extract({ left: 180, top: 160, width: 1120, height: 840 })
    .modulate({ brightness: 1.03, saturation: 0.88 })
    .linear(1.06, -6)
    .jpeg({ quality: 90 })
    .toFile(suiteGradedPath);

  manifest['hero-slide-room-grade'] = await exportResponsive({
    input: suiteGradedPath,
    outDir: equipDir,
    slug: 'hero-suite-graded',
    widths: [640, 960, 1120],
  });

  // Compose luxury 1200x630 Open Graph social sharing image via Sharp + SVG typography
  const ogSvgOverlay = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="leftScrim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#1D342C" stop-opacity="0.88"/>
          <stop offset="56%" stop-color="#29483D" stop-opacity="0.62"/>
          <stop offset="100%" stop-color="#29483D" stop-opacity="0.18"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="${ogBackdrop ? 'url(#leftScrim)' : '#29483D'}"/>
      <line x1="74" y1="158" x2="112" y2="158" stroke="#D69A58" stroke-width="2.5"/>
      <text x="128" y="164" fill="#E6BC8A" font-family="Arial, sans-serif" font-size="14" font-weight="600" letter-spacing="4">MOHALI · PUNJAB</text>
      <text x="74" y="254" fill="#F2EFE8" font-family="Georgia, serif" font-size="60" font-weight="400">Your Liver Health</text>
      <text x="74" y="324" fill="#F2EFE8" font-family="Georgia, serif" font-size="60" font-weight="400">Deserves a Closer</text>
      <text x="74" y="394" fill="#E6BC8A" font-family="Georgia, serif" font-size="60" font-style="italic">Look.</text>
      <text x="74" y="472" fill="#E9E2D5" fill-opacity="0.92" font-family="Arial, sans-serif" font-size="20">Tricity Fibroscan Diagnostic · Non-invasive liver assessment</text>
      <text x="74" y="514" fill="#E6BC8A" font-family="Arial, sans-serif" font-size="22" font-weight="600">+91 84276 43831  ·  fibroscaninmohali.in</text>
    </svg>
  `);

  const ogLiverBuf = await sharp(liverHero)
    .resize(390, 390, { fit: 'cover' })
    .composite([
      {
        input: Buffer.from(
          `<svg width="390" height="390"><rect width="390" height="390" rx="44" fill="white"/></svg>`,
        ),
        blend: 'dest-in',
      },
    ])
    .png()
    .toBuffer();

  const ogLiverFrame = Buffer.from(
    `<svg width="406" height="406"><rect x="2" y="2" width="402" height="402" rx="48" fill="none" stroke="#E9E2D5" stroke-opacity="0.45" stroke-width="2"/></svg>`,
  );

  const ogBase = ogBackdrop
    ? sharp(ogBackdrop).resize(1200, 630, { fit: 'cover' })
    : sharp({
        create: { width: 1200, height: 630, channels: 4, background: { r: 41, g: 72, b: 61, alpha: 1 } },
      });

  await ogBase
    .composite([
      { input: ogSvgOverlay },
      { input: ogLiverBuf, left: 738, top: 120 },
      { input: ogLiverFrame, left: 730, top: 112 },
    ])
    .jpeg({ quality: 90 })
    .toFile(path.join(genDir, 'og-share.jpg'));

  // Apple touch icon (180x180 PNG) from favicon SVG
  const faviconSvg = await fs.readFile(path.join(ROOT, 'public', 'favicon.svg'));
  await sharp(faviconSvg).resize(180, 180).png().toFile(path.join(ROOT, 'public', 'apple-touch-icon.png'));

  // Write typed image manifest
  const manifestContent = `// Auto-generated by scripts/prepare-images.mjs — do not edit manually.
export interface ImageAssetMeta {
  basePath: string;
  widths: number[];
  width: number;
  height: number;
}

export const IMAGE_MANIFEST = ${JSON.stringify(manifest, null, 2)} as const satisfies Record<string, ImageAssetMeta>;

export type ImageKey = keyof typeof IMAGE_MANIFEST;
`;
  await fs.writeFile(path.join(ROOT, 'src', 'data', 'image-manifest.ts'), manifestContent, 'utf8');
  console.log(`Prepared ${Object.keys(manifest).length} responsive image assets + OG share card + apple-touch-icon.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
