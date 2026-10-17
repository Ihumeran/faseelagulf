// Client-side heuristic date classifier (simulation). Analyses real pixel data from
// the image: colour, brightness, texture and blemish/mould ratios.

export type Variety = 'Khalas' | 'Khasab' | 'Mejdool' | 'Fard' | 'Barni' | 'Naghal';
export type Grade = 'premium' | 'standard' | 'low';
export type Box = { x: number; y: number; w: number; h: number; label: string; conf: number; grade: Grade };
export type Analysis = {
  variety: Variety; varietyConf: number; scores: Record<Variety, number>;
  grade: Grade; gradeConf: number; boxes: Box[];
  metrics: { brightness: number; saturation: number; blemish: number; mould: number; uniformity: number; sizeMm: string; aspect: number; wrinkle: number };
};

// Each variety: colour (h/s/v), shape (aspect = length/width), skin texture (wrinkle 0 smooth – 1 wrinkled),
// relative size (0 small – 1 jumbo). Darkness alone never decides grade — brightness is judged against
// the variety's own expected tone.
export const PROFILES: Record<Variety, { h: number; s: number; v: number; aspect: number; wrinkle: number; size: number }> = {
  Khalas:  { h: 32, s: 0.62, v: 0.55, aspect: 1.45, wrinkle: 0.25, size: 0.55 }, // golden amber, smooth, oval
  Khasab:  { h: 8,  s: 0.60, v: 0.36, aspect: 1.35, wrinkle: 0.35, size: 0.50 }, // reddish brown, roundish
  Mejdool: { h: 14, s: 0.50, v: 0.28, aspect: 1.55, wrinkle: 0.75, size: 0.95 }, // dark amber-brown, big, deeply wrinkled
  Fard:    { h: 16, s: 0.45, v: 0.18, aspect: 1.85, wrinkle: 0.30, size: 0.45 }, // near-black, long & slender, glossy
  Barni:   { h: 20, s: 0.55, v: 0.30, aspect: 1.20, wrinkle: 0.45, size: 0.40 }, // dark brown, short & round
  Naghal:  { h: 40, s: 0.55, v: 0.70, aspect: 1.40, wrinkle: 0.15, size: 0.40 }, // light yellow-tan, smooth
};

const rgb2hsv = (r: number, g: number, b: number) => {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h = (h * 60 + 360) % 360;
  return { h, s: mx ? d / mx : 0, v: mx };
};

const loadImage = (blob: Blob) => new Promise<HTMLImageElement>((res, rej) => {
  setTimeout(() => rej(new Error("timeout")), 8000);
  const img = new Image(); img.onload = () => res(img); img.onerror = rej; img.src = URL.createObjectURL(blob);
});

