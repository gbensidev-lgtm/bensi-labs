import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const brandDir = path.join(root, "public", "brand");
const conceptsDir = path.join(brandDir, "concepts");
fs.mkdirSync(conceptsDir, { recursive: true });

const pathB =
  "M18 10h42c16 0 29 10 29 24 0 9-5 16-13 20 11 3 18 12 18 23 0 16-14 27-32 27H18V10zm22 16v18h18c6 0 11-3 11-9s-5-9-11-9H40zm0 32v20h22c8 0 14-4 14-10s-6-10-14-10H40z";

const iconB = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Bensi Labs">
  <defs>
    <linearGradient id="brand" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <path fill="url(#brand)" d="${pathB}"/>
</svg>`;

/** Favicon / app icon: amber B on near-black (no blue, no old geometric mark). */
const iconApp = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Bensi Labs">
  <defs>
    <linearGradient id="brand" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <rect width="100" height="100" rx="18" fill="#0F1115"/>
  <path fill="url(#brand)" d="${pathB}"/>
</svg>`;

const iconWhite = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Bensi Labs">
  <path fill="#EDEDED" d="${pathB}"/>
</svg>`;

const iconBlack = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Bensi Labs">
  <path fill="#0F1115" d="${pathB}"/>
</svg>`;

const abstract = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" role="img" aria-label="Bensi Labs abstract">
  <defs>
    <linearGradient id="brand" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <path fill="url(#brand)" d="M50 8 88 30v40L50 92 12 70V30L50 8zm0 14L24 36v28l26 15 26-15V36L50 22z"/>
  <circle cx="50" cy="50" r="12" fill="url(#brand)"/>
  <circle cx="50" cy="50" r="6" fill="#0F1115"/>
</svg>`;

const wordmark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 120" role="img" aria-label="Bensi Labs">
  <defs>
    <linearGradient id="brand" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <text x="20" y="72" font-family="Arial Black, Arial, sans-serif" font-size="56" font-weight="800" letter-spacing="4" fill="#0F1115">BENSI</text>
  <text x="250" y="72" font-family="Arial Black, Arial, sans-serif" font-size="56" font-weight="800" letter-spacing="4" fill="url(#brand)">LABS</text>
  <rect x="20" y="88" width="120" height="6" rx="3" fill="url(#brand)"/>
</svg>`;

const horizontal = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 100" role="img" aria-label="Bensi Labs">
  <defs>
    <linearGradient id="brand" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <g transform="translate(4,5) scale(0.9)">
    <path fill="url(#brand)" d="${pathB}"/>
  </g>
  <text x="118" y="42" font-family="Arial Black, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="6" fill="#EDEDED">BENSI</text>
  <text x="118" y="78" font-family="Arial, sans-serif" font-size="20" font-weight="600" letter-spacing="10" fill="url(#brand)">LABS</text>
</svg>`;

const vertical = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 300" role="img" aria-label="Bensi Labs">
  <defs>
    <linearGradient id="brand" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
  </defs>
  <g transform="translate(90,24) scale(1)">
    <path fill="url(#brand)" d="${pathB}"/>
  </g>
  <text x="140" y="170" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-size="34" font-weight="800" letter-spacing="6" fill="#EDEDED">BENSI</text>
  <text x="140" y="210" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" font-weight="600" letter-spacing="10" fill="url(#brand)">LABS</text>
  <text x="140" y="248" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="500" letter-spacing="2" fill="#9CA3AF">AI PRODUCT ENGINEER</text>
</svg>`;

const horizontalWhite = horizontal
  .replace('fill="#EDEDED"', 'fill="#FFFFFF"')
  .replaceAll("url(#brand)", "#FFFFFF")
  .replace(/<defs>[\s\S]*?<\/defs>/, "");

const horizontalBlack = horizontal
  .replace('fill="#EDEDED"', 'fill="#0F1115"')
  .replaceAll("url(#brand)", "#0F1115")
  .replace(/<defs>[\s\S]*?<\/defs>/, "");

function writeSvg(rel, contents) {
  fs.writeFileSync(path.join(root, rel), contents);
  console.log("wrote", rel);
}

async function toRaster(rel, svg, { width, height }) {
  await sharp(Buffer.from(svg))
    .resize({ width, height, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(path.join(root, rel));
  console.log("wrote", rel);
}

async function toWebp(rel, svg, { width, height }) {
  await sharp(Buffer.from(svg))
    .resize({ width, height, fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .webp({ quality: 92 })
    .toFile(path.join(root, rel));
  console.log("wrote", rel);
}

async function toIco(rel, svg) {
  const png32 = await sharp(Buffer.from(svg))
    .resize({ width: 32, height: 32, fit: "contain", background: { r: 15, g: 17, b: 21, alpha: 1 } })
    .png()
    .toBuffer();
  // Minimal ICO: header + one 32x32 PNG image entry (PNG-in-ICO)
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(1, 4);
  const entry = Buffer.alloc(16);
  entry.writeUInt8(32, 0);
  entry.writeUInt8(32, 1);
  entry.writeUInt8(0, 2);
  entry.writeUInt8(0, 3);
  entry.writeUInt16LE(1, 4);
  entry.writeUInt16LE(32, 6);
  entry.writeUInt32LE(png32.length, 8);
  entry.writeUInt32LE(22, 12);
  fs.writeFileSync(path.join(root, rel), Buffer.concat([header, entry, png32]));
  console.log("wrote", rel);
}

writeSvg("public/brand/concepts/01-monogram-b.svg", iconB);
writeSvg("public/brand/concepts/02-abstract.svg", abstract);
writeSvg("public/brand/concepts/03-wordmark.svg", wordmark);

writeSvg("public/brand/logo-icon.svg", iconB);
writeSvg("public/brand/logo-icon-white.svg", iconWhite);
writeSvg("public/brand/logo-icon-black.svg", iconBlack);
writeSvg("public/brand/logo-horizontal.svg", horizontal);
writeSvg("public/brand/logo-horizontal-white.svg", horizontalWhite);
writeSvg("public/brand/logo-horizontal-black.svg", horizontalBlack);
writeSvg("public/brand/logo-vertical.svg", vertical);
writeSvg("public/brand/favicon.svg", iconApp);

await toWebp("public/brand/logo-icon.webp", iconB, { width: 512, height: 512 });
await toRaster("public/brand/logo-icon.png", iconB, { width: 512, height: 512 });
await toRaster("public/brand/logo-icon-email.png", iconB, { width: 156, height: 156 });
await toRaster("public/brand/favicon.png", iconApp, { width: 32, height: 32 });
await toRaster("public/brand/apple-touch-icon.png", iconApp, { width: 180, height: 180 });
await toWebp("public/brand/logo.webp", horizontal, { width: 640, height: 152 });
await toRaster("public/brand/concepts/01-monogram-b.png", iconB, { width: 512, height: 512 });
await toRaster("public/brand/concepts/02-abstract.png", abstract, { width: 512, height: 512 });
await toRaster("public/brand/concepts/03-wordmark.png", wordmark, { width: 800, height: 185 });

// Replace Next.js app icons (were still Brand Kit v2 white+blue)
await toRaster("src/app/icon.png", iconApp, { width: 512, height: 512 });
await toRaster("src/app/apple-icon.png", iconApp, { width: 180, height: 180 });
await toIco("src/app/favicon.ico", iconApp);
await toIco("public/favicon.ico", iconApp);

console.log("Brand v3 assets regenerated — amber only, app icons replaced.");
