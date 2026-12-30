/* Peças 3D compartilhadas: formas, plantas e materiais. Tudo é gerado por código. */
import * as T from "../three.module.min.js";
export const LARG = 7, PASSO = 1.5;
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const cl = (v, a, b) => v < a ? a : v > b ? b : v, ss = (a, b, v) => { const t = cl((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export { cl, ss };

/* junta várias formas coloridas em uma malha só (menos trabalho para o celular) */
export class Molde {
  constructor() { this.p = []; this.n = []; this.c = []; }
  add(geo, cor, pos = [0, 0, 0], rot = [0, 0, 0], esc = 1, pai = null) {
    const g = geo.index ? geo.toNonIndexed() : geo, m = new T.Matrix4().compose(new T.Vector3(...pos), new T.Quaternion().setFromEuler(new T.Euler(...rot)), Array.isArray(esc) ? new T.Vector3(...esc) : new T.Vector3(esc, esc, esc));
    if (pai) m.premultiply(pai);
    const nm = new T.Matrix3().getNormalMatrix(m), P = g.attributes.position, N = g.attributes.normal, v = new T.Vector3(), c = new T.Color(cor);
    for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(v.x, v.y, v.z); v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z); { const k = .8 + .2 * ss(-1, .5, v.y); this.c.push(c.r * k, c.g * k, c.b * k); } }
    return this;
  }
  junta(M, pos = [0, 0, 0], ry = 0, e = 1) { const c = Math.cos(ry), s = Math.sin(ry); for (let i = 0; i < M.p.length; i += 3) { const x = M.p[i] * e, y = M.p[i + 1] * e, z = M.p[i + 2] * e, a = M.n[i], d = M.n[i + 2]; this.p.push(x * c + z * s + pos[0], y + pos[1], -x * s + z * c + pos[2]); this.n.push(a * c + d * s, M.n[i + 1], -a * s + d * c); this.c.push(M.c[i], M.c[i + 1], M.c[i + 2]); } return this; }
  geo() { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3)); g.setAttribute("color", new T.Float32BufferAttribute(this.c, 3)); return g; }
}
export const F = {
  esfera: (r = 1, a = 14, b = 10) => new T.SphereGeometry(r, a, b), caixa: (x, y, z) => new T.BoxGeometry(x, y, z), cone: (r, h, s = 8) => new T.ConeGeometry(r, h, s),
  cil: (a, b, h, s = 12) => new T.CylinderGeometry(a, b, h, s), toro: (R, r, a = 8, b = 20, arc = Math.PI * 2) => new T.TorusGeometry(R, r, a, b, arc), pedra: (r = 1, d = 0) => new T.IcosahedronGeometry(r, d), dode: (r = 1) => new T.DodecahedronGeometry(r, 0)
};
export function tela(w, h, fn) { const c = document.createElement("canvas"); c.width = w; c.height = h; fn(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; }

/* ruído suave para morros */
export function ruido(seed) { const r = rng(seed), G = []; for (let i = 0; i < 4096; i++) G.push(r() * 2 - 1); const g = (x, y) => G[((x & 63) + (y & 63) * 64)]; const n = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = ss(0, 1, x - X), v = ss(0, 1, y - Y); return (g(X, Y) * (1 - u) + g(X + 1, Y) * u) * (1 - v) + (g(X, Y + 1) * (1 - u) + g(X + 1, Y + 1) * u) * v; }; return (x, y) => n(x, y) + .5 * n(x * 2.1, y * 2.1) + .25 * n(x * 4.3, y * 4.3); }

