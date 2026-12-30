/* Cobra-Sucuri: a arte em camadas com relevo; o pescoço dobra por uma linha guia e a cabeça segue o jogo. */
import * as T from "../three.module.min.js";
import D from "./sucuri.js";
const S = .0044, CH = 868, cl = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { v = cl((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
const tl = new T.TextureLoader(), tex = u => { const t = tl.load("./" + u); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
const mt = map => new T.MeshStandardMaterial({ map, emissiveMap: map, emissive: "#ffffff", emissiveIntensity: .2, alphaTest: .5, roughness: .55, metalness: 0, envMapIntensity: .55, side: T.DoubleSide });
const MT = { tras: mt(tex("sucuri_tras.webp")), frente: mt(tex("sucuri_frente.webp")), cabeca: mt(tex("sucuri_cabeca.webp")) }, tP = tex("sucuri_pele.webp"), mP = mt(tP); tP.wrapS = T.MirroredRepeatWrapping; mP.alphaTest = 0;
/* pixels da arte -> metros; origem no chão, embaixo da cabeça */
const PX = x => (x - 300) * S, PY = y => (CH - y) * S;
const nL = D.linha.length / 2, LX = [], LY = [], LA = []; for (let i = 0; i < nL; i++) { LX.push(PX(D.linha[i * 2])); LY.push(PY(D.linha[i * 2 + 1])); }
const angs = (x, y, o) => { let ant = 0; for (let i = 0; i < nL; i++) { const a = Math.max(0, i - 2), b = Math.min(nL - 1, i + 2); let r = Math.atan2(y[b] - y[a], x[b] - x[a]); if (i) { while (r - ant > Math.PI) r -= 6.28318; while (r - ant < -Math.PI) r += 6.28318; } o[i] = ant = r; } return o; }; angs(LX, LY, LA);
function camada(k) {
  const v = D[k].v, n = v.length / 9, p = new Float32Array(n * 3), m = new Float32Array(n * 3), uv = new Float32Array(n * 2), u = new Float32Array(n); for (let i = 0; i < n; i++) { const o = i * 9; p[i * 3] = PX(v[o]); p[i * 3 + 1] = PY(v[o + 1]); p[i * 3 + 2] = v[o + 2] * S; m[i * 3] = v[o + 3]; m[i * 3 + 1] = -v[o + 4]; m[i * 3 + 2] = v[o + 5]; u[i] = v[o + 6]; uv[i * 2] = v[o + 7]; uv[i * 2 + 1] = v[o + 8]; }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("normal", new T.BufferAttribute(m, 3)); g.setAttribute("uv", new T.BufferAttribute(uv, 2)); g.setIndex(D[k].i); const M = new T.Mesh(g, MT[k]); M.castShadow = M.receiveShadow = true; M.frustumCulled = false; return { M, p, m, p0: p.slice(), m0: m.slice(), u, n };
}
const HX = PX(410), HY = PY(150); /* onde a cabeça encaixa no pescoço */
export function criarSucuri() {
  const g = new T.Group(), tras = camada("tras"), fr = camada("frente"), cab = camada("cabeca"), c = new T.Group(); tras.M.position.z = -.25; g.add(tras.M, fr.M, c); c.add(cab.M); cab.M.position.set(-HX, -HY, .12);
  const queixo = new Float32Array(cab.n); for (let i = 0; i < cab.n; i++) { const x = cab.p0[i * 3] / S + 300, y = CH - cab.p0[i * 3 + 1] / S, l = x < 270 ? 312 : x < 360 ? 312 - (x - 270) * .55 : 262 - (x - 360) * .1; queixo[i] = ss(-4, 34, y - l) * ss(500, 380, x); }
  const nx = [], ny = [], na = [], uu = D.u; let base = null, bate = 0, ang = 0;
  return { g, passo(t, dt, o) {
    const caido = o.tonto || o.morto, alvoB = Math.min(o.bx, o.x + (o.bx - o.x) * .13) - .9 + 2.7 * ss(2.9, 1.3, o.y); if (base === null) base = alvoB; base += (alvoB - base) * Math.min(1, dt * 14); const vel = Math.abs(o.x - base) > 1.6 || o.bote; bate += ((vel ? 1 : 0) - bate) * Math.min(1, dt * 8);
    g.position.set(base, 0, -1.15);
    /* cabeça: o jogo manda no centro dela */
    const aA = o.morto ? .1 : o.zonzo ? .06 + Math.sin(t * 7) * .13 : o.tonto ? .03 : -o.boca * .16 + Math.sin(t * 1.7) * .03; ang += (aA - ang) * Math.min(1, dt * 12); const cx = PX(290), cy = PY(205), ca = Math.cos(ang), sa = Math.sin(ang), rx = HX - cx, ry = HY - cy, hx = o.x - base + rx * ca - ry * sa, hy = Math.max(o.y, .78) + rx * sa + ry * ca; c.position.set(hx, hy, 0); c.rotation.z = ang;
    const dx = hx - HX, dy = hy - HY;
    /* cabeça baixa: em vez de amassar o S, o pescoço vira um arco para a frente */
    const q = ss(2.9, 1.5, o.y), tx0 = (LX[3] - LX[0]) * 1.9, ty0 = LY[3] - LY[0], l0 = 3 / Math.hypot(tx0, ty0), tx1 = LX[nL - 1] - LX[nL - 5], ty1 = LY[nL - 1] - LY[nL - 5], l1 = 2.4 / Math.hypot(tx1, ty1);
    for (let i = 0; i < nL; i++) { const u = uu[i], w = ss(0, .94, u), arco = Math.sin(u * 3.14159), u2 = u * u, u3 = u2 * u, h0 = 2 * u3 - 3 * u2 + 1, h1 = u3 - 2 * u2 + u, h2 = 3 * u2 - 2 * u3, h3 = u3 - u2, bx = h0 * LX[0] + h1 * tx0 * l0 + h2 * hx + h3 * tx1 * l1, by = h0 * LY[0] + h1 * ty0 * l0 + h2 * hy + h3 * ty1 * l1, ax = LX[i] + dx * w, ay = LY[i] + dy * w; nx[i] = ax + (bx - ax) * q + Math.sin(t * 1.9 - u * 3) * .05 * arco; ny[i] = ay + (by - ay) * q + Math.sin(t * 9 - u * 5) * .06 * bate * arco; }
    angs(nx, ny, na); const res = 1 + Math.sin(t * 2.1) * .012;
    const P = fr.p, N = fr.m, P0 = fr.p0, N0 = fr.m0; for (let i = 0; i < fr.n; i++) { const a = i * 3, u = fr.u[i], x = P0[a], y = P0[a + 1]; const on = Math.sin(t * 10 + x * 1.7) * .05 * bate * ss(0, 1.2, y); if (u < .004) { P[a] = x; P[a + 1] = y * res + on; N[a] = N0[a]; N[a + 1] = N0[a + 1]; continue; }
      let f = u * (nL - 1), j = Math.min(nL - 2, f | 0); while (j > 0 && uu[j] > u) j--; while (j < nL - 2 && uu[j + 1] < u) j++; f = cl((u - uu[j]) / (uu[j + 1] - uu[j]), 0, 1); const mx = (A) => A[j] + (A[j + 1] - A[j]) * f, r = (mx(na) - mx(LA)) * ss(0, .12, u), co = Math.cos(r), si = Math.sin(r), k = ss(0, .1, u); let qx = x - mx(LX), qy = y - mx(LY); if (q > 0) { const a0 = mx(LA), sn = Math.sin(a0), cs = Math.cos(a0), e = qy * cs - qx * sn; if (e > 0) { const lim = q * .62 * ss(0, .07, u) * ss(.62, .3, u) * e; qx += sn * lim; qy -= cs * lim; } } P[a] = mx(nx) + qx * co - qy * si; P[a + 1] = (mx(ny) + qx * si + qy * co) * (1 + (res - 1) * (1 - k)) + on * (1 - k); N[a] = N0[a] * co - N0[a + 1] * si; N[a + 1] = N0[a] * si + N0[a + 1] * co; } fr.M.geometry.attributes.position.needsUpdate = fr.M.geometry.attributes.normal.needsUpdate = true;
    /* voltas de trás e ponta do rabo */
    const Q = tras.p, Q0 = tras.p0, ox = PX(1450), oy = PY(770), rab = Math.sin(t * 3.1) * .11 + bate * Math.sin(t * 13) * .08; for (let i = 0; i < tras.n; i++) { const a = i * 3, x = Q0[a], y = Q0[a + 1], w = ss(1450, 1720, x / S + 300) * rab, qx = x - ox, qy = y - oy; Q[a] = ox + qx * Math.cos(w) - qy * Math.sin(w); Q[a + 1] = oy + qx * Math.sin(w) + qy * Math.cos(w) + (y - oy > 0 && w === 0 ? (res - 1) * y : 0) + Math.sin(t * 10 + x * 1.7) * .05 * bate * ss(0, 1.2, y); } tras.M.geometry.attributes.position.needsUpdate = true;
    const J = cab.p, J0 = cab.p0, ab = (caido ? .25 : o.boca) * .42, gx = PX(490), gy = PY(262); for (let i = 0; i < cab.n; i++) { const w = queixo[i] * ab, a = i * 3; if (!queixo[i]) continue; const qx = J0[a] - gx, qy = J0[a + 1] - gy; J[a] = gx + qx * Math.cos(w) - qy * Math.sin(w); J[a + 1] = gy + qx * Math.sin(w) + qy * Math.cos(w); } cab.M.geometry.attributes.position.needsUpdate = true;
  } };
}
/* rabada: um rabo com a pele da arte varrendo o chão */
export function ondaSucuri() {
  const n = 60, h = 10, p = new Float32Array((n + 1) * (h + 1) * 3), m = p.slice(), uv = [], I = [], g = new T.BufferGeometry(), r = i => { const u = i / n; return .5 * Math.pow(Math.sin(Math.min(1, u * 1.25 + .02) * 1.571), .8); }; for (let i = 0; i <= n; i++) for (let j = 0; j <= h; j++) { uv.push(i / n * 2.6, j / h); if (i < n && j < h) { const a = i * (h + 1) + j; I.push(a, a + h + 1, a + 1, a + 1, a + h + 1, a + h + 2); } } g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("normal", new T.BufferAttribute(m, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(I); const M = new T.Mesh(g, mP), G = new T.Group(); M.castShadow = true; M.frustumCulled = false; G.add(M);
  return { g: G, passo(t) { for (let i = 0; i <= n; i++) { const R = r(i), u = i / n, x = u * 5.2, cy = R + .03 + Math.max(0, Math.sin(t * 13 - u * 9)) * .13 + (1 - ss(0, .3, u)) * (.35 + Math.sin(t * 16) * .12), z = Math.sin(t * 10 - u * 8) * .2; for (let j = 0; j <= h; j++) { const a = (i * (h + 1) + j) * 3, f = (j / h - .5) * 3.0, s = Math.sin(f), c = Math.cos(f); p[a] = x; p[a + 1] = cy + s * R; p[a + 2] = z + c * R; m[a] = 0; m[a + 1] = s; m[a + 2] = c; } } g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true; } };
}
