export type Color = { name: string; hex: string };
export type Product = {
  slug: string; name: string; brand: string; category: Category; usage: string; price: number; was?: number;
  img?: string; art?: ArtKind; colors: Color[]; material: string; sole: string; foam: string; weight: number; // grams
  isNew?: boolean; best?: number; sizes: number[]; unavailable: number[]; desc: string; care: string; model3d?: boolean; focus?: string; drop?: boolean; rotation?: string; surface?: string;
};
export type Category = 'Sneakers' | 'Running' | 'Basketball' | 'Lifestyle' | 'Formal' | 'Boots' | 'Sandals' | 'Accessories';
export type ArtKind = string;
export const CATEGORIES: Category[] = ['Sneakers', 'Running', 'Basketball', 'Lifestyle', 'Formal', 'Boots', 'Sandals', 'Accessories'];
export const BRANDS = ['SOLE DEPT Lab', 'Ardent', 'Kinetic', 'Marlow & Co', 'Northline'];

const C = {
  chalk: { name: 'Chalk', hex: '#F1F0EA' }, asphalt: { name: 'Asphalt', hex: '#202322' }, volt: { name: 'Volt', hex: '#D8FF3F' },
  concrete: { name: 'Concrete', hex: '#C9CBC6' }, red: { name: 'Signal Red', hex: '#D63B2F' }, olive: { name: 'Olive', hex: '#5C6B3A' },
  blue: { name: 'Cobalt', hex: '#2F57C9' }, pink: { name: 'Blush', hex: '#E58AA5' }, tan: { name: 'Tan', hex: '#B9895B' },
  brown: { name: 'Oxblood', hex: '#5B2A22' }, graphite: { name: 'Graphite', hex: '#555B58' }, street: { name: 'Street', hex: '#2c2c2c' }, beach: { name: 'Beach', hex: '#d9aaa8' }, midnight: { name: 'Midnight', hex: '#1f8fc6' }, orange: { name: 'Orange', hex: '#F08A24' },
};
const SZ = [38, 39, 40, 41, 42, 43, 44, 45, 46, 47];
const na = (n: number) => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((i) => (i * 7 + n * 3) % 11 === 0 || (i + n) % 9 === 0).map((i) => SZ[i]).slice(0, 3);