export async function analyzeDates(blob: Blob): Promise<Analysis> {
  const img = await loadImage(blob);
  const W = 160, H = Math.max(40, Math.round((img.height / img.width) * 160));
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const ctx = c.getContext('2d')!; ctx.drawImage(img, 0, 0, W, H);
  const px = ctx.getImageData(0, 0, W, H).data;

  // Date-like pixel mask: warm hues (0–50°), some saturation, not white background
  const mask = new Uint8Array(W * H);
  let n = 0, sh = 0, ss = 0, sv = 0, sv2 = 0, blem = 0, mould = 0;
  for (let i = 0; i < W * H; i++) {
    const { h, s, v } = rgb2hsv(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]);
    const warm = (h <= 55 || h >= 345) && s > 0.25 && v > 0.08 && v < 0.95;
    if (!warm) {
      if ((h > 60 && h < 170 && s > 0.2 && v > 0.25) || (s < 0.12 && v > 0.75)) mould += 0.15; // greenish / white fuzz
      continue;
    }
    mask[i] = 1; n++;
    const hh = h >= 345 ? h - 360 : h;
    sh += hh; ss += s; sv += v; sv2 += v * v;
  }
  const cov = n / (W * H);
  const mean = n ? { h: sh / n, s: ss / n, v: sv / n } : { h: 25, s: 0.5, v: 0.4 };
  const variance = n ? Math.max(0, sv2 / n - mean.v * mean.v) : 0.05;
  const mouldR = Math.min(1, mould / (W * H));

  // Skin texture: local brightness edges inside the date mask (wrinkles create many fine edges)
  let edges = 0, pairs = 0;
  const lum = (i: number) => (px[i * 4] + px[i * 4 + 1] + px[i * 4 + 2]) / 765;
  for (let y = 0; y < H - 1; y++) for (let x = 0; x < W - 1; x++) {
    const i = y * W + x; if (!mask[i] || !mask[i + 1] || !mask[i + W]) continue;
    pairs++; if (Math.abs(lum(i) - lum(i + 1)) + Math.abs(lum(i) - lum(i + W)) > 0.08) edges++;
  }
  const wrinkle = pairs ? Math.min(1, (edges / pairs) * 2.2) : 0.3;

  // Defects judged relative to the fruit's own tone: pixels much darker than the mean (spots/holes)
  // or greyish/desaturated patches (souring). A uniformly dark Fard/Mejdool/Barni is NOT a defect.
  for (let i = 0; i < W * H; i++) {
    if (!mask[i]) continue;
    const { s, v } = rgb2hsv(px[i * 4], px[i * 4 + 1], px[i * 4 + 2]);
    if (v < mean.v * 0.45 || s < mean.s * 0.45) blem++;
  }
  const blemish = n ? blem / n : 0.3;

  // Shape & size from the largest blob (computed below), so compute boxes first
  const boxesRaw = findBlobs(mask, W, H);
  const main = boxesRaw[0];
  const aspect = main ? Math.max(main.w * W, main.h * H) / Math.max(1, Math.min(main.w * W, main.h * H)) : 1.45;
  const sizeRel = main ? Math.min(1, Math.sqrt(main.w * main.h) / Math.max(1, Math.sqrt(boxesRaw.length)) * 1.6) : 0.5;

  const { scores, variety, top } = scoreVarieties({ h: mean.h, s: mean.s, v: mean.v, aspect, wrinkle, size: sizeRel });
  const varietyConf = Math.min(0.989, 0.72 + top * 0.26 + Math.min(cov, 0.5) * 0.05);

  // Grade: defects + mould + uniformity relative to the variety's expected tone.
  // Wrinkles are expected for Mejdool, so only wrinkling beyond the variety norm counts as dryness.
  const prof = PROFILES[variety];
  const uniformity = Math.max(0, 1 - Math.sqrt(variance) / Math.max(0.15, prof.v) * 0.9);
  const dryness = Math.max(0, wrinkle - prof.wrinkle - 0.15);
  const defect = blemish * 1.6 + mouldR * 6 + (1 - uniformity) * 0.35 + dryness * 0.8 + (cov < 0.08 ? 0.3 : 0);
  const grade: Grade = defect < 0.32 ? 'premium' : defect < 0.6 ? 'standard' : 'low';
  const margin = grade === 'premium' ? 0.32 - defect : grade === 'standard' ? Math.min(defect - 0.32, 0.6 - defect) : defect - 0.6;
  const gradeConf = Math.min(0.987, 0.86 + Math.min(margin, 0.3) * 0.4);

  const boxes: Box[] = boxesRaw.map(b => ({ ...b, label: variety, conf: 0, grade }));
  const final = (boxes.length ? boxes.slice(0, 8) : [{ x: 0.3, y: 0.25, w: 0.4, h: 0.5, label: variety, conf: 0, grade }])
    .map((b, i) => ({ ...b, conf: Math.max(0.81, varietyConf - i * 0.013 - (b.w * b.h < 0.02 ? 0.04 : 0)) }));

  const sizeMm = grade === 'premium' ? '42–48 mm' : grade === 'standard' ? '34–40 mm' : '< 32 mm';
  return { variety, varietyConf, scores, grade, gradeConf, boxes: final,
    metrics: { brightness: mean.v, saturation: mean.s, blemish, mould: mouldR, uniformity, sizeMm, aspect, wrinkle } };
}