export const vento = { value: 0 }, solU = { value: new T.Vector3(0, 1, 0) }, solC = { value: new T.Color() }, curva = { value: new T.Vector2() };
/* o mundo inteiro se curva para longe: a trilha faz curva sem o jogo precisar fazer */
export const DOBRA = "{float dd=max(0.,-mvPosition.z-4.);dd*=dd;mvPosition.xyz+=mat3(viewMatrix)*vec3(uCurva.x*dd,-uCurva.y*dd,0.);gl_Position=projectionMatrix*mvPosition;}";
export function dobra(m, tag = "") { const f = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { if (f) f.call(m, s, r); s.uniforms.uCurva = curva; s.uniforms.uT = vento; let v = s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n" + DOBRA); if (tag === "folha") v = v.replace("#ifdef USE_INSTANCING\nvec3 ip", "float bx=max(0.,position.y-1.2);transformed.x+=sin(uT*1.6+position.x*.35+position.z*.3)*bx*.035;\n#ifdef USE_INSTANCING\nvec3 ip"); s.vertexShader = "uniform vec2 uCurva;\n" + v; }; m.customProgramCacheKey = () => "dobra-" + tag; return m; }
export function matFolha() { const m = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); m.onBeforeCompile = s => { s.uniforms.uT = vento; s.vertexShader = "uniform float uT;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 ip=vec3(instanceMatrix[3][0],0.,instanceMatrix[3][2]);\nfloat ba=max(0.,position.y-.4);\ntransformed.x+=sin(uT*1.7+ip.x*.13+ip.z*.09)*ba*.035;transformed.z+=cos(uT*1.3+ip.x*.1)*ba*.025;\n#endif"); s.uniforms.uSol = solU; s.uniforms.uSolC = solC; s.fragmentShader = "uniform vec3 uSol,uSolC;\n" + s.fragmentShader.replace("#include <opaque_fragment>", "vec3 sv=normalize((viewMatrix*vec4(uSol,0.)).xyz);float ct=max(0.,dot(-normalize(vViewPosition),sv));float tr=max(0.,dot(-normal,sv));outgoingLight+=diffuseColor.rgb*uSolC*(pow(ct,5.)*.75+tr*.16);\n#include <opaque_fragment>"); }; return m; }

