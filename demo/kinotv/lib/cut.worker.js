/* КИНОТВ — нэг постероос автоматаар: дүр салгах, ард талыг нөхөх, хүрээнээс гарах мөр, өнгө.
   Загвар: IS-Net (Apache-2.0), ONNX Runtime Web (MIT). Зөвхөн админы хөтөч дээр ажиллана, төлбөр, кредитгүй. */
importScripts('ort.wasm.min.js');
ort.env.wasm.wasmPaths = self.location.href.replace(/[^/]+$/, ''); ort.env.wasm.numThreads = 1;
let ses = null; const S = 1024, W0 = 900;
const say = (p, t) => postMessage({ p, t });
async function model() {
  if (ses) return ses;
  const r = await fetch('isnet-q8.onnx'); const len = +r.headers.get('content-length') || 46360912, rd = r.body.getReader(), ch = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; ch.push(value); n += value.length; say(Math.min(.45, n / len * .45), 'Хэрэгсэл ачаалж байна (зөвхөн эхний удаа)'); }
  const b = new Uint8Array(n); let o = 0; ch.forEach(c => { b.set(c, o); o += c.length; });
  return ses = await ort.InferenceSession.create(b, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
}
const cv = (w, h) => new OffscreenCanvas(w, h);
const cx = c => c.getContext('2d', { willReadFrequently: true });
const scaled = (src, w, h) => { const c = cv(w, h), x = cx(c); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, w, h); return c; };
const blob = (c, q) => c.convertToBlob({ type: 'image/webp', quality: q });

/* --- өнгө (OKLCH) --- */
const lin = v => { v /= 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; };
const lch = (r, g, b) => { r = lin(r); g = lin(g); b = lin(b); const l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b); const A = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, B = .0259040371 * l + .7827717662 * m - .808675766 * s; return [.2104542553 * l + .793617785 * m - .0040720468 * s, Math.hypot(A, B), (Math.atan2(B, A) * 180 / Math.PI + 360) % 360]; };
const PAL = { red: { room: '#5c0c18', lit: '#ff7a72' }, rose: { room: '#5e1036', lit: '#ff92bf' }, violet: { room: '#3a1766', lit: '#c9a0ff' }, navy: { room: '#1a2160', lit: '#ffd06b' }, blue: { room: '#0b2f68', lit: '#82bcff' }, teal: { room: '#06404f', lit: '#74dff0' }, green: { room: '#07402f', lit: '#74e6b3' }, wine: { room: '#4a0f2c', lit: '#ffd06b' }, plum: { room: '#321549', lit: '#ffd06b' } };
function colours(d, w, h) {
  const B = 36, bin = Array.from({ length: B }, () => [0, 0, 0, 0]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (y * w + x) * 4, [L, C, H] = lch(d[i], d[i + 1], d[i + 2]); if (C < .025 || L < .12) continue;
    let k = C ** 1.4 * Math.min(1, L * 1.6); if (y > h * .52) k *= .3; if (H > 38 && H < 78 && C < .13) k *= .3; // арьсны өнгө, бичээсийн хэсгийг бага тооцно
    const b = bin[Math.floor(H / 360 * B) % B]; b[0] += k; b[1] += k * L; b[2] += k * C; b[3] += k * H;
  }
  const sm = bin.map((b, i) => b[0] + .6 * (bin[(i + 1) % B][0] + bin[(i + B - 1) % B][0])), out = [];
  const all = sm.reduce((a, b) => a + b, 0) || 1, idx = sm.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]);
  for (const [v, i] of idx) { if (out.length >= 5 || v < all * .012) break; if (!bin[i][0]) continue; const H = bin[i][3] / bin[i][0]; if (out.some(o => Math.min(Math.abs(o[2] - H), 360 - Math.abs(o[2] - H)) < 28)) continue; out.push([bin[i][1] / bin[i][0], bin[i][2] / bin[i][0], H]); }
  if (!out.length) out.push([.4, .02, 260]);
  // бохирдсон хүрэн гаргахгүй: өнгийг цэвэр өрөөний өнгөнд буулгана
  const R = out.map(([, C, H]) => C < .03 && out.length < 2 ? PAL.navy : H < 12 || H >= 338 ? PAL.rose : H < 34 ? PAL.red : H < 100 ? null : H < 190 ? PAL.green : H < 232 ? PAL.teal : H < 268 ? PAL.blue : H < 292 ? PAL.navy : H < 338 ? PAL.violet : PAL.rose);
  const first = R.find(Boolean), gold = [PAL.wine, PAL.navy, PAL.plum][Math.floor(Math.abs(out[0][2] * 97 + out[0][0] * 1e4)) % 3];
  const top = R[0] || (R[1] && idx.find(x => Math.abs(bin[x[1]][3] / bin[x[1]][0] - out[1][2]) < 1)[0] > idx[0][0] * .22 ? R[1] : gold);
  return [top, first, gold, ...Object.values(PAL)].filter((v, i, A) => v && A.indexOf(v) === i);
}

