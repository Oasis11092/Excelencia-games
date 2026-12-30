/* Os 15 macacos correndo, a onça e o javali, modelados por código. Frente = -z. */
import * as T from "../three.module.min.js";
import { Molde, F, dobra } from "./modelos.js";
/* p: pelo, p2: pelo claro, r: rosto, k: kart, k2: detalhe, l: lenço/roupa */
export const M15 = {
  banze: { p: "#a83a1c", p2: "#d0522a", r: "#f2b277", k: "#e3362b", k2: "#ffd23f", l: "#ffd23f", topete: 1, moch: "#4c9a35" },
  mel: { p: "#f0a030", p2: "#ffbe55", r: "#ffd9a6", k: "#f04a9a", k2: "#fff0f6", l: "#e3262e", laco: "#e3262e", marias: 1 },
  trovao: { p: "#4a3c52", p2: "#6a5872", r: "#8d7a92", k: "#33333f", k2: "#ffd23f", l: "#ffd23f", forte: 1, crista: 1 },
  jade: { p: "#ee5a1c", p2: "#ff7f35", r: "#b0562e", k: "#ff9a1e", k2: "#5a7a2a", l: "#5a7a2a", juba: 1, flor: "#ff3f86" },
  cosmo: { p: "#8a4a22", p2: "#b0622e", r: "#f2b277", k: "#f07a1e", k2: "#f4f4f8", l: "#f07a1e", capacete: 1 },
  nina: { p: "#5a2f1c", p2: "#7a4428", r: "#f0a368", k: "#2ea0a8", k2: "#f4e0b0", l: "#c89a55", faixa: "#22d3e6", topete: 1 },
  uva: { p: "#7a2ea8", p2: "#9a4cc8", r: "#b86ad0", k: "#5e2a86", k2: "#c8d23a", l: "#7c8428", forte: 1, crista: 1 },
  trilha: { p: "#ee8a22", p2: "#ffae48", r: "#7cc8f0", k: "#1f8a86", k2: "#ffd98a", l: "#1f7f7a", juba: 1, barba: "#fff0c8" },
  mandril: { p: "#4a2c1c", p2: "#6a4228", r: "#8aa07a", k: "#4e6a2a", k2: "#ff2f8e", l: "#5a6428", moicano: "#ff2f8e", nariz: "#ff2f55", barba: "#ffe9b0" },
  pipoca: { p: "#8a8088", p2: "#b8aeb4", r: "#f5a79a", k: "#f4eee6", k2: "#e3262e", l: "#e3262e", tufos: "#fff4ee" },
  fiapo: { p: "#f0541a", p2: "#ff7a35", r: "#a88468", k: "#c85a1a", k2: "#8aa04a", l: "#7a7a35", juba: 1, moch: "#8a7a35", barba: "#ff7a35" },
  tico: { p: "#241e2a", p2: "#44404e", r: "#fbe3d6", k: "#1e1c24", k2: "#f4f4f8", l: "#a8a4b0", topete: 1 },
  brutus: { p: "#4e3020", p2: "#6a4430", r: "#f0a878", k: "#7a5228", k2: "#e8b86a", l: "#c08a3a", forte: 1 },
  zeca: { p: "#7a3e1c", p2: "#a05a2c", r: "#f2b277", k: "#2e7fd0", k2: "#ffffff", l: "#2e8ad8", topete: 1 },
  gorilao: { p: "#57301e", p2: "#7a452c", r: "#f0a878", k: "#3e8a3a", k2: "#ffd23f", l: "#7a8428", forte: 1, crista: "#7a1e14" }
};
function cabeca(h) {
  const M = new Molde(), f = h.forte ? 1.08 : 1; M.add(F.esfera(.5, 18, 14), h.p, [0, 0, 0], [0, 0, 0], [1.04 * f, .98 * f, .98]);
  for (const s of [-1, 1]) { M.add(F.esfera(.2, 12, 8), h.p, [s * .54 * f, .02, .04], [0, 0, 0], [.55, 1, 1]).add(F.esfera(.14, 10, 8), h.r, [s * .58 * f, .02, -.02], [0, 0, 0], [.5, 1, 1]);
    /* olhos bravos e simpáticos */
    M.add(F.esfera(.2, 12, 10), h.r, [s * .16, .09, -.36], [0, 0, 0], [1, 1.05, .75]).add(F.esfera(.115, 10, 8), "#ffffff", [s * .165, .1, -.475], [0, 0, 0], [.9, 1.08, .5]).add(F.esfera(.062, 8, 7), "#1c100a", [s * .148, .09, -.525], [0, 0, 0], [.95, 1.1, .5]).add(F.esfera(.02, 5, 4), "#ffffff", [s * .165, .125, -.555]).add(F.caixa(.2, .05, .07), h.p, [s * .17, .235, -.475], [0, 0, s * .34]); }
  M.add(F.esfera(.27, 14, 10), h.r, [0, -.17, -.36], [0, 0, 0], [1.16, .78, .86]).add(F.esfera(.05, 6, 5), h.nariz || "#5a2a1a", [-.05, -.08, -.58], [0, 0, 0], [.7, .6, .5]).add(F.esfera(.05, 6, 5), h.nariz || "#5a2a1a", [.05, -.08, -.58], [0, 0, 0], [.7, .6, .5]).add(F.toro(.13, .018, 5, 10, 2.2), "#5a2418", [0, -.14, -.575], [.12, 0, Math.PI + .47]);
  if (h.nariz) { M.add(F.caixa(.1, .26, .1), h.nariz, [0, .02, -.52]); for (const s of [-1, 1]) M.add(F.caixa(.07, .22, .07), "#7ab8d8", [s * .1, -.02, -.53], [0, 0, s * .2]); }
  const tufo = (n, c, x0, y0, z0, dz, e) => { for (let i = 0; i < n; i++) M.add(F.cone(.13 * e, .42 * e, 6), c, [x0, y0 - Math.abs(i - 1) * .03, z0 + i * dz], [.5 + i * .28, 0, 0]); };
  if (h.topete) { for (let i = 0; i < 5; i++) M.add(F.cone(.13, .4, 6), i % 2 ? h.p2 : h.p, [(i - 2) * .13, .47 - Math.abs(i - 2) * .05, -.08 + (i % 2) * .12], [.55, 0, -(i - 2) * .26]); tufo(3, h.p2, 0, .44, .16, .14, 1); }
  else if (h.crista) tufo(4, typeof h.crista === "string" ? h.crista : h.p2, 0, .5, -.18, .16, 1);
  else if (h.moicano) { for (let i = 0; i < 6; i++) M.add(F.cone(.13, .52 - Math.abs(i - 2) * .05, 5), h.moicano, [0, .55 - Math.max(0, i - 2) * .1, -.24 + i * .15], [i * .3 - .35, 0, 0], [.6, 1, 1.1]); }
  else tufo(3, h.p2, 0, .46, -.1, .14, .85);
  if (h.juba) for (let i = 0; i < 11; i++) { const a = -.5 + i / 10 * 4.14; M.add(F.cone(.17, .5, 6), i % 2 ? h.p : h.p2, [Math.cos(a) * .46, Math.sin(a) * .46, .14], [.3, 0, a - 1.571]); }
  if (h.barba) for (let i = 0; i < 5; i++) M.add(F.cone(.1, .34, 5), h.barba, [(i - 2) * .11, -.42 + Math.abs(i - 2) * .06, -.33], [Math.PI - .15, 0, (i - 2) * .16]);
  if (h.tufos) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) M.add(F.cone(.15, .5, 6), h.tufos, [s * (.5 + (i % 2) * .06), .2 - i * .1, .03], [0, 0, -s * (1.0 + i * .28)]);
  if (h.laco) for (const s of [-1, 1]) M.add(F.cone(.17, .34, 8), h.laco, [s * .17, .55, -.02], [0, 0, s * 1.571]).add(F.esfera(.08, 7, 6), h.laco, [0, .55, -.02]);
  if (h.marias) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) M.add(F.esfera(.13 - i * .02, 8, 6), i % 2 ? h.p : h.p2, [s * (.55 + i * .06), -.22 - i * .17, .1]);
  if (h.flor) { for (let i = 0; i < 5; i++) M.add(F.esfera(.1, 7, 5), h.flor, [.3 + Math.cos(i * 1.257) * .12, .4 + Math.sin(i * 1.257) * .12, -.24], [0, 0, 0], [1, 1, .5]); M.add(F.esfera(.055, 6, 5), "#ffe27a", [.3, .4, -.3]); }
  if (h.faixa) { M.add(F.toro(.5, .075, 7, 22), h.faixa, [0, .24, 0], [1.4, 0, 0], [1.01, 1, 1]); M.add(F.cone(.12, .4, 5), h.faixa, [.12, .18, .6], [2, 0, .4]).add(F.cone(.12, .4, 5), h.faixa, [-.1, .14, .6], [2.1, 0, -.3]); }
  if (h.capacete) M.add(F.toro(.62, .075, 8, 24), "#f4f4f8", [0, -.36, 0], [1.571, 0, 0]).add(F.cil(.17, .17, .16, 12), "#f07a1e", [.66, .02, 0], [0, 0, 1.571]).add(F.cil(.17, .17, .16, 12), "#f07a1e", [-.66, .02, 0], [0, 0, 1.571]).add(F.toro(.66, .05, 7, 24, Math.PI), "#f07a1e", [0, .02, 0]);
  return M;
}
export function moldeKombi() {
  const M = new Molde(), o = "#ee7420", b = "#fbf5e8", e = "#1f1f26"; M.add(F.caixa(2, 1, 4.1), o, [0, .95, 0]).add(F.caixa(1.94, .95, 3.9), b, [0, 1.85, .03]).add(F.cil(.96, .96, 3.8, 16), b, [0, 2.2, .03], [1.571, 0, 0], [1, 1, .42]).add(F.caixa(2.04, .1, 4.14), "#ffd23f", [0, 1.42, 0]);
  for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) M.add(F.caixa(.05, .5, .76), "#8fd0ee", [s * .97, 1.92, -1.42 + i * .94]); M.add(F.esfera(.2, 12, 8), "#fff7cf", [s * .68, 1.08, -2.04], [0, 0, 0], [1, 1, .4]).add(F.caixa(.2, .3, .06), "#ff2a1e", [s * .84, 1.08, 2.06]); for (const z of [-1.3, 1.3]) M.add(F.cil(.42, .42, .3, 16), e, [s * .92, .44, z], [0, 0, 1.571]).add(F.cil(.22, .22, .34, 12), "#e8e8ee", [s * .92, .44, z], [0, 0, 1.571]); }
  for (const s of [-1, 1]) M.add(F.caixa(.84, .56, .05), "#8fd0ee", [s * .46, 1.92, -1.95]); M.add(F.caixa(1.5, .52, .05), "#8fd0ee", [0, 1.95, 2]).add(F.cone(.8, .75, 3), b, [0, 1.02, -2.06], [1.571, Math.PI, 0], [1, .06, .9]).add(F.cil(.26, .26, .06, 16), "#ffd23f", [0, 1.12, -2.1], [1.571, 0, 0]).add(F.caixa(2.1, .16, .2), "#d6d8e0", [0, .55, -2.1]).add(F.caixa(2.1, .16, .2), "#d6d8e0", [0, .55, 2.1]);
  M.add(F.caixa(1.7, .07, 3), "#7a4c28", [0, 2.68, .1]); [["#e3362b", -.4, -.8], ["#2e6fd0", .35, -.2], ["#4c9a35", -.3, .5]].forEach(q => M.add(F.caixa(.7, .4, .55), q[0], [q[1], 2.92, q[2]])); M.add(F.cil(.2, .2, 1.3, 9), "#ffc21f", [.1, 2.95, 1.2], [0, 0, 1.571]);
  return M;
}