/* ---------- modelos das plantas e enfeites ---------- */
function folhaPalma(M, cor, cor2, pos, ang, comp) { const g = new T.BufferGeometry(), v = [], N = 5; let py = 0, px = 0; const pts = []; for (let i = 0; i <= N; i++) { const t = i / N; pts.push([t * comp, Math.sin(t * 2.3) * comp * .26 - t * t * comp * .42, Math.sin(Math.PI * (.12 + t * .86)) * comp * .2]); } for (let i = 0; i < N; i++) { const a = pts[i], b = pts[i + 1]; for (const s of [1, -1]) { const q = [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1] - b[2] * .5, s * b[2]], [a[0], a[1] - a[2] * .5, s * a[2]]]; const t = s > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]; t.forEach(k => v.push(...q[k])); } } g.setAttribute("position", new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); M.add(g, cor, pos, [0, ang, 0]); }
export const PLANTAS = {
  palma(c) { const M = new Molde(); let x = 0; for (let i = 0; i < 7; i++) { M.add(F.cil(.2 - i * .012, .27 - i * .012, 1.05, 7), i % 2 ? "#a87845" : "#8f6236", [x, .5 + i * .95, 0], [0, 0, -.06 - i * .012]); x += .06 + i * .022; } const y = 6.9; for (let i = 0; i < 9; i++) folhaPalma(M, i % 2 ? "#3fa83a" : "#5cc643", "", [x, y, 0], i * .698, 3.3 + (i % 3) * .3); for (let i = 0; i < 4; i++) M.add(F.esfera(.24, 7, 6), "#7a4a22", [x + Math.cos(i * 1.6) * .32, y - .3, Math.sin(i * 1.6) * .32]); return M; },
  selva() { const M = new Molde(); M.add(F.cil(.34, .55, 4.4, 8), "#7a4c28", [0, 2.1, 0]); for (let i = 0; i < 4; i++) M.add(F.cone(.3, 1.3, 5), "#7a4c28", [Math.cos(i * 1.57) * .5, .35, Math.sin(i * 1.57) * .5], [Math.sin(i * 1.57) * .7, 0, -Math.cos(i * 1.57) * .7]);
    [[0, 5.4, 0, 2.3, "#2f9a34"], [1.5, 4.7, .5, 1.5, "#278a30"], [-1.4, 4.8, -.6, 1.6, "#2a9032"], [.2, 4.6, -1.5, 1.4, "#278a30"], [-.3, 4.7, 1.5, 1.4, "#319c35"], [.3, 6.7, .2, 1.5, "#55bd3f"], [-.9, 6.1, .7, 1.1, "#49b33b"]].forEach(q => M.add(F.pedra(q[3], 1), q[4], [q[0], q[1], q[2]], [q[0], q[2], 0], [1, .82, 1])); return M; },
  seca() { const M = new Molde(); M.add(F.cil(.2, .42, 3.6, 6), "#2f2230", [0, 1.7, 0], [0, 0, .08]); [[.5, 3.3, 0, -.7], [-.6, 3, .2, .8], [.1, 4, -.3, -.1], [-.2, 2.5, -.5, .5]].forEach((q, i) => { M.add(F.cil(.06, .16, 2, 5), "#3a2a38", [q[0], q[1], q[2]], [i % 2 ? .5 : -.4, 0, q[3]]); M.add(F.pedra(.62, 0), i % 2 ? "#a03cff" : "#ff5a2a", [q[0] * 2.4, q[1] + .9, q[2] * 2.6]); }); return M; },
  cristal() { const M = new Molde(); [[0, 1.5, 0, .5, 3.2, 0, "#6ad8ff"], [.7, .9, .2, .35, 2, -.4, "#8f7aff"], [-.6, .8, .3, .32, 1.8, .4, "#4ab8ff"], [.1, .7, -.7, .3, 1.6, .1, "#c07aff"]].forEach(q => { M.add(F.cil(q[3], q[3] * .8, q[4], 6), q[6], [q[0], q[1], q[2]], [0, 0, q[5]]); M.add(F.cone(q[3], q[3] * 1.6, 6), "#d8f4ff", [q[0] - Math.sin(q[5]) * (q[4] / 2 + q[3] * .8), q[1] + Math.cos(q[5]) * (q[4] / 2 + q[3] * .8), q[2]], [0, 0, q[5]]); }); return M; },
  arbusto(t) { const M = new Molde(), c = t.noite ? ["#5a2f6a", "#713c86", "#8a4aa0"] : t.praia ? ["#4f9a4a", "#66b355", "#83c764"] : ["#2f8f33", "#3fa63a", "#62c047"]; [[0, .5, 0, .8], [.7, .38, .2, .55], [-.65, .4, -.1, .6], [.1, .4, .65, .5]].forEach((q, i) => M.add(F.pedra(q[3], i ? 0 : 1), c[i % 3], [q[0], q[1], q[2]], [i, i, 0], [1, .85, 1])); return M; },
  samambaia(t) { const M = new Molde(); for (let i = 0; i < 7; i++) folhaPalma(M, t.noite ? (i % 2 ? "#8a3a6a" : "#a84a7a") : i % 2 ? "#3aa03f" : "#5fc24a", "", [0, .15, 0], i * .9, 1.15 + (i % 3) * .2); return M; },
  capim(t) { const M = new Molde(); for (let i = 0; i < 5; i++) { const a = i * 1.26; M.add(F.cone(.06, .62 + (i % 3) * .14, 3), t.noite ? (i % 2 ? "#7a5a9a" : "#9a72b8") : t.praia ? (i % 2 ? "#b8b04a" : "#d0c65c") : i % 2 ? "#4fb032" : "#82d64c", [Math.cos(a) * .14, .3, Math.sin(a) * .14], [Math.sin(a) * .35, 0, -Math.cos(a) * .35]); } return M; },
  flor(t, i) { const M = new Molde(), c = t.flores[i % t.flores.length]; M.add(F.cil(.025, .03, .5, 4), t.noite ? "#6a5a8a" : "#3f9a34", [0, .25, 0]); for (let k = 0; k < 5; k++) M.add(F.esfera(.11, 6, 4), c, [Math.cos(k * 1.257) * .13, .52, Math.sin(k * 1.257) * .13], [0, 0, 0], [1, .5, 1]); M.add(F.esfera(.075, 6, 4), "#ffe27a", [0, .56, 0]); return M; },
  pedra(t) { const M = new Molde(); M.add(F.dode(1), t.rocha, [0, .5, 0], [.4, .7, .2], [1.2, .85, 1]); M.add(F.dode(.5), t.rocha, [1.1, .25, .5], [1, 0, .4]); if (!t.noite) M.add(F.pedra(.7, 0), "#6fae4a", [-.1, 1.08, 0], [.3, 0, 0], [1.1, .28, .9]); return M; },
  tocha(t) { const M = new Molde(); M.add(F.cil(.09, .13, 2.5, 6), "#6f4526", [0, 1.25, 0]); for (let i = 0; i < 3; i++) M.add(F.toro(.13, .035, 5, 9), "#d9b26a", [0, 1.7 + i * .2, 0], [1.57, 0, 0]); M.add(F.cil(.26, .15, .42, 7), "#4a2f1c", [0, 2.55, 0]); return M; },
  chama() { const M = new Molde(); M.add(F.cone(.24, .8, 7), "#ff7a1a", [0, 3.05, 0]); M.add(F.cone(.14, .52, 6), "#ffe45a", [0, 2.96, .02]); return M; }
};