/* --- хүрээний дээд мөр: хамгийн өндөр толгойн доогуур татна. Дүр сул тасарсан бол гаргахгүй --- */
function line(m, w, h) {
  let t = -1; const need = w * .045;
  for (let y = 0; y < h * .3 && t < 0; y++) { let n = 0; for (let x = 0; x < w; x++) n += m[y * w + x] > 170; if (n >= need) t = y; }
  if (t < 0) return 0;
  const q = t / h, L = Math.min(.3, Math.max(.1, q + .08)); if (L - q < .035) return 0;
  let n = 0, z = 0; for (let y = 0; y < L * h; y++) for (let x = 0; x < w; x++) { const v = m[y * w + x]; if (v > 45) { n++; z += v; } }
  return n && z / n > 168 && n / (w * L * h) < .93 ? L : 0;
}

/* --- ард талын зураг: дүрийн оронд эргэн тойрных нь өнгөөр дүүргэнэ --- */
function plate(src, mask, w, h) {
  const lv = []; let a = cx(src).getImageData(0, 0, w, h).data, r = new Float32Array(w * h * 4);
  for (let i = 0; i < w * h; i++) { const k = mask[i] < 12 ? 1 : 0; r[i * 4] = a[i * 4] * k; r[i * 4 + 1] = a[i * 4 + 1] * k; r[i * 4 + 2] = a[i * 4 + 2] * k; r[i * 4 + 3] = k; }
  lv.push([r, w, h]); let c = lv[0];
  while (c[1] > 2 || c[2] > 2) { const W = Math.max(1, c[1] >> 1), H = Math.max(1, c[2] >> 1), o = new Float32Array(W * H * 4); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const j = (y * W + x) * 4; for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const p = (Math.min(c[2] - 1, y * 2 + dy) * c[1] + Math.min(c[1] - 1, x * 2 + dx)) * 4; for (let k = 0; k < 4; k++) o[j + k] += c[0][p + k]; } const s = o[j + 3]; if (s > 1) { for (let k = 0; k < 4; k++) o[j + k] /= s; } } c = [o, W, H]; lv.push(c); }
  for (let n = lv.length - 2; n >= 0; n--) { const [f, W, H] = lv[n], [g, GW, GH] = lv[n + 1]; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const j = (y * W + x) * 4, k = Math.min(1, f[j + 3]); if (k >= 1) continue; const u = Math.min(GW - 1, Math.max(0, (x - .5) / 2)), v = Math.min(GH - 1, Math.max(0, (y - .5) / 2)), x0 = u | 0, y0 = v | 0, x1 = Math.min(GW - 1, x0 + 1), y1 = Math.min(GH - 1, y0 + 1), fx = u - x0, fy = v - y0, P = [(y0 * GW + x0) * 4, (y0 * GW + x1) * 4, (y1 * GW + x0) * 4, (y1 * GW + x1) * 4], q = [(1 - fx) * (1 - fy), fx * (1 - fy), (1 - fx) * fy, fx * fy]; let s = 0; const z = [0, 0, 0]; for (let t = 0; t < 4; t++) { const e = q[t] * Math.min(1, g[P[t] + 3]); s += e; for (let i = 0; i < 3; i++) z[i] += g[P[t] + i] / Math.max(g[P[t] + 3], 1e-6) * e; } if (s > 0) for (let i = 0; i < 3; i++) f[j + i] = f[j + i] + (1 - k) * z[i] / s; f[j + 3] = 1; } }
  const o = new ImageData(w, h); for (let i = 0; i < w * h * 4; i++) o.data[i] = i % 4 === 3 ? 255 : lv[0][0][i]; const k = cv(w, h); cx(k).putImageData(o, 0, 0); return k;
}

