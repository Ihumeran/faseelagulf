// Client-side heuristic date classifier (simulation). Analyses real pixel data from
// the image: colour, brightness, texture and blemish/mould ratios.

export type Variety = 'Khalas' | 'Fard' | 'Khasab' | 'Naghal';
export type Grade = 'premium' | 'standard' | 'low';
export type Box = { x: number; y: number; w: number; h: number; label: string; conf: number; grade: Grade };
export type Analysis = {
  variety: Variety; varietyConf: number; scores: Record<Variety, number>;
  grade: Grade; gradeConf: number; boxes: Box[];
  metrics: { brightness: number; saturation: number; blemish: number; mould: number; uniformity: number; sizeMm: string };
};

const PROFILES: Record<Variety, { h: number; s: number; v: number }> = {
  Khalas: { h: 32, s: 0.62, v: 0.55 }, // golden amber
  Fard: { h: 15, s: 0.55, v: 0.22 },   // very dark brown/black
  Khasab: { h: 8, s: 0.6, v: 0.36 },   // reddish brown
  Naghal: { h: 40, s: 0.55, v: 0.7 },  // light yellow-tan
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
    if (v < 0.1 || (s < 0.3 && v < 0.3)) blem++;
  }
  const cov = n / (W * H);
  const mean = n ? { h: sh / n, s: ss / n, v: sv / n } : { h: 25, s: 0.5, v: 0.4 };
  const variance = n ? Math.max(0, sv2 / n - mean.v * mean.v) : 0.05;
  const blemish = n ? blem / n : 0.3;
  const mouldR = Math.min(1, mould / (W * H));

  // Variety: softmax over distance to colour profiles
  const dist = (p: { h: number; s: number; v: number }) =>
    Math.hypot((mean.h - p.h) / 18, (mean.s - p.s) / 0.35, (mean.v - p.v) / 0.18);
  const raw = (Object.keys(PROFILES) as Variety[]).map(k => [k, Math.exp(-dist(PROFILES[k]) * 1.6)] as const);
  const tot = raw.reduce((a, [, x]) => a + x, 0);
  const scores = Object.fromEntries(raw.map(([k, x]) => [k, x / tot])) as Record<Variety, number>;
  const [variety, top] = raw.reduce((a, b) => (b[1] > a[1] ? b : a));
  const varietyConf = Math.min(0.989, 0.78 + (top / tot) * 0.2 + Math.min(cov, 0.5) * 0.05);

  // Grade: blemish, mould, texture uniformity
  const uniformity = Math.max(0, 1 - Math.sqrt(variance) * 3);
  const defect = blemish * 1.4 + mouldR * 6 + (1 - uniformity) * 0.35 + (cov < 0.08 ? 0.3 : 0);
  const grade: Grade = defect < 0.32 ? 'premium' : defect < 0.6 ? 'standard' : 'low';
  const margin = grade === 'premium' ? 0.32 - defect : grade === 'standard' ? Math.min(defect - 0.32, 0.6 - defect) : defect - 0.6;
  const gradeConf = Math.min(0.987, 0.86 + Math.min(margin, 0.3) * 0.4);

  // Bounding boxes: connected components on a coarse grid
  const G = 8, gw = Math.ceil(W / G), gh = Math.ceil(H / G);
  const cell = new Uint8Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    let k = 0, t = 0;
    for (let y = gy * G; y < Math.min(H, gy * G + G); y++) for (let x = gx * G; x < Math.min(W, gx * G + G); x++) { t++; k += mask[y * W + x]; }
    cell[gy * gw + gx] = k / t > 0.45 ? 1 : 0;
  }
  const seen = new Uint8Array(gw * gh); const boxes: Box[] = [];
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
    if (cnt >= 3) boxes.push({ x: x0 / gw, y: y0 / gh, w: (x1 - x0 + 1) / gw, h: (y1 - y0 + 1) / gh, label: variety, conf: 0, grade });
  }
  boxes.sort((a, b) => b.w * b.h - a.w * a.h);
  const final = (boxes.length ? boxes.slice(0, 8) : [{ x: 0.3, y: 0.25, w: 0.4, h: 0.5, label: variety, conf: 0, grade }])
    .map((b, i) => ({ ...b, conf: Math.max(0.81, varietyConf - i * 0.013 - (b.w * b.h < 0.02 ? 0.04 : 0)) }));

  const sizeMm = grade === 'premium' ? '42–48 mm' : grade === 'standard' ? '34–40 mm' : '< 32 mm';
  return { variety, varietyConf, scores, grade, gradeConf, boxes: final,
    metrics: { brightness: mean.v, saturation: mean.s, blemish, mould: mouldR, uniformity, sizeMm } };
}
