/* CÂMERA: arrastar, girar e aproximar, com movimento macio. */
const cl = (v, a, b) => v < a ? a : v > b ? b : v;
export class Camera {
  constructor(cam, lote) { this.cam = cam; this.lote = lote; const e = innerWidth < innerHeight; this.d = { x: 10, z: 7.4, giro: .36, incl: .76, dist: e ? 42 : 25, y: 0 }; this.a = { ...this.d, dist: this.d.dist * 1.5, giro: this.d.giro + .5 }; this.tec = {}; this.aplica(); }
  get dir() { return [Math.sin(this.a.giro), Math.cos(this.a.giro)]; }
  get alvo() { return this.a; }
  move(dx, dy) { /* em pixels da tela */ const k = this.a.dist * Math.tan(this.cam.fov * Math.PI / 360) * 2 / innerHeight, s = Math.sin(this.a.giro), c = Math.cos(this.a.giro), v = dy * k / Math.sin(this.a.incl), h = dx * k; this.vai(this.d.x - h * c - v * s, this.d.z + h * s - v * c); }
  vai(x, z) { this.d.x = cl(x, -4, this.lote.w + 4); this.d.z = cl(z, -4, this.lote.d + 6); }
  gira(a, b = 0) { this.d.giro += a; this.d.incl = cl(this.d.incl + b, .52, 1.35); }
  quarto(s) { const q = Math.PI / 4; this.d.giro = Math.round((this.d.giro + s * q) / q) * q + .0; if (Math.abs(this.d.giro % (Math.PI / 2)) < .01) this.d.giro += .16 * s; }
  zoom(f) { this.d.dist = cl(this.d.dist * f, 9, innerWidth < innerHeight ? 66 : 50); }
  passo(dt) { const T = this.tec, v = 620 * dt; if (T.w) this.move(0, v); if (T.s) this.move(0, -v); if (T.a) this.move(v, 0); if (T.d) this.move(-v, 0); if (T.q) this.gira(-dt * 1.7); if (T.e) this.gira(dt * 1.7); const k = 1 - Math.exp(-dt * 11); for (const n in this.d) this.a[n] += (this.d[n] - this.a[n]) * k; this.aplica(); }
  aplica() { const a = this.a, h = Math.cos(a.incl) * a.dist; this.cam.position.set(a.x + Math.sin(a.giro) * h, Math.sin(a.incl) * a.dist + a.y, a.z + Math.cos(a.giro) * h); this.cam.lookAt(a.x, .4 + a.y, a.z); this.cam.updateMatrixWorld(); }
}
