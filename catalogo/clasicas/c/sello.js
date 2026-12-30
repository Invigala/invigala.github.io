/* Lacre personalizado: se modela en relieve (borde fundido, plato, iniciales) y se ilumina. sello(canvas,{t:'A&J',c:'#D9AE5F',o:'#7A4E17',m:1,f:'Cinzel',s:3,k:'corona'})
   m = 1 metálico, 0 cera. Iniciales de 1 a 3 letras. */
function sello(cv, q) {
  const N = cv.width = cv.height = q.n || 420, z = new Float32Array(N * N), al = new Float32Array(N * N), C = N / 2, R0 = N * .425, s = q.s || 3;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255), B = hex(q.c), O = hex(q.o);
  const sm = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  // iniciales y adorno → máscara
  const t = document.createElement('canvas'); t.width = t.height = N; const x = t.getContext('2d', {willReadFrequently: true});
  x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = x.strokeStyle = '#fff'; x.lineCap = x.lineJoin = 'round';
  const L = q.t, ad = q.k, cy = C + (ad === 'corona' ? N * .045 : ad === 'mariposa' ? -N * .035 : 0); let fs = N * (L.length > 1 ? .25 : ad === 'mariposa' || ad === 'corona' ? .33 : .38); x.font = `600 ${fs}px "${q.f}",serif`;
  const an = x.measureText(L).width, mx = N * (ad === 'rama' ? .36 : ad === 'estrella' ? .24 : .41); if (an > mx) { fs *= mx / an; x.font = `600 ${fs}px "${q.f}",serif`; }
  const mt = x.measureText(L), ay = (mt.actualBoundingBoxAscent - mt.actualBoundingBoxDescent) / 2;
  x.fillText(L, C, cy + ay); x.lineWidth = N * .006; x.strokeText(L, C, cy + ay);
  const top = cy - mt.actualBoundingBoxAscent / 2 - mt.actualBoundingBoxDescent / 2;
  if (ad === 'corona') { const w = N * .10, y = top - N * .028; x.beginPath(); x.moveTo(C - w, y); x.lineTo(C - w * 1.12, y - w * .72); x.lineTo(C - w * .5, y - w * .36); x.lineTo(C, y - w * .98); x.lineTo(C + w * .5, y - w * .36); x.lineTo(C + w * 1.12, y - w * .72); x.lineTo(C + w, y); x.closePath(); x.fill(); [[-1.12, .78], [0, 1.06], [1.12, .78]].forEach(p => { x.beginPath(); x.arc(C + w * p[0], y - w * p[1], N * .0125, 0, 7); x.fill(); }); }
  if (ad === 'rama') for (const g of [-1, 1]) for (let i = 0; i < 8; i++) { const a = Math.PI / 2 + g * (.22 + i * .235), r = N * .238, px = C + Math.cos(a) * r, py = C + Math.sin(a) * r; x.save(); x.translate(px, py); x.rotate(a + g * Math.PI / 2 + (i % 2 ? .55 : -.55) * g); x.beginPath(); x.ellipse(N * .02, 0, N * .025, N * .0095, 0, 0, 7); x.fill(); x.restore(); }
  if (ad === 'estrella') [[-.185, 0, .8], [.185, 0, .8], [-.15, -.1, .4], [.15, .1, .4]].forEach(p => { const px = C + N * p[0], py = C + N * p[1], r = N * .045 * p[2]; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, k = i % 2 ? r * .28 : r; x[i ? 'lineTo' : 'moveTo'](px + Math.cos(a) * k, py + Math.sin(a) * k); } x.closePath(); x.fill(); });
  if (ad === 'mariposa') { const w = N * .058, y = cy + mt.actualBoundingBoxAscent / 2 + mt.actualBoundingBoxDescent / 2 + N * .06; for (const g of [-1, 1]) { x.beginPath(); x.ellipse(C + g * w * .8, y - w * .38, w * .82, w * .56, g * -.6, 0, 7); x.fill(); x.beginPath(); x.ellipse(C + g * w * .58, y + w * .42, w * .5, w * .42, g * .5, 0, 7); x.fill(); } }
  const d = x.getImageData(0, 0, N, N).data; let m = new Float32Array(N * N); for (let i = 0; i < N * N; i++) m[i] = d[i * 4 + 3] / 255;
  const box = (a, r) => { r = Math.max(1, Math.round(r)); const o = new Float32Array(N * N), w = 2 * r + 1, u = new Float32Array(N * N); for (let j = 0; j < N; j++) { let c = 0; for (let i = -r; i < N; i++) { c += i + r < N ? a[j * N + i + r] : 0; if (i - r - 1 >= 0) c -= a[j * N + i - r - 1]; if (i >= 0) u[j * N + i] = c / w; } } for (let i = 0; i < N; i++) { let c = 0; for (let j = -r; j < N; j++) { c += j + r < N ? u[(j + r) * N + i] : 0; if (j - r - 1 >= 0) c -= u[(j - r - 1) * N + i]; if (j >= 0) o[j * N + i] = c / w; } } return o; };
  const e = N / 420, m1 = box(box(m, 1.4 * e), 1.4 * e), m2 = box(box(m, 4 * e), 4 * e);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const X = i - C, Y = j - C, a = Math.atan2(Y, X), R = R0 * (1 + .030 * Math.sin(3 * a + s) + .022 * Math.sin(5 * a + s * 2.1) + .014 * Math.sin(8 * a + s * .7)), h = Math.hypot(X, Y), r = h / R, rp = h / (R0 * .97), k = j * N + i;
    al[k] = Math.max(0, Math.min(1, (1 - r) * R + .5));
    // cordón fundido + bisel del plato + aros + perlado
    const c = Math.max(0, 1 - ((r - .87) / .15) ** 2), cord = Math.sqrt(c) * (.92 + .10 * Math.sin(6 * a + s) + .06 * Math.sin(11 * a + s * 3)), pl = 1 - sm(.735, .80, rp);
    const an1 = Math.exp(-(((rp - .69) / .011) ** 2)) * .16, n = 54, da = ((a / 6.28318 * n) % 1 + 1) % 1 - .5, bd = Math.hypot(da * 6.28318 / n * rp, rp - .645), per = Math.sqrt(Math.max(0, 1 - (bd / .0145) ** 2)) * (ad === 'rama' ? 0 : .15);
    z[k] = Math.max(cord * .80 * (1 - pl), .20 * pl) + (an1 + per) * pl + (m1[k] * .24 + m2[k] * .08 - (1 - m1[k]) * m2[k] * .10) * pl + .006 * Math.sin(i * .05 + s) * Math.sin(j * .043 + s * 2);
  }
  const Z = box(z, 1), out = cv.getContext('2d'), im = out.createImageData(N, N), D = im.data, lx = -.50, ly = -.62, lz = .60, K = N * .118;
  const sh = box(box(al, 7 * e), 7 * e), dx = Math.round(3 * e), dy = Math.round(9 * e);
  for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) {
    const k = j * N + i; let gx = (Z[k + 1] - Z[k - 1]) * K, gy = (Z[k + N] - Z[k - N]) * K, n = 1 / Math.sqrt(gx * gx + gy * gy + 1), nx = -gx * n, ny = -gy * n, c = [0, 0, 0];
    const df = Math.max(0, nx * lx + ny * ly + n * lz) / lz, hv = Math.max(0, nx * -.28 + ny * -.347 + n * .895), oc = Math.min(1, .62 + (Z[k] - .1) * .75);
    if (q.m) { const T = nx * .75 + ny * .9; let E = .53 - .44 * T + .34 * Math.exp(-(((T + .55) / .14) ** 2)) + .34 * Math.exp(-(((T + .2) / .07) ** 2)) - .24 * Math.exp(-(((T - .36) / .17) ** 2)) + .08 * Math.sin((i * .9 + j * 1.6) / N * 4 + 1); E = Math.max(0, Math.min(1.25, E * (.55 + .5 * oc) * (1 - Math.max(0, m2[k] - m1[k]) * .75)));
      for (let v = 0; v < 3; v++) c[v] = E < .55 ? O[v] + (B[v] - O[v]) * E / .55 : B[v] + (Math.min(1, B[v] * .35 + .7) - B[v]) * (E - .55) / .55; }
    else { const S = Math.pow(hv, 60) * .75 + Math.pow(hv, 14) * .16; for (let v = 0; v < 3; v++) c[v] = (O[v] + (B[v] - O[v]) * Math.min(1.35, .22 + .78 * df)) * (.55 + .5 * oc) + S * (.75 + .25 * B[v]); }
    const A = al[k], kk = (j - dy) * N + i - dx, s0 = (kk >= 0 ? sh[kk] : 0) * .62, Q = A + s0 * (1 - A);
    for (let v = 0; v < 3; v++) D[k * 4 + v] = Math.min(255, (c[v] * A) / (Q || 1) * 255); D[k * 4 + 3] = Q * 255;
  }
  out.putImageData(im, 0, 0);
}
