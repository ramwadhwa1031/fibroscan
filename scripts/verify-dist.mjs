import fs from 'node:fs';
import path from 'node:path';

const dist = path.join(process.cwd(), 'dist');
const basePrefix = (process.env.VERIFY_BASE || '').replace(/\/+$/, '');

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function stripBase(url) {
  if (!basePrefix) return url;
  if (url === basePrefix) return '/';
  if (url.startsWith(`${basePrefix}/`)) return url.slice(basePrefix.length) || '/';
  return url;
}

const files = walk(dist);
const titles = new Map();
const descs = new Map();
const h1s = new Map();
const broken = [];
const leakedClaims = [];

for (const f of files) {
  const rel = path.relative(dist, f).replace(/\\/g, '/');
  const html = fs.readFileSync(f, 'utf8');
  const t = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
  const d = (html.match(/<meta name="description" content="([^"]+)"/) || [])[1] || '';
  const h = (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]?.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim() || '';

  if (titles.has(t)) console.log('DUP TITLE:', rel, '==', titles.get(t), t);
  else titles.set(t, rel);

  if (descs.has(d)) console.log('DUP DESC:', rel, '==', descs.get(d));
  else descs.set(d, rel);

  if (h1s.has(h)) console.log('DUP H1:', rel, '==', h1s.get(h), h);
  else h1s.set(h, rel);

  if (!t || !d || !h) console.log('MISSING SEO:', rel, { t: Boolean(t), d: Boolean(d), h: Boolean(h) });

  // Flag accidental US insurance statements outside disclaimer
  if (rel !== 'medical-disclaimer/index.html' && rel !== 'index.html') {
    if (/\b(Medicare|Medicaid)\b/i.test(html)) {
      leakedClaims.push(rel);
    }
  }

  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]+)"/g)) {
    const rawUrl = m[1];
    if (rawUrl.startsWith('//')) continue;
    if (basePrefix && !rawUrl.startsWith(`${basePrefix}/`) && rawUrl !== basePrefix) {
      broken.push(`${rel} [missing basePrefix] -> ${rawUrl}`);
      continue;
    }
    const url = stripBase(rawUrl);
    const c1 = path.join(dist, url);
    const c2 = path.join(dist, url, 'index.html');
    if (!fs.existsSync(c1) && !fs.existsSync(c2)) {
      broken.push(`${rel} -> ${rawUrl}`);
    }
  }

  for (const m of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) {
      const rawUrl = part.trim().split(' ')[0];
      if (!rawUrl.startsWith('/')) continue;
      if (basePrefix && !rawUrl.startsWith(`${basePrefix}/`)) {
        broken.push(`${rel} [srcset missing basePrefix] -> ${rawUrl}`);
        continue;
      }
      const url = stripBase(rawUrl);
      if (!fs.existsSync(path.join(dist, url))) {
        broken.push(`${rel} [srcset] -> ${rawUrl}`);
      }
    }
  }
}

console.log(`Audited ${files.length} HTML pages (basePrefix="${basePrefix || '/'}")`);
console.log(`Unique titles: ${titles.size} | Unique descriptions: ${descs.size} | Unique H1s: ${h1s.size}`);

for (const c of ['sitemap-index.xml', 'sitemap-0.xml', 'robots.txt', 'favicon.svg', 'apple-touch-icon.png', 'images/generated/og-share.jpg']) {
  const exists = fs.existsSync(path.join(dist, c));
  console.log(`  ${exists ? 'OK' : 'MISSING'}: ${c}`);
  if (!exists) broken.push(`missing ${c}`);
}

console.log(`Leaked Medicare/Medicaid mentions (non-disclaimer): ${leakedClaims.length}`, leakedClaims);
console.log(`Broken internal links / assets: ${broken.length}`);
if (broken.length > 0) {
  console.log(broken.slice(0, 25).join('\n'));
  process.exit(1);
}