export const mat = dobra(new T.MeshLambertMaterial({ vertexColors: true }), "l"), vidro = dobra(new T.MeshStandardMaterial({ color: "#e8f8ff", transparent: true, opacity: .3, roughness: .05, metalness: .5, envMapIntensity: 2, depthWrite: false }), "v");
export const malha = M => { const m = new T.Mesh(M.geo(), mat); m.castShadow = true; m.frustumCulled = false; return m; };
export function criarMacaco(id) {
  const h = M15[id] || M15.banze, f = h.forte ? 1.2 : 1, g = new T.Group(), q = new T.Group(); g.add(q); q.position.y = .62; const calca = h.capacete ? "#f07a1e" : h.moch ? "#8a6a3a" : h.forte ? "#6a6a34" : h.l;
  const T1 = new Molde(); T1.add(F.esfera(.33, 14, 10), h.p, [0, .3, 0], [0, 0, 0], [f, 1.12, .84]).add(F.esfera(.26, 12, 9), h.capacete ? "#f07a1e" : h.p2, [0, .3, -.12], [0, 0, 0], [f, 1.05, .72]).add(F.esfera(.3, 12, 8), calca, [0, .02, 0], [0, 0, 0], [f * 1.02, .62, .88]).add(F.toro(.22 * f, .075, 7, 16), h.l, [0, .6, 0], [1.5, 0, 0]).add(F.cone(.13, .3, 4), h.l, [0, .46, -.26], [Math.PI + .25, .785, 0], [1, 1, .5]).add(F.cone(.1, .4, 4), h.l, [.1, .52, .3], [2, 0, .3]);
  if (h.moch) { T1.add(F.caixa(.5, .5, .26), h.moch, [0, .34, .38]).add(F.cil(.12, .12, .58, 9), h.moch === "#4c9a35" ? "#3a7a2a" : "#6a5a2a", [0, .66, .38], [0, 0, 1.571]).add(F.caixa(.09, .46, .02), "#f2d08a", [-.13, .34, .52]).add(F.caixa(.09, .46, .02), "#f2d08a", [.13, .34, .52]); }
  if (h.capacete) T1.add(F.caixa(.46, .52, .24), "#f4f4f8", [0, .34, .36]).add(F.caixa(.2, .12, .03), "#e3262e", [0, .42, .49]);
  const tr = malha(T1); q.add(tr); const cab = new T.Group(); cab.position.set(0, .98, -.03); cab.scale.setScalar(.92); q.add(cab); cab.add(malha(cabeca(h))); if (h.capacete) { const v = new T.Mesh(F.esfera(.68, 18, 12), vidro); v.frustumCulled = false; cab.add(v); }
  /* braços e pernas com cotovelo e joelho */
  const membro = (x, y, c1, c2, L, r, pe) => { const a = new T.Group(); a.position.set(x, y, 0); const s = x < 0 ? -1 : 1; a.add(malha(new Molde().add(F.cil(r, r * .85, L, 8), c1, [0, -L / 2, 0]).add(F.esfera(r * 1.05, 8, 6), c1, [0, 0, 0]))); const b = new T.Group(); b.position.y = -L; a.add(b); const M = new Molde().add(F.esfera(r * .9, 8, 6), c1, [0, 0, 0]).add(F.cil(r * .85, r * .75, L, 8), pe ? h.p : c1, [0, -L / 2, 0]); if (pe) M.add(F.esfera(.135, 10, 7), c2, [0, -L, -.07], [0, 0, 0], [.95, .6, 1.5]); else M.add(F.esfera(r * 1.35, 9, 7), c2, [0, -L - .03, 0]); b.add(malha(M)); q.add(a); return [a, b]; };
  const mao = h.capacete ? "#f4f4f8" : h.r, br = h.capacete ? "#f07a1e" : h.p, tenis = h.capacete ? "#f4f4f8" : id === "tico" || id === "zeca" ? "#f4f4f8" : h.r, E = membro(-.33 * f, .5, br, mao, .27, .085 * f), D = membro(.33 * f, .5, br, mao, .27, .085 * f), PE = membro(-.15 * f, .02, calca, tenis, .27, .11 * f, 1), PD = membro(.15 * f, .02, calca, tenis, .27, .11 * f, 1);
  let rabo = null; if (!h.forte && !h.juba) { rabo = new T.Group(); rabo.position.set(0, .05, .24); rabo.add(malha(new Molde().add(F.cil(.045, .055, .5, 6), h.p, [0, .1, .2], [1.05, 0, 0]).add(F.toro(.16, .045, 6, 14, 4.6), h.p, [0, .36, .44], [0, 1.571, 0]))); q.add(rabo); }
  return { g, q, cab, tr, E, D, PE, PD, rabo, h, id };
}
/* pose: corre | pulo | rola | parado | cai */
export function pose(k, modo, t, v, dt) {
  const s = Math.sin, m = Math.min(1, dt * 16), vai = (o, x, z = 0) => { o.rotation.x += (x - o.rotation.x) * m; o.rotation.z += (z - o.rotation.z) * m; }; let qy = .62, qx = 0, ro = 0;
  if (modo === "corre") { const f = t * (9 + v * .3), a = s(f), b = s(f + Math.PI); vai(k.PE[0], a * 1.05); vai(k.PE[1], -Math.max(0, s(f - 1.4)) * 1.5); vai(k.PD[0], b * 1.05); vai(k.PD[1], -Math.max(0, s(f + Math.PI - 1.4)) * 1.5); vai(k.E[0], b * .95, -.18); vai(k.E[1], 1.35); vai(k.D[0], a * .95, .18); vai(k.D[1], 1.35); qy = .6 + Math.abs(s(f)) * .1; qx = -.2; k.q.rotation.y = a * .1; k.cab.rotation.x = .14; k.cab.rotation.z = s(f) * .04; }
  else if (modo === "pulo") { vai(k.PE[0], 1.1); vai(k.PE[1], -1.7); vai(k.PD[0], -.5); vai(k.PD[1], -.5); vai(k.E[0], 2.7, -.5); vai(k.E[1], .3); vai(k.D[0], 2.7, .5); vai(k.D[1], .3); qx = -.12; k.q.rotation.y = 0; }
  else if (modo === "rola") { vai(k.PE[0], 1.9); vai(k.PE[1], -2.3); vai(k.PD[0], 1.9); vai(k.PD[1], -2.3); vai(k.E[0], 1.3, .3); vai(k.E[1], 1.6); vai(k.D[0], 1.3, -.3); vai(k.D[1], 1.6); qy = .36; ro = 1; k.cab.rotation.x = -.7; }
  else if (modo === "festa") { const o = s(t * 9); vai(k.PE[0], .1, -.2); vai(k.PE[1], 0); vai(k.PD[0], .1, .2); vai(k.PD[1], 0); vai(k.E[0], 2.8, -.5 + o * .2); vai(k.E[1], .3); vai(k.D[0], 2.8, .5 - o * .2); vai(k.D[1], .3); qy = .64 + Math.abs(o) * .16; k.q.rotation.y = 0; k.cab.rotation.set(-.12, 0, o * .1); }
  else if (modo === "arranca") { vai(k.PE[0], 1.2); vai(k.PE[1], -.4); vai(k.PD[0], -1.1); vai(k.PD[1], -.5); vai(k.E[0], -1.2, -.3); vai(k.E[1], .3); vai(k.D[0], 1.9, .2); vai(k.D[1], .4); qy = .56; qx = -.6; k.cab.rotation.set(.5, 0, 0); }
  else if (modo === "dor") { vai(k.PE[0], .8, -.3); vai(k.PE[1], -.5); vai(k.PD[0], .5, .3); vai(k.PD[1], -.7); vai(k.E[0], 2, -1.1); vai(k.E[1], .5); vai(k.D[0], 2, 1.1); vai(k.D[1], .5); qx = .4; k.cab.rotation.set(-.3, 0, s(t * 30) * .1); }
  else if (modo === "cai") { vai(k.PE[0], .9, -.3); vai(k.PE[1], -.3); vai(k.PD[0], .7, .3); vai(k.PD[1], -.2); vai(k.E[0], 1.8, -1.2); vai(k.E[1], .2); vai(k.D[0], 1.8, 1.2); vai(k.D[1], .2); qy = .3; qx = 1.35; }
  else { vai(k.PE[0], 0, -.05); vai(k.PE[1], 0); vai(k.PD[0], 0, .05); vai(k.PD[1], 0); const o = s(t * 2.2) * .06, ac = t % 6 < 1.8; vai(k.E[0], o, -.2); vai(k.E[1], .25); vai(k.D[0], ac ? 2.6 : -o, ac ? .5 + s(t * 11) * .3 : .2); vai(k.D[1], ac ? .4 : .25); qy = .62 + s(t * 2.2) * .012; k.cab.rotation.set(0, s(t * .8) * .25, s(t * 1.1) * .07); k.q.rotation.y = 0; }
  k.q.position.y += (qy - k.q.position.y) * m; if (ro) { k.giro = (k.giro || 0) - dt * 15; k.q.rotation.x = k.giro; } else { k.giro = 0; k.q.rotation.x += (qx - k.q.rotation.x) * m; } if (k.rabo) { k.rabo.rotation.y = s(t * 7) * .35; k.rabo.rotation.x = s(t * 5) * .15; }
}
function bicho(corpo, cab, perna, y, dz, dx, rabo) { const g = new T.Group(), q = new T.Group(); g.add(q); q.position.y = y; q.add(malha(corpo)); const c = new T.Group(); c.position.set(0, cab.y, cab.z); c.add(malha(cab.M)); q.add(c); const P = [[-dx, -dz], [dx, -dz], [-dx, dz], [dx, dz]].map(p => { const a = new T.Group(); a.position.set(p[0], -.1, p[1]); a.add(malha(perna)); q.add(a); return a; }); let r = null; if (rabo) { r = new T.Group(); r.position.set(0, .15, dz + .3); r.add(malha(rabo)); q.add(r); } return { g, q, c, P, r, y }; }
export function criarOnca() {
  const o = "#f0a63a", p = "#3a2010", b = "#fff0d4", C = new Molde(); C.add(F.esfera(.42, 14, 10), o, [0, 0, 0], [0, 0, 0], [.9, .88, 1.9]).add(F.esfera(.4, 12, 9), o, [0, .06, -.5], [0, 0, 0], [.98, .95, .9]).add(F.esfera(.3, 10, 8), b, [0, -.17, -.1], [0, 0, 0], [.85, .7, 2]);
  for (let i = 0; i < 26; i++) { const z = -.75 + (i % 9) * .18, a = (i % 3 - 1) * .75 + (i % 2) * .3 - .1, R = .385; C.add(F.esfera(.07, 6, 4), p, [Math.sin(a) * R * .95, Math.cos(a) * R * .93 * Math.sqrt(Math.max(.2, 1 - z * z / .72)) + .01, z], [0, 0, -a], [1, .35, 1.25]); }
  const M = new Molde(); M.add(F.esfera(.36, 14, 10), o, [0, 0, 0], [0, 0, 0], [1.05, .95, .95]).add(F.esfera(.2, 10, 8), b, [0, -.12, -.27], [0, 0, 0], [1.2, .8, .8]).add(F.esfera(.07, 7, 5), "#e8607a", [0, -.05, -.43], [0, 0, 0], [1.1, .7, .6]).add(F.caixa(.24, .035, .05), "#5a1a14", [0, -.18, -.41]);
  for (const s of [-1, 1]) { M.add(F.esfera(.13, 8, 6), o, [s * .27, .28, .04], [0, 0, 0], [1, 1, .5]).add(F.esfera(.08, 7, 5), p, [s * .27, .28, -.02], [0, 0, 0], [1, 1, .5]).add(F.esfera(.085, 9, 7), "#ffe95a", [s * .14, .08, -.3], [0, 0, 0], [1, 1, .5]).add(F.esfera(.045, 7, 5), "#101010", [s * .13, .07, -.34], [0, 0, 0], [.6, 1.2, .5]).add(F.caixa(.18, .045, .06), p, [s * .15, .18, -.31], [0, 0, s * .42]).add(F.cone(.03, .12, 5), "#ffffff", [s * .08, -.22, -.4], [Math.PI, 0, 0]); for (let i = 0; i < 4; i++) M.add(F.esfera(.045, 5, 4), p, [s * (.1 + (i % 2) * .14), .3 - (i >> 1) * .1, .05 + (i >> 1) * .12], [0, 0, 0], [1, .6, 1]); }
  const L = new Molde().add(F.cil(.12, .085, .5, 8), o, [0, -.22, 0]).add(F.esfera(.125, 8, 6), b, [0, -.46, -.05], [0, 0, 0], [1, .65, 1.35]).add(F.esfera(.05, 5, 4), p, [.09, -.18, 0]).add(F.esfera(.05, 5, 4), p, [-.09, -.26, 0]);
  const R = new Molde(); for (let i = 0; i < 6; i++) R.add(F.esfera(.075, 7, 5), i % 2 ? p : o, [0, .05 + i * .09, i * .13], [0, 0, 0], [.9, .9, 1.4]); return bicho(C, { M, y: .28, z: -.92 }, L, .62, .55, .22, R);
}
export function criarJavali() {
  const o = "#7a4424", e = "#4a2614", C = new Molde(); C.add(F.esfera(.62, 14, 10), o, [0, .12, 0], [0, 0, 0], [.98, .95, 1.5]).add(F.esfera(.6, 12, 9), "#8a5230", [0, .22, -.45], [0, 0, 0], [1, 1, .9]); for (let i = 0; i < 9; i++) C.add(F.cone(.14, .42, 5), e, [(i % 2 - .5) * .14, .8 - Math.abs(i - 3) * .045, -.8 + i * .2], [.7, 0, 0]);
  const M = new Molde(); M.add(F.esfera(.46, 13, 10), o, [0, 0, 0], [0, 0, 0], [1, .95, 1]).add(F.cil(.22, .27, .36, 12), "#a8643c", [0, -.12, -.46], [1.571, 0, 0]).add(F.cil(.225, .225, .05, 12), "#d88a6a", [0, -.12, -.65], [1.571, 0, 0]);
  for (const s of [-1, 1]) M.add(F.esfera(.045, 6, 5), e, [s * .08, -.12, -.675]).add(F.cone(.15, .36, 5), e, [s * .32, .4, 0], [0, 0, -s * .5]).add(F.esfera(.09, 8, 6), "#ffffff", [s * .2, .13, -.38]).add(F.esfera(.05, 6, 5), "#a01010", [s * .19, .12, -.45]).add(F.caixa(.24, .07, .08), e, [s * .2, .25, -.4], [0, 0, s * .45]).add(F.cone(.06, .34, 6), "#fff4dc", [s * .26, -.12, -.52], [-.35, 0, -s * .35]);
  const L = new Molde().add(F.cil(.15, .11, .5, 7), e, [0, -.22, 0]).add(F.cil(.12, .13, .12, 7), "#1c1210", [0, -.5, 0]); return bicho(C, { M, y: .2, z: -1.05 }, L, .66, .55, .32, null);
}
export function galopa(b, t, v) { const f = t * v; b.P.forEach((p, i) => { p.rotation.x = Math.sin(f + (i > 1 ? 2.4 : 0) + (i % 2) * .5) * .95; }); b.q.position.y = b.y + Math.abs(Math.sin(f)) * .16; b.q.rotation.x = Math.sin(f + .6) * .13; b.c.rotation.x = -Math.sin(f + .6) * .1; if (b.r) b.r.rotation.x = Math.sin(f * .5) * .4; }
