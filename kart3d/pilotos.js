/* Karts, os 15 macacos, a Kombi e os itens, modelados por código. Frente do kart = -z. */
import * as T from "../three.module.min.js";
import { Molde, F, tela } from "./mundo.js";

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
const mat = new T.MeshLambertMaterial({ vertexColors: true }), pint = new T.MeshStandardMaterial({ vertexColors: true, roughness: .26, metalness: .25, envMapIntensity: 1.25 });
const fogo = new T.MeshBasicMaterial({ vertexColors: true }); fogo.color.setScalar(2.4);
const vidro = new T.MeshStandardMaterial({ color: "#e8f8ff", transparent: true, opacity: .3, roughness: .05, metalness: .5, envMapIntensity: 2, depthWrite: false });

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
function corpo(h) {
  const M = new Molde(), f = h.forte ? 1.22 : 1; M.add(F.esfera(.4, 14, 10), h.p, [0, .02, .1], [0, 0, 0], [f, 1.12, .88]).add(F.esfera(.3, 12, 9), h.capacete ? "#f07a1e" : h.p2, [0, .02, -.1], [0, 0, 0], [f * .95, 1.1, .75]);
  M.add(F.toro(.27 * f, .085, 7, 16), h.l, [0, .37, .05], [1.45, 0, 0]).add(F.cone(.15, .34, 4), h.l, [0, .2, -.27], [Math.PI + .25, .785, 0], [1, 1, .5]);
  for (const s of [-1, 1]) { M.add(F.cil(.1 * f, .125 * f, .56, 8), h.capacete ? "#f07a1e" : h.p, [s * .38 * f, .1, -.2], [-1.05, 0, s * .3]); M.add(F.esfera(.125 * f, 9, 7), h.capacete ? "#f4f4f8" : h.r, [s * .26, 0, -.48]); }
  if (h.moch) M.add(F.caixa(.52, .5, .24), h.moch, [0, .1, .5]).add(F.cil(.12, .12, .58, 9), h.moch, [0, .42, .5], [0, 0, 1.571]).add(F.caixa(.1, .4, .02), "#f2d08a", [0, .1, .625]);
  /* cauda enrolada */
  if (!h.forte && !h.juba) { M.add(F.cil(.055, .055, .5, 6), h.p, [.36, -.05, .52], [.5, 0, -.9]).add(F.toro(.16, .055, 6, 14, 4.6), h.p, [.62, .22, .62], [0, .4, .3]); }
  return M;
}
function chassi(h) {
  const M = new Molde(), k = h.k, d = h.k2, e = "#22222a", c = "#a8acb8"; M.add(F.caixa(1.02, .2, 2.05), e, [0, .3, .02]);
  M.add(F.caixa(1, .26, .95), k, [0, .44, -.62], [.07, 0, 0]).add(F.cil(.5, .5, 1, 14), k, [0, .39, -1.06], [0, 0, 1.571], [.36, 1, .56]).add(F.caixa(.34, .035, .95), d, [0, .585, -.62], [.07, 0, 0]);
  for (const s of [-1, 1]) M.add(F.caixa(.3, .3, 1.12), k, [s * .6, .42, .12]).add(F.cil(.15, .15, 1.12, 9), k, [s * .6, .56, .12], [1.571, 0, 0]).add(F.caixa(.06, .1, 1), d, [s * .765, .46, .12]).add(F.esfera(.115, 9, 7), "#fff7cf", [s * .3, .47, -1.24], [0, 0, 0], [1, 1, .6]).add(F.caixa(.2, .1, .06), "#ff2a1e", [s * .36, .5, 1.07]).add(F.cil(.075, .095, .5, 9), c, [s * .2, .5, 1.16], [1.35, 0, 0]).add(F.cil(.05, .05, .08, 8), "#121216", [s * .2, .56, 1.42], [1.35, 0, 0]).add(F.cil(.05, .05, .42, 6), c, [s * .52, .8, .98], [-.2, 0, 0]);
  M.add(F.caixa(.95, .36, .5), e, [0, .52, .82]).add(F.caixa(.6, .2, .34), c, [0, .72, .86]).add(F.caixa(1.42, .07, .36), k, [0, 1.04, 1.03], [-.16, 0, 0]).add(F.caixa(1.42, .03, .12), d, [0, 1.09, .92], [-.16, 0, 0]);
  M.add(F.caixa(.66, .12, .6), "#2c2c36", [0, .5, .32]).add(F.caixa(.66, .62, .13), "#2c2c36", [0, .82, .63], [-.18, 0, 0]).add(F.cil(.035, .035, .5, 6), c, [0, .72, -.4], [.95, 0, 0]).add(F.toro(.19, .04, 7, 16), "#16161c", [0, .86, -.24], [.6, 0, 0]);
  M.add(F.caixa(1.24, .09, .14), c, [0, .27, -1.33]).add(F.caixa(1.2, .09, .12), c, [0, .3, 1.2]);
  /* emblema de banana no bico */
  M.add(F.toro(.17, .055, 7, 10, 2.4), "#ffe04a", [0, .625, -.62], [-1.5, 0, .4]);
  return M;
}
const rodaG = {}; function roda(R, W, d) { const k = R + d; if (rodaG[k]) return rodaG[k]; const M = new Molde(); M.add(F.cil(R, R, W, 18), "#1b1b21", [0, 0, 0], [0, 0, 1.571]).add(F.cil(R * .93, R * .93, W * 1.07, 18), "#2e2e37", [0, 0, 0], [0, 0, 1.571]).add(F.cil(R * .58, R * .58, W * 1.12, 12), "#e4e6ec", [0, 0, 0], [0, 0, 1.571]).add(F.cil(R * .2, R * .2, W * 1.2, 8), d, [0, 0, 0], [0, 0, 1.571]); for (let i = 0; i < 5; i++) { const a = i * 1.2566; M.add(F.caixa(W * 1.15, R * .42, R * .15), "#5a5c68", [0, Math.cos(a) * R * .34, Math.sin(a) * R * .34], [a, 0, 0]); } for (let i = 0; i < 12; i++) { const a = i * .5236; M.add(F.caixa(W * .98, R * .08, R * .2), "#101014", [0, Math.cos(a) * R, Math.sin(a) * R], [a, 0, 0]); } rodaG[k] = M.geo(); rodaG[k].userData.fica = 1; return rodaG[k]; }
export function criarKart(id, sombra = true) {
  const h = M15[id] || M15.banze, g = new T.Group(), corpoG = new T.Group(); g.add(corpoG); const ch = new T.Mesh(chassi(h).geo(), pint); corpoG.add(ch); const pil = new T.Group(); pil.position.set(0, .92, .3); corpoG.add(pil); const co = new T.Mesh(corpo(h).geo(), mat); pil.add(co); const cab = new T.Group(); cab.position.set(0, .82, .0); cab.scale.setScalar(1.12); pil.add(cab); const cm = new T.Mesh(cabeca(h).geo(), mat); cab.add(cm); if (h.capacete) cab.add(new T.Mesh(F.esfera(.68, 20, 14), vidro));
  const rodas = [], fr = []; [[-.68, .3, -.86, .3, .27], [.68, .3, -.86, .3, .27], [-.74, .36, .84, .36, .36], [.74, .36, .84, .36, .36]].forEach((q, i) => { const pv = new T.Group(); pv.position.set(q[0], q[1], q[2]); const w = new T.Mesh(roda(q[3], q[4], h.k2), mat); pv.add(w); g.add(pv); rodas.push(w); if (i < 2) fr.push(pv); w.castShadow = sombra; });
  [ch, co, cm].forEach(m => { m.castShadow = sombra; });
  const esc = new T.Mesh(F.esfera(1.75, 22, 16), new T.MeshPhongMaterial({ color: "#6fe4ff", emissive: "#1f9fd8", transparent: true, opacity: .3, shininess: 140, depthWrite: false })); esc.position.y = .95; esc.visible = false; g.add(esc);
  const fg = [-1, 1].map(s => { const m = new T.Mesh(new Molde().add(F.cone(.2, 1.1, 9), "#ff7a1a", [0, .5, 0]).add(F.cone(.11, .8, 8), "#fff09a", [0, .42, 0]).geo(), fogo); m.position.set(s * .2, .56, 1.42); m.rotation.x = 1.45; m.visible = false; g.add(m); return m; });
  const som = new T.Mesh(new T.PlaneGeometry(2.3, 3.2), new T.MeshBasicMaterial({ map: manchaTx(), transparent: true, depthWrite: false, opacity: .5, polygonOffset: true, polygonOffsetFactor: -3 })); som.rotation.x = -Math.PI / 2; som.position.y = .06;
  return { g, corpoG, pil, cab, rodas, fr, esc, fg, som, h, id };
}
let mTx; function manchaTx() { return mTx || (mTx = tela(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 4, 32, 32, 31); g.addColorStop(0, "rgba(0,0,0,.85)"); g.addColorStop(.6, "rgba(0,0,0,.5)"); g.addColorStop(1, "rgba(0,0,0,0)"); c.fillStyle = g; c.fillRect(0, 0, 64, 64); })); }
export function criarKombi() {
  const M = new Molde(), o = "#ee7420", b = "#fbf5e8", e = "#1f1f26"; M.add(F.caixa(2, 1, 4.1), o, [0, .95, 0]).add(F.caixa(1.94, .95, 3.9), b, [0, 1.85, .03]).add(F.cil(.96, .96, 3.8, 16), b, [0, 2.2, .03], [1.571, 0, 0], [1, 1, .42]).add(F.caixa(2.04, .1, 4.14), "#ffd23f", [0, 1.42, 0]);
  for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) M.add(F.caixa(.05, .5, .76), "#8fd0ee", [s * .97, 1.92, -1.42 + i * .94]); M.add(F.esfera(.2, 12, 8), "#fff7cf", [s * .68, 1.08, -2.04], [0, 0, 0], [1, 1, .4]).add(F.caixa(.2, .3, .06), "#ff2a1e", [s * .84, 1.08, 2.06]); for (const z of [-1.3, 1.3]) M.add(F.cil(.42, .42, .3, 16), e, [s * .92, .44, z], [0, 0, 1.571]).add(F.cil(.22, .22, .34, 12), "#e8e8ee", [s * .92, .44, z], [0, 0, 1.571]); }
  for (const s of [-1, 1]) M.add(F.caixa(.84, .56, .05), "#8fd0ee", [s * .46, 1.92, -1.95]); M.add(F.caixa(1.5, .52, .05), "#8fd0ee", [0, 1.95, 2]).add(F.cone(.8, .75, 3), b, [0, 1.02, -2.06], [1.571, Math.PI, 0], [1, .06, .9]).add(F.cil(.26, .26, .06, 16), "#ffd23f", [0, 1.12, -2.1], [1.571, 0, 0]).add(F.caixa(2.1, .16, .2), "#d6d8e0", [0, .55, -2.1]).add(F.caixa(2.1, .16, .2), "#d6d8e0", [0, .55, 2.1]);
  M.add(F.caixa(1.7, .07, 3), "#7a4c28", [0, 2.68, .1]); [["#e3362b", -.4, -.8], ["#2e6fd0", .35, -.2], ["#4c9a35", -.3, .5]].forEach(q => M.add(F.caixa(.7, .4, .55), q[0], [q[1], 2.92, q[2]])); M.add(F.cil(.2, .2, 1.3, 9), "#ffc21f", [.1, 2.95, 1.2], [0, 0, 1.571]);
  const m = new T.Mesh(M.geo(), mat); m.castShadow = true; const g = new T.Group(); g.add(m); return g;
}
export const ITENS = {
  casca() { const M = new Molde(); M.add(F.cone(.13, .3, 6), "#ffe04a", [0, .42, 0]); for (let i = 0; i < 4; i++) { const a = i * 1.571 + .4; M.add(F.esfera(.22, 8, 6), i % 2 ? "#ffd23f" : "#ffe676", [Math.cos(a) * .34, .16, Math.sin(a) * .34], [0, -a, -.5], [1.5, .34, .75]).add(F.esfera(.1, 6, 5), "#7a4a1a", [Math.cos(a) * .64, .06, Math.sin(a) * .64], [0, 0, 0], [1, .6, 1]); } return M; },
  coco() { const M = new Molde(); M.add(F.esfera(.42, 14, 10), "#6b3f20", [0, 0, 0]); for (let i = 0; i < 3; i++) M.add(F.esfera(.075, 7, 6), "#24140a", [Math.cos(i * 2.1) * .13, .1 + Math.sin(i * 2.1) * .13, -.39]); M.add(F.cil(.03, .03, .3, 5), "#d8b06a", [0, .52, 0], [0, 0, .3]).add(F.pedra(.1, 0), "#ff7a1a", [-.05, .7, 0]); return M; },
  banana() { const M = new Molde(); M.add(F.toro(.38, .13, 8, 12, 2.3), "#ffd92e", [0, -.05, 0], [0, 0, 3.55]).add(F.cone(.1, .18, 6), "#7a4a1a", [-.34, -.23, 0], [0, 0, 2.2]).add(F.cone(.1, .18, 6), "#8a9a2a", [.36, -.2, 0], [0, 0, -1.4]); return M; },
  cone() { const M = new Molde(); M.add(F.caixa(.9, .1, .9), "#d8481a", [0, .05, 0]).add(F.cone(.34, 1.05, 12), "#ff7a1a", [0, .6, 0]).add(F.cil(.17, .235, .2, 12), "#ffffff", [0, .62, 0]); return M; },
  oleo() { const M = new Molde(); [[0, 0, 1.2], [.7, .3, .7], [-.6, -.35, .75], [.1, -.7, .6]].forEach(q => M.add(F.cil(q[2], q[2], .02, 16), "#17131f", [q[0], .06, q[1]])); M.add(F.cil(.35, .35, .02, 12), "#6a4fae", [-.2, .075, .2]).add(F.cil(.2, .2, .02, 10), "#3a8ab0", [.45, .075, -.2]); return M; }
};
export function matItem() { return mat; }
