import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const assets = [
  // Hero & Journey (16:9 -> 1600x900)
  { file: 'hero/hero-main.webp', w: 1600, h: 900, bg: '#2B251B', accent: '#8A6B42', grain: '#493822', title: 'Teak & Timber Architecture', sub: 'Illustrative Placeholder — Replace via Admin' },
  { file: 'hero/stage-1-forest.webp', w: 1600, h: 900, bg: '#263024', accent: '#627254', grain: '#1A2218', title: 'Stage 01 · Origin of Wood', sub: 'Illustrative Placeholder' },
  { file: 'hero/stage-2-logs.webp', w: 1600, h: 900, bg: '#3B2F22', accent: '#9B7A50', grain: '#2A2016', title: 'Stage 02 · Round Timber Logs', sub: 'Illustrative Placeholder' },
  { file: 'hero/stage-3-transport.webp', w: 1600, h: 900, bg: '#342E26', accent: '#878472', grain: '#231E18', title: 'Stage 03 · Log Transportation', sub: 'Illustrative Placeholder' },
  { file: 'hero/stage-4-sawmill.webp', w: 1600, h: 900, bg: '#423626', accent: '#B48E5C', grain: '#2D2419', title: 'Stage 04 · Debarking & Cutting', sub: 'Illustrative Placeholder' },
  { file: 'hero/stage-5-seasoning.webp', w: 1600, h: 900, bg: '#4A3E2D', accent: '#C1BCAC', grain: '#342B1E', title: 'Stage 05 · Drying & Seasoning', sub: 'Illustrative Placeholder' },
  { file: 'hero/stage-6-finishing.webp', w: 1600, h: 900, bg: '#57442B', accent: '#C89D66', grain: '#3D2E1B', title: 'Stage 06 · Processing & Finishing', sub: 'Illustrative Placeholder' },
  { file: 'hero/stage-7-storage.webp', w: 1600, h: 900, bg: '#2E2B25', accent: '#878472', grain: '#1E1B17', title: 'Stage 07 · Inspection & Storage', sub: 'Illustrative Placeholder' },
  { file: 'hero/stage-8-living.webp', w: 1600, h: 900, bg: '#3C3328', accent: '#C1BCAC', grain: '#29221A', title: 'Stage 08 · Wood in Everyday Life', sub: 'Illustrative Placeholder' },

  // Spaces (3:4 -> 900x1200)
  { file: 'spaces/doors-windows.webp', w: 900, h: 1200, bg: '#493826', accent: '#B88D58', grain: '#322518', title: 'Doors & Windows', sub: 'Illustrative Architectural Placeholder' },
  { file: 'spaces/sofa-dining.webp', w: 900, h: 1200, bg: '#534738', accent: '#C1BCAC', grain: '#3B3126', title: 'Sofa & Dining Table', sub: 'Illustrative Architectural Placeholder' },
  { file: 'spaces/stairs-swings.webp', w: 900, h: 1200, bg: '#3E3326', accent: '#A88254', grain: '#2A2117', title: 'Stairs & Swings', sub: 'Illustrative Architectural Placeholder' },
  { file: 'spaces/bedroom-wardrobes.webp', w: 900, h: 1200, bg: '#4A4336', accent: '#DCE0D9', grain: '#342F25', title: 'Bedroom & Wardrobes', sub: 'Illustrative Architectural Placeholder' },

  // Timber Species (1:1 -> 1000x1000) & Macro/Planks (16:9)
  { file: 'timber/teakwood-logs.webp', w: 1000, h: 1000, bg: '#6B4C2A', accent: '#C89A5B', grain: '#483118', title: 'Teakwood', sub: 'Illustrative Timber Sample' },
  { file: 'timber/silverwood-logs.webp', w: 1000, h: 1000, bg: '#9D937F', accent: '#DCE0D9', grain: '#776E5D', title: 'Silverwood', sub: 'Illustrative Timber Sample' },
  { file: 'timber/mahogany-logs.webp', w: 1000, h: 1000, bg: '#5C2C21', accent: '#A65642', grain: '#3D1A12', title: 'Mahogany', sub: 'Illustrative Timber Sample' },
  { file: 'timber/pine-logs.webp', w: 1000, h: 1000, bg: '#B49A72', accent: '#E4D5BA', grain: '#8A7350', title: 'Pinewood', sub: 'Illustrative Timber Sample' },
  { file: 'timber/neem-logs.webp', w: 1000, h: 1000, bg: '#73482E', accent: '#BC7C54', grain: '#4D2E1B', title: 'Neemwood', sub: 'Illustrative Timber Sample' },
  { file: 'timber/honne-logs.webp', w: 1000, h: 1000, bg: '#663B24', accent: '#B06C45', grain: '#422414', title: 'Honnewood', sub: 'Illustrative Timber Sample' },
  { file: 'timber/nandi-logs.webp', w: 1000, h: 1000, bg: '#5E4936', accent: '#9B7D61', grain: '#3F2F21', title: 'Nandiwood', sub: 'Illustrative Timber Sample' },
  { file: 'timber/mathi-logs.webp', w: 1000, h: 1000, bg: '#3E2E24', accent: '#7D614E', grain: '#261B14', title: 'Mathiwood', sub: 'Illustrative Timber Sample' },
  { file: 'timber/teak-grain-macro.webp', w: 1600, h: 900, bg: '#5E4224', accent: '#BA8B4E', grain: '#3D2913', title: 'Teak Grain Macro Texture', sub: 'Illustrative Grain Sample' },
  { file: 'timber/planks-stack.webp', w: 1600, h: 900, bg: '#57432B', accent: '#C1BCAC', grain: '#3A2B1A', title: 'Sawn Timber Planks', sub: 'Illustrative Planks Placeholder' },

  // Construction & Plywood
  { file: 'construction/shuttering-sheets.webp', w: 1000, h: 1000, bg: '#2B241E', accent: '#6B5846', grain: '#1A1511', title: 'Shuttering Sheets', sub: 'Illustrative Product Placeholder' },
  { file: 'construction/construction-jack.webp', w: 1000, h: 1000, bg: '#383834', accent: '#878472', grain: '#222220', title: 'Construction Jack', sub: 'Illustrative Product Placeholder' },
  { file: 'construction/aero-span.webp', w: 1000, h: 1000, bg: '#323532', accent: '#9A9B8E', grain: '#1F211F', title: 'Aero Span', sub: 'Illustrative Product Placeholder' },
  { file: 'construction/h-frame-scaffolding.webp', w: 1000, h: 1000, bg: '#2F312E', accent: '#878472', grain: '#1C1D1B', title: 'H Frame Scaffolding', sub: 'Illustrative Product Placeholder' },
  { file: 'construction/c-clamps.webp', w: 1000, h: 1000, bg: '#3B362E', accent: '#A69D8B', grain: '#24201B', title: 'C Clamps (Shikanja)', sub: 'Illustrative Product Placeholder' },
  { file: 'construction/shuttering-plywood.webp', w: 1600, h: 900, bg: '#352A21', accent: '#8C7058', grain: '#211913', title: '8x4 Shuttering Plywood', sub: 'Illustrative Product Placeholder' },
  { file: 'construction/readyboards.webp', w: 1600, h: 900, bg: '#5C4F3E', accent: '#C1BCAC', grain: '#3D3428', title: 'Readyboards (30 kg & 34 kg)', sub: 'Illustrative Product Placeholder' },

  // Editorial & Blog
  { file: 'editorial/about-sawmill.webp', w: 1600, h: 900, bg: '#332C22', accent: '#9E8561', grain: '#211C15', title: 'Mysuru Timber Craftsmanship', sub: 'Illustrative Sawmill Placeholder' },
  { file: 'editorial/contact-timber.webp', w: 900, h: 1200, bg: '#494331', accent: '#C1BCAC', grain: '#2E2A1E', title: 'Timber Material Library', sub: 'Illustrative Contact Placeholder' },
  { file: 'editorial/blog-choose-timber.webp', w: 1600, h: 900, bg: '#453A2B', accent: '#C1BCAC', grain: '#2B241A', title: 'Choosing the Right Timber', sub: 'Illustrative Article Cover' },
  { file: 'editorial/blog-teak-vs-others.webp', w: 1600, h: 900, bg: '#543B27', accent: '#C49A62', grain: '#382516', title: 'Teak vs. Other Woods', sub: 'Illustrative Article Cover' },
  { file: 'editorial/blog-care-furniture.webp', w: 1600, h: 900, bg: '#4D3F2E', accent: '#B89B74', grain: '#31271C', title: 'Caring for Wooden Furniture', sub: 'Illustrative Article Cover' },
];

function escXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildSvg({ w, h, bg, accent, grain, title, sub }) {
  const lines = [];
  const step = Math.max(18, Math.round(h / 42));
  for (let y = 0; y <= h; y += step) {
    const wave = Math.sin(y * 0.015) * 28;
    const wave2 = Math.cos(y * 0.008) * 18;
    lines.push(
      `<path d="M 0 ${y} Q ${w * 0.35} ${y + wave} ${w * 0.7} ${y - wave2} T ${w} ${y + wave * 0.5}" fill="none" stroke="${grain}" stroke-width="${(y % 3) + 1.2}" opacity="0.55" />`
    );
  }
  const cx = w * 0.82;
  const cy = h * 0.22;
  const rings = [40, 75, 115, 160, 210]
    .map((r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${accent}" stroke-width="1" opacity="0.16" />`)
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
    <defs>
      <radialGradient id="glow" cx="35%" cy="35%" r="75%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.28"/>
        <stop offset="100%" stop-color="${bg}" stop-opacity="1"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="${bg}" />
    <rect width="${w}" height="${h}" fill="url(#glow)" />
    ${lines.join('')}
    ${rings}
    <rect x="36" y="36" width="${w - 72}" height="${h - 72}" fill="none" stroke="${accent}" stroke-opacity="0.25" stroke-width="1" />
    <text x="64" y="${h - 92}" fill="#DCE0D9" fill-opacity="0.88" font-family="Georgia, serif" font-size="${Math.round(Math.min(w, h) * 0.042)}" letter-spacing="1">${escXml(title)}</text>
    <text x="64" y="${h - 60}" fill="#C1BCAC" fill-opacity="0.65" font-family="Arial, sans-serif" font-size="14" letter-spacing="3">${escXml(sub.toUpperCase())}</text>
  </svg>`;
}

async function main() {
  const outRoot = path.join(process.cwd(), 'public', 'media');
  for (const item of assets) {
    const outPath = path.join(outRoot, item.file);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const svg = buildSvg(item);
    await sharp(Buffer.from(svg))
      .webp({ quality: 86 })
      .toFile(outPath);
  }
  console.log(`Generated ${assets.length} illustrative placeholder assets in public/media/`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