onmessage = async e => {
  try {
    const t0 = performance.now(), s = await model(); say(.5, 'Дүрийг тасалж байна');
    const bm = await createImageBitmap(e.data.file), w = Math.min(W0, bm.width), h = Math.round(w * bm.height / bm.width), src = scaled(bm, w, h);
    const d = cx(scaled(bm, S, S)).getImageData(0, 0, S, S).data, f = new Float32Array(3 * S * S);
    for (let i = 0; i < S * S; i++) { f[i] = d[i * 4] / 255 - .5; f[i + S * S] = d[i * 4 + 1] / 255 - .5; f[i + 2 * S * S] = d[i * 4 + 2] / 255 - .5; }
    const r = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', f, [1, 3, S, S]) }), v = r[s.outputNames[0]].data; let lo = 9, hi = -9;
    for (let i = 0; i < v.length; i++) { if (v[i] < lo) lo = v[i]; if (v[i] > hi) hi = v[i]; }
    const mi = new ImageData(S, S); for (let i = 0; i < S * S; i++) { const a = Math.max(0, Math.min(255, ((v[i] - lo) / (hi - lo + 1e-6) * 255 - 14) * 1.12)); mi.data[i * 4] = mi.data[i * 4 + 1] = mi.data[i * 4 + 2] = a; mi.data[i * 4 + 3] = 255; }
    const mc = cv(S, S); cx(mc).putImageData(mi, 0, 0); say(.86, 'Өнгө, хүрээг тохируулж байна');
    const md = cx(scaled(mc, w, h)).getImageData(0, 0, w, h).data, m = new Uint8Array(w * h); let cover = 0; for (let i = 0; i < w * h; i++) { m[i] = md[i * 4]; cover += m[i] > 128; } cover /= w * h;
    // бага хэмжээнд мөрийг олно
    const lw = 300, lh = Math.round(lw * h / w), ld = cx(scaled(mc, lw, lh)).getImageData(0, 0, lw, lh).data, lm = new Uint8Array(lw * lh); for (let i = 0; i < lw * lh; i++) lm[i] = ld[i * 4];
    const L = cover > .06 && cover < .97 ? line(lm, lw, lh) : 0, cut = cx(src).getImageData(0, 0, w, h);
    // зургийн дээд ирмэгт тулсан толгойг зөөлөн уусгана, сул хэсгийг хатуулна
    const tp = new Float32Array(w), T = Math.max(2, Math.round(h * .008)); for (let x = 0; x < w; x++) for (let y = 0; y < T; y++) tp[x] = Math.max(tp[x], m[y * w + x] > 90 ? 1 : 0);
    const R = Math.round(w * .035), ts = new Float32Array(w); for (let x = 0; x < w; x++) { let n = 0, z = 0; for (let k = -R; k <= R; k++) { const j = x + k; if (j >= 0 && j < w) { const g = 1 - Math.abs(k) / (R + 1); n += g; z += g * tp[j]; } } ts[x] = Math.min(1, z / n * 1.25); }
    for (let y = 0; y < h * .3; y++) { let f = Math.min(1, y / (h * .08)); f = f * f * (3 - 2 * f); for (let x = 0; x < w; x++) { const i = y * w + x, v = m[i] / 255, k = Math.min(1, Math.max(0, (v - .2) / .6)); m[i] = 255 * k * (1 - ts[x] + ts[x] * f); } }
    const pw = 450, ph = Math.round(pw * h / w), pm = cx(scaled(mc, pw, ph)).getImageData(0, 0, pw, ph).data, pk = new Uint8Array(pw * ph); for (let i = 0; i < pw * ph; i++) pk[i] = pm[i * 4];
    const pl = plate(scaled(src, pw, ph), pk, pw, ph);
    // цайвар дэвсгэрийн цагаан ирмэгийг (halo) арилгана: ирмэг орчмын, дэвсгэртэйгээ ижил өнгөтэй цэгийг тунгалаг болгоно
    if (L) {
      const H = Math.round((L + .07) * h), bd = cx(scaled(pl, w, h)).getImageData(0, 0, w, H).data, sd = cut.data, R = 8, W = lw, lH = Math.round(H * lh / h), near = new Uint8Array(W * lH);
      for (let y = 0; y < lH; y++) for (let x = 0; x < W; x++) { let n = 0; for (let b = -R; b <= R && !n; b++) for (let a = -R; a <= R; a++) { const X = x + a, Y = y + b; if (X >= 0 && X < W && Y >= 0 && Y < lh && a * a + b * b <= R * R && lm[Y * W + X] < 110) { n = 1; break; } } near[y * W + x] = n; }
      for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) { const i = y * w + x, j = i * 4; if (!m[i] || !near[Math.min(lH - 1, y * lh / h | 0) * W + Math.min(W - 1, x * W / w | 0)]) continue; const lum = bd[j] * .3 + bd[j + 1] * .59 + bd[j + 2] * .11; if (lum < 105) continue; const d = Math.max(Math.abs(sd[j] - bd[j]), Math.abs(sd[j + 1] - bd[j + 1]), Math.abs(sd[j + 2] - bd[j + 2])), k = Math.min(1, Math.max(0, (d - 26) / 44)), f = Math.min(1, (lum - 105) / 50); m[i] *= 1 - f + f * k; }
    }
    // мөрнөөс дээш үлдсэн жижиг толбыг арилгана
    if (L) {
      const Lh = Math.round((L + .07) * lh), seen = new Uint8Array(lw * Lh), kp = new Uint8ClampedArray(lw * Lh * 4);
      for (let i = 0; i < lw * Lh; i++) { if (seen[i] || lm[i] < 60) continue; const st = [i], px = []; seen[i] = 1; while (st.length) { const p = st.pop(), x = p % lw; px.push(p); for (const n of [x ? p - 1 : -1, x < lw - 1 ? p + 1 : -1, p >= lw ? p - lw : -1, p < lw * (Lh - 1) ? p + lw : -1]) if (n >= 0 && !seen[n] && lm[n] >= 60) { seen[n] = 1; st.push(n); } } if (px.length > lw * lh * .0035) px.forEach(p => { kp[p * 4 + 3] = 255; }); }
      const kc = cv(lw, Lh); cx(kc).putImageData(new ImageData(kp, lw, Lh), 0, 0); const H = Math.round(Lh * h / lh), gc = cv(w, H), gx = cx(gc); for (let a = 0; a < 12; a++) gx.drawImage(kc, Math.cos(a / 6 * Math.PI) * 6, Math.sin(a / 6 * Math.PI) * 6, w, H);
      const gd = gx.getImageData(0, 0, w, H).data; for (let i = 0; i < w * H; i++) m[i] = m[i] * gd[i * 4 + 3] / 255;
    }
    for (let i = 0; i < w * h; i++) cut.data[i * 4 + 3] = m[i];
    const cc = cv(w, h); cx(cc).putImageData(cut, 0, 0);
    const sm = scaled(src, 120, Math.round(120 * h / w)), col = colours(cx(sm).getImageData(0, 0, sm.width, sm.height).data, sm.width, sm.height);
    say(.95, 'Хадгалж байна');
    const strip = q => { const H = Math.max(1, Math.round((L + .07) * h * q)), k = cv(Math.round(w * q), H); if (L) cx(k).drawImage(cc, 0, 0, w, H / q, 0, 0, k.width, H); return k; };
    const out = { ar: +(w / h).toFixed(4), L: +L.toFixed(4), cover: +cover.toFixed(3), col, ms: Math.round(performance.now() - t0), p: await blob(src, .84), ps: await blob(scaled(src, 440, Math.round(440 * h / w)), .8), c: await blob(cc, .86), cs: await blob(scaled(cc, 440, Math.round(440 * h / w)), .8), t: L ? await blob(strip(1), .86) : null, ts: L ? await blob(strip(440 / w), .84) : null, g: await blob(scaled(scaled(scaled(pl, 90, Math.round(90 * h / w)), 22, Math.round(22 * h / w)), 200, Math.round(200 * h / w)), .8) };
    postMessage({ done: out });
  } catch (x) { postMessage({ err: String(x && x.message || x) }); }
};