function findBlobs(mask: Uint8Array, W: number, H: number) {
  const G = 8, gw = Math.ceil(W / G), gh = Math.ceil(H / G);
  const cell = new Uint8Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    let k = 0, t = 0;
    for (let y = gy * G; y < Math.min(H, gy * G + G); y++) for (let x = gx * G; x < Math.min(W, gx * G + G); x++) { t++; k += mask[y * W + x]; }
    cell[gy * gw + gx] = k / t > 0.45 ? 1 : 0;
  }
  const seen = new Uint8Array(gw * gh); const out: { x: number; y: number; w: number; h: number }[] = [];
  for (let i = 0; i < cell.length; i++) {
    if (!cell[i] || seen[i]) continue;
    let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, cnt = 0; const st = [i]; seen[i] = 1;
    while (st.length) {
      const j = st.pop()!; const x = j % gw, y = (j / gw) | 0; cnt++;
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = x + dx, ny = y + dy, q = ny * gw + nx;
        if (nx >= 0 && ny >= 0 && nx < gw && ny < gh && cell[q] && !seen[q]) { seen[q] = 1; st.push(q); }
      }
    }
    if (cnt >= 3) out.push({ x: x0 / gw, y: y0 / gh, w: (x1 - x0 + 1) / gw, h: (y1 - y0 + 1) / gh });
  }
  return out.sort((a, b) => b.w * b.h - a.w * a.h);
}

export type Features = { h: number; s: number; v: number; aspect: number; wrinkle: number; size: number };

/** Rule-based matcher: each variety earns points for the traits that define it
 *  (tone band, length/width ratio, skin texture, size), so no single cue — like
 *  darkness — can dominate. */
export function scoreVarieties(f: Features) {
  const band = (x: number, lo: number, hi: number, soft: number) =>
    x >= lo && x <= hi ? 1 : Math.max(0, 1 - (x < lo ? lo - x : x - hi) / soft);
  const a = Math.min(f.aspect, 2.4);
  const pts: Record<Variety, number> = {
    Naghal:  band(f.v, 0.6, 1, 0.12) * 3 + band(f.h, 32, 55, 10) * 2 + band(f.wrinkle, 0, 0.3, 0.2) + band(a, 1.25, 1.6, 0.3),
    Khalas:  band(f.v, 0.42, 0.66, 0.1) * 3 + band(f.h, 22, 40, 8) * 2 + band(f.wrinkle, 0, 0.4, 0.2) + band(a, 1.3, 1.65, 0.3),
    Khasab:  band(f.v, 0.28, 0.48, 0.1) * 2 + band(f.h, -10, 14, 8) * 3 + band(a, 1.15, 1.5, 0.3) + band(f.wrinkle, 0.15, 0.5, 0.2),
    Mejdool: band(f.v, 0.18, 0.42, 0.1) * 2 + band(f.wrinkle, 0.55, 1, 0.2) * 3 + band(f.size, 0.7, 1, 0.3) * 2 + band(a, 1.35, 1.75, 0.3),
    Fard:    band(f.v, 0, 0.26, 0.08) * 3 + band(a, 1.7, 2.4, 0.3) * 3 + band(f.wrinkle, 0, 0.45, 0.2),
    Barni:   band(f.v, 0.18, 0.4, 0.1) * 2 + band(a, 1, 1.3, 0.2) * 3 + band(f.wrinkle, 0.3, 0.6, 0.2) + band(f.size, 0, 0.55, 0.3),
  };
  const keys = Object.keys(pts) as Variety[];
  const exp = keys.map(k => Math.exp(pts[k] * 1.5));
  const tot = exp.reduce((x, y) => x + y, 0);
  const scores = Object.fromEntries(keys.map((k, i) => [k, exp[i] / tot])) as Record<Variety, number>;
  const variety = keys.reduce((b, k) => (scores[k] > scores[b] ? k : b));
  return { scores, variety, top: scores[variety] };
}