type Raw = [string, string, string, Category, string, number, string, (keyof typeof C)[], string, string, string, number, string?, string?];
// slug, name, brand, cat, usage, price, img|art, colors, material, sole, foam, weight, flags, focus
const raw: Raw[] = [
  ['lumen-01', 'Lumen 01', 'SOLE DEPT Lab', 'Sneakers', 'Lifestyle', 160, 'lumen-street', ['street', 'beach', 'midnight'], 'Engineered mesh', 'Rubber', 'Foam', 290, 'new,best1,drop,3d'],
  ['volt-tempo', 'Tempo Volt', 'Kinetic', 'Running', 'Running', 140, 'u1606107557195', ['volt', 'asphalt'], 'Knit', 'Rubber', 'Foam', 255, 'new,best2,drop'],
  ['rush-flyknit', 'Rush Knit', 'Kinetic', 'Running', 'Running', 150, 'u1542291026', ['red', 'asphalt'], 'Knit', 'Rubber', 'Foam', 248, 'new,best5,drop', 'center'],
  ['trail-moss', 'Trail Moss', 'Northline', 'Running', 'Training', 130, 'u1582588678413', ['olive', 'volt'], 'Mesh', 'Rubber', 'Foam', 270, 'best7', 'center'],
  ['night-shift', 'Night Shift', 'Ardent', 'Running', 'Running', 170, 'u1491553895911', ['asphalt', 'graphite'], 'Knit', 'Rubber', 'Foam', 262, 'new', 'center'],
  ['grid-trainer', 'Grid Trainer', 'Kinetic', 'Running', 'Training', 120, 'u1562183241', ['graphite', 'volt'], 'Knit', 'Rubber', 'Foam', 285, 'best9', 'center'],
  ['court-high', 'Court High', 'Ardent', 'Basketball', 'Performance', 165, 'u1552346154', ['red', 'chalk'], 'Leather', 'Rubber', 'EVA', 410, 'best3', 'center'],
  ['baseline-3', 'Baseline 3', 'Kinetic', 'Basketball', 'Performance', 175, 'u1597045566677', ['red', 'asphalt'], 'Leather', 'Rubber', 'EVA', 395, 'new,drop'],
  ['hardwood-hi', 'Hardwood Hi', 'Northline', 'Basketball', 'Performance', 155, 'u1584735175315', ['tan', 'chalk'], 'Leather', 'Rubber', 'EVA', 430, 'best8', 'center'],
  ['ankle-break', 'Ankle Break', 'Kinetic', 'Basketball', 'Performance', 180, 'u1605348532760', ['asphalt', 'blue'], 'Mesh', 'Rubber', 'Foam', 375, 'best10', 'center'],
  ['cloud-court', 'Cloud Court', 'Marlow & Co', 'Sneakers', 'Lifestyle', 110, 'u1587563871167', ['chalk', 'concrete'], 'Leather', 'Rubber', 'EVA', 340, 'best4', 'center'],
  ['monolith-white', 'Monolith', 'Ardent', 'Sneakers', 'Lifestyle', 125, 'u1600269452121', ['chalk'], 'Leather', 'Rubber', 'EVA', 365, 'best6', 'center'],
  ['studio-low', 'Studio Low', 'Marlow & Co', 'Sneakers', 'Lifestyle', 120, 'u1608231387042', ['chalk', 'asphalt'], 'Leather', 'Rubber', 'EVA', 350, '', 'center'],
  ['maroon-skate', 'Maroon Skate', 'Northline', 'Sneakers', 'Lifestyle', 95, 'u1525966222134', ['brown', 'chalk'], 'Canvas', 'Rubber', 'None', 380, 'new', 'center'],
  ['pastel-pace', 'Pastel Pace', 'SOLE DEPT Lab', 'Sneakers', 'Lifestyle', 135, 'u1595950653106', ['pink', 'chalk'], 'Leather', 'Rubber', 'EVA', 345, 'new', 'center'],
  ['orbit-90', 'Orbit 90', 'Kinetic', 'Lifestyle', 'Lifestyle', 145, 'u1514989940723', ['orange', 'chalk'], 'Mesh', 'Rubber', 'Foam', 330, 'best', 'center'],
  ['rose-ninety', 'Rose Ninety', 'Marlow & Co', 'Lifestyle', 'Lifestyle', 115, 'u1551107696', ['pink', 'graphite'], 'Suede', 'Rubber', 'EVA', 320, '', 'center'],
  ['olive-247', 'Olive 247', 'Marlow & Co', 'Lifestyle', 'Lifestyle', 105, 'u1539185441755', ['olive', 'chalk'], 'Knit', 'Rubber', 'Foam', 305, '', 'center'],
  ['tan-court', 'Tan Court', 'Ardent', 'Lifestyle', 'Lifestyle', 130, 'u1549298916', ['tan'], 'Leather', 'Rubber', 'EVA', 360, 'new,drop', 'center'],
  ['canvas-hi', 'Canvas Hi', 'Northline', 'Lifestyle', 'Lifestyle', 75, 'u1556048219', ['chalk', 'tan'], 'Canvas', 'Rubber', 'None', 420, '', 'center'],
  ['concrete-mid', 'Concrete Mid', 'SOLE DEPT Lab', 'Lifestyle', 'Lifestyle', 140, 'u1595341888016', ['concrete', 'orange'], 'Leather', 'Rubber', 'EVA', 380, 'drop', 'center'],
  ['oxford-01', 'Oxford 01', 'Marlow & Co', 'Formal', 'Formal', 190, 'p292999', ['asphalt'], 'Leather', 'Leather', 'None', 780, '', 'center'],
  ['derby-oxblood', 'Derby Oxblood', 'Marlow & Co', 'Formal', 'Formal', 185, 'u1449505278894', ['brown'], 'Leather', 'Rubber', 'None', 820, '', 'center'],
  ['penny-loafer', 'Penny Loafer', 'Marlow & Co', 'Formal', 'Formal', 170, 'p267301', ['blue', 'tan'], 'Suede', 'Leather', 'None', 590, 'best', 'center'],
  ['monk-strap', 'Monk Strap', 'Ardent', 'Formal', 'Formal', 210, 'u1533867617858', ['brown'], 'Leather', 'Leather', 'None', 760, 'new', 'center'],
  ['field-boot', 'Field Boot', 'Northline', 'Boots', 'Outdoor', 195, 'u1520639888713', ['tan', 'brown'], 'Leather', 'Rubber', 'None', 980, 'best', 'center'],
  ['ridge-chelsea', 'Ridge Chelsea', 'Northline', 'Boots', 'Lifestyle', 175, 'u1626947346165', ['asphalt'], 'Suede', 'Rubber', 'None', 720, 'new', 'center'],
  ['eight-eye', 'Eight Eye', 'Northline', 'Boots', 'Lifestyle', 185, 'p1159670', ['volt', 'asphalt'], 'Leather', 'Rubber', 'None', 1010, 'drop', 'center'],
  ['strap-sandal', 'Strap Sandal', 'Northline', 'Sandals', 'Outdoor', 85, 'p26965811', ['asphalt', 'tan'], 'Rubber', 'Rubber', 'Foam', 320, 'new'],
  ['slide-01', 'Slide 01', 'SOLE DEPT Lab', 'Sandals', 'Lifestyle', 55, 'p13698234', ['asphalt', 'volt', 'chalk'], 'Rubber', 'Rubber', 'Foam', 260, 'best'],
  ['crew-socks', 'Crew Sock 3-Pack', 'SOLE DEPT Lab', 'Accessories', 'Essentials', 28, 'p5746091', ['chalk', 'asphalt', 'volt'], 'Cotton blend', 'None', 'None', 90, 'best'],
  ['care-kit', 'Shoe Care Kit', 'SOLE DEPT Lab', 'Accessories', 'Essentials', 38, 'p7500165', ['chalk'], 'Natural bristle', 'None', 'None', 420, ''],
  ['laces', 'Flat Laces 3-Pack', 'SOLE DEPT Lab', 'Accessories', 'Essentials', 14, 'p35582921', ['volt', 'chalk', 'asphalt'], 'Woven cotton', 'None', 'None', 40, 'new'],
  ['shoe-bags', 'Shoe Bag Set', 'SOLE DEPT Lab', 'Accessories', 'Essentials', 22, 'p4271700', ['asphalt', 'concrete'], 'Ripstop nylon', 'None', 'None', 120, ''],
  ['duffel-24', 'Duffel 24L', 'Northline', 'Accessories', 'Performance', 78, 'p5120082', ['asphalt', 'volt'], 'Ripstop nylon', 'None', 'None', 760, 'best'],
];
const DESC: Record<string, string> = {
  Sneakers: 'A clean everyday pair built around a stable platform and a quiet silhouette. Easy to wear with everything in the rotation.',
  Running: 'Built for pace. Light upper, responsive midsole and a grippy outsole for roads, tracks and the occasional detour.',
  Basketball: 'Ankle support, a firm heel counter and a cushioned platform for quick cuts and hard stops on the court.',
  Lifestyle: 'Designed for the street. Strong shape, durable materials and comfort that lasts through a full day on foot.',
  Formal: 'A classic last with modern comfort. Clean lines for the office, the dinner and everything in between.',
  Boots: 'Rugged outsole, structured shaft and materials that age well. Made for cold mornings and long walks.',
  Sandals: 'Open and easy. Molded footbed, quick-dry materials and a sole that grips on wet ground.',
  Accessories: 'A small essential for a well-kept rotation. Designed to match the pairs it looks after.',
};
const CARE: Record<string, string> = {
  Knit: 'Spot clean with a soft brush and mild soap. Air dry away from heat. Do not machine wash.',
  Mesh: 'Brush off dirt, wipe with a damp cloth. Air dry. Keep out of direct sun.',
  Leather: 'Wipe clean with a damp cloth, then condition every few weeks. Use shoe trees to hold shape.',
  Suede: 'Brush with a suede brush in one direction. Use a protector spray. Avoid water.',
  Canvas: 'Spot clean with a soft brush and cold water. Air dry fully before wearing.',
  Rubber: 'Rinse with water and dry with a cloth. Keep out of long direct heat.',
};
export const PRODUCTS: Product[] = raw.map((r, i) => {
  const [slug, name, brand, category, usage, price, im, cols, material, sole, foam, weight, flags = '', focus] = r;
  const f = flags.split(',');
  const bestFlag = f.find((x) => x.startsWith('best'));
  const art = im.startsWith('art:') ? (im.slice(4) as ArtKind) : undefined;
  return {
    slug, name, brand, category, usage, price, material, sole, foam, weight, focus,
    img: art ? undefined : im, art, colors: cols.map((c) => C[c]),
    isNew: f.includes('new'), drop: f.includes('drop'), model3d: f.includes('3d'),
    best: bestFlag ? Number(bestFlag.slice(4)) || 20 : undefined,
    sizes: category === 'Accessories' && slug !== 'crew-socks' ? [] : SZ, unavailable: na(i + 2),
    desc: DESC[category], care: CARE[material] || CARE.Rubber,
    rotation: i % 3 === 0 ? 'Everyday Essentials' : i % 3 === 1 ? 'Performance Picks' : 'Street Classics',
  } as Product;
});
export const bySlug = (s: string) => PRODUCTS.find((p) => p.slug === s);
export const MATERIALS = Array.from(new Set(PRODUCTS.map((p) => p.material))).sort();
export const USAGES = Array.from(new Set(PRODUCTS.map((p) => p.usage))).sort();
export const ALL_COLORS = Array.from(new Map(PRODUCTS.flatMap((p) => p.colors).map((c) => [c.name, c])).values());
export const asset = (p: string) => import.meta.env.BASE_URL + p;
export const imgSrc = (k: string) => asset(k.startsWith('lumen') ? `img/${k}.png` : `img/${k}.jpg`);
export const price = (n: number) => `$${n.toFixed(n % 1 ? 2 : 0)}`;
export const ROTATIONS = ['Everyday Essentials', 'Performance Picks', 'Street Classics'];
export const SIZE_ROWS = [
  { eu: 38, us: 5.5, uk: 5, cm: 24 }, { eu: 39, us: 6.5, uk: 6, cm: 24.6 }, { eu: 40, us: 7, uk: 6.5, cm: 25.3 }, { eu: 41, us: 8, uk: 7.5, cm: 26 },
  { eu: 42, us: 8.5, uk: 8, cm: 26.6 }, { eu: 43, us: 9.5, uk: 9, cm: 27.3 }, { eu: 44, us: 10, uk: 9.5, cm: 28 }, { eu: 45, us: 11, uk: 10.5, cm: 28.6 },
  { eu: 46, us: 12, uk: 11, cm: 29.3 }, { eu: 47, us: 13, uk: 12, cm: 30 },
];
