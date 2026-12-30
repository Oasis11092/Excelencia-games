/* Efeitos de imagem: reflexo na água, brilho, raios de sol, foco, borrão de velocidade e cor.
   Tudo em resolução reduzida para caber no celular. */
import * as T from "../three.module.min.js";
const VS = "varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}";
const passe = (fs, uniforms) => new T.ShaderMaterial({ vertexShader: VS, fragmentShader: "varying vec2 u;\n" + fs, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
const alvo = (o = {}) => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false, ...o });

export function criarEfeitos(ren) {
  const cena = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1), quad = new T.Mesh(new T.PlaneGeometry(2, 2)); quad.frustumCulled = false; cena.add(quad);
  const prin = alvo({ depthBuffer: true, samples: 4 }); prin.depthTexture = new T.DepthTexture(4, 4); prin.depthTexture.type = T.UnsignedIntType;
  const q1 = alvo(), q2 = alvo(), o1 = alvo(), o2 = alvo(), d1 = alvo(), d2 = alvo(), ra = alvo();
  const u = v => ({ value: v }), px = new T.Vector2();
  const claro = passe("uniform sampler2D t,z;uniform vec2 p;void main(){vec3 c=min(vec3(6.),(texture2D(t,u+p*vec2(-1,-1)).rgb+texture2D(t,u+p*vec2(1,-1)).rgb+texture2D(t,u+p*vec2(-1,1)).rgb+texture2D(t,u+p).rgb)*.25);float l=max(c.r,max(c.g,c.b));float ceu=step(.99999,texture2D(z,u).r);gl_FragColor=vec4(c*smoothstep(1.02,1.9,l),ceu*min(1.6,l));}", { t: u(null), z: u(null), p: u(new T.Vector2()) });
  const copia = passe("uniform sampler2D t;uniform vec2 p;void main(){gl_FragColor=min(vec4(4.),(texture2D(t,u+p*vec2(-1,-1))+texture2D(t,u+p*vec2(1,-1))+texture2D(t,u+p*vec2(-1,1))+texture2D(t,u+p))*.25);}", { t: u(null), p: u(new T.Vector2()) });
  const borra = passe("uniform sampler2D t;uniform vec2 p;void main(){vec4 c=texture2D(t,u)*.227;c+=(texture2D(t,u+p*1.385)+texture2D(t,u-p*1.385))*.3162;c+=(texture2D(t,u+p*3.231)+texture2D(t,u-p*3.231))*.0703;gl_FragColor=c;}", { t: u(null), p: u(new T.Vector2()) });
  const raios = passe("uniform sampler2D t;uniform vec2 s;uniform float f;void main(){vec2 d=(s-u)/16.;vec2 q=u+d*fract(sin(dot(u,vec2(12.9,78.2)))*43758.5);float a=0.,w=1.;for(int i=0;i<16;i++){float k=texture2D(t,q).a;float e=1.-smoothstep(.0,.55,distance(q,s));a+=k*w*e;w*=.93;q+=d;}gl_FragColor=vec4(vec3(a/16.*f),1.);}", { t: u(null), s: u(new T.Vector2()), f: u(0) });
  const fim = passe(`uniform sampler2D t,z,b1,b2,de,ra;uniform float mb,df,foco,longe,near,far,raf,bl,sat,vin,uT;uniform vec3 cSol,cor;uniform vec2 ce;
float dist(vec2 p){float k=texture2D(z,p).r;return near*far/(far-k*(far-near));}
void main(){vec2 v=u-ce;float r=length(v*vec2(1.,1.));float am=mb*smoothstep(.16,.75,r);vec3 c=texture2D(t,u).rgb;
if(am>.001){for(int i=1;i<7;i++)c+=texture2D(t,u-v*am*float(i)/6.).rgb;c/=7.;}
if(df>.01){float D=dist(u);c=mix(c,texture2D(de,u).rgb,df*smoothstep(foco,longe,D));}
c+=(texture2D(b1,u).rgb*.6+texture2D(b2,u).rgb*.7)*bl;c+=texture2D(ra,u).rgb*cSol*raf;
c*=cor;c=mix(c,c*c*(3.-2.*c),step(c,vec3(1.))*.1);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,sat);
c=mix(c,1.-exp(-(c-.8)*1.4)*.2+vec3(0.),step(.8,c));c*=1.-vin*smoothstep(.35,.95,length((u-.5)*vec2(1.,1.1)));
c+=(fract(sin(dot(u+uT,vec2(12.9,78.2)))*43758.5)-.5)/1200.;gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`, { t: u(null), z: u(null), b1: u(null), b2: u(null), de: u(null), ra: u(null), mb: u(0), df: u(0), foco: u(10), longe: u(50), near: u(.3), far: u(900), raf: u(0), bl: u(1), sat: u(1.05), vin: u(.3), uT: u(0), cSol: u(new T.Color()), cor: u(new T.Color(1, 1, 1)), ce: u(new T.Vector2(.5, .42)) });
  const vai = (m, a) => { quad.material = m; ren.setRenderTarget(a); ren.render(cena, cam); };
  const desfoca = (a, b, w, h) => { borra.uniforms.t.value = a.texture; borra.uniforms.p.value.set(1 / w, 0); vai(borra, b); borra.uniforms.t.value = b.texture; borra.uniforms.p.value.set(0, 1 / h); vai(borra, a); };
  let W = 0, H = 0; const S = new T.Vector3(), C = new T.Vector3();
  function tam() { ren.getDrawingBufferSize(px); if (px.x === W && px.y === H) return; W = px.x; H = px.y; const f = (a, k) => a.setSize(Math.max(2, Math.round(W / k)), Math.max(2, Math.round(H / k))); f(prin, 1);[q1, q2, d1, d2].forEach(a => f(a, 4));[o1, o2, ra].forEach(a => f(a, 8)); }
  function render(mundoCena, camera, o) {
    tam(); ren.setRenderTarget(prin); ren.render(mundoCena, camera); const U = fim.uniforms, sh = ren.shadowMap.autoUpdate; ren.shadowMap.autoUpdate = false;
    claro.uniforms.t.value = prin.texture; claro.uniforms.z.value = prin.depthTexture; claro.uniforms.p.value.set(1 / W, 1 / H); vai(claro, q1);
    /* posição do sol na tela para os raios */
    let f = 0; if (o.tudo) { camera.getWorldDirection(C); const a = C.dot(o.sol); if (a > .1) { S.copy(camera.position).addScaledVector(o.sol, 300).project(camera); raios.uniforms.s.value.set(S.x * .5 + .5, S.y * .5 + .5); f = Math.min(1, (a - .1) * 2.2); raios.uniforms.t.value = q1.texture; raios.uniforms.f.value = 1; vai(raios, ra); } }
    desfoca(q1, q2, q1.width, q1.height); copia.uniforms.t.value = q1.texture; copia.uniforms.p.value.set(1 / q1.width, 1 / q1.height); vai(copia, o1); desfoca(o1, o2, o1.width, o1.height); desfoca(o1, o2, o1.width / 2, o1.height / 2);
    if (o.foco > 0) { copia.uniforms.t.value = prin.texture; copia.uniforms.p.value.set(1.5 / W, 1.5 / H); vai(copia, d1); desfoca(d1, d2, d1.width, d1.height); }
    U.t.value = prin.texture; U.z.value = prin.depthTexture; U.b1.value = q1.texture; U.b2.value = o1.texture; U.de.value = d1.texture; U.ra.value = ra.texture; U.mb.value = o.vel; U.df.value = o.foco; U.foco.value = o.de; U.longe.value = o.ate; U.near.value = camera.near; U.far.value = camera.far; U.raf.value = f * o.raios; U.bl.value = o.brilho; U.vin.value = o.vinheta; U.cSol.value.copy(o.corSol); U.cor.value.set(o.cor).multiplyScalar(1.1); U.uT.value = o.t % 7; vai(fim, null); ren.shadowMap.autoUpdate = sh;
  }
  return { render, get info() { return [W, H]; } };
}

/* reflexo de verdade: desenha o mundo espelhado, pequeno, um quadro sim e outro não */
export function criarEspelho(ren) {
  const rt = new T.WebGLRenderTarget(448, 256, { type: T.HalfFloatType }), v = new T.PerspectiveCamera(), M = new T.Matrix4(), pl = new T.Plane(), cp = new T.Vector4(), q = new T.Vector4(), d = new T.Vector3(), up = new T.Vector3(), n = new T.Vector3(0, 1, 0), p0 = new T.Vector3();
  return { tex: rt.texture, M, render(cena, cam, A, some) {
    const w = cam.aspect > 1 ? 448 : 256, h = cam.aspect > 1 ? 256 : 448; if (rt.width !== w) rt.setSize(w, h); cam.updateMatrixWorld(); cam.getWorldDirection(d); up.set(0, 1, 0).transformDirection(cam.matrixWorld);
    v.position.set(cam.position.x, 2 * A - cam.position.y, cam.position.z); v.up.set(up.x, -up.y, up.z); v.lookAt(v.position.x + d.x, v.position.y - d.y, v.position.z + d.z); v.updateMatrixWorld(); v.projectionMatrix.copy(cam.projectionMatrix);
    M.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    pl.setFromNormalAndCoplanarPoint(n, p0.set(0, A - .05, 0)).applyMatrix4(v.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const P = v.projectionMatrix.elements; q.set((Math.sign(cp.x) + P[8]) / P[0], (Math.sign(cp.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); cp.multiplyScalar(2 / cp.dot(q)); P[2] = cp.x; P[6] = cp.y; P[10] = cp.z + 1; P[14] = cp.w; v.projectionMatrixInverse.copy(v.projectionMatrix).invert();
    const vis = some.map(o => o.visible); some.forEach(o => { o.visible = false; }); const a = ren.shadowMap.autoUpdate; ren.shadowMap.autoUpdate = false; ren.setRenderTarget(rt); ren.render(cena, v); ren.setRenderTarget(null); ren.shadowMap.autoUpdate = a; some.forEach((o, i) => { o.visible = vis[i]; });
  } };
}
/* mapa de normais feito a partir de um desenho em tons de cinza */
export function mapaNormal(t, forca) { const c = t.image, w = c.width, h = c.height, A = c.getContext("2d").getImageData(0, 0, w, h).data, o = document.createElement("canvas"); o.width = w; o.height = h; const g = o.getContext("2d"), I = g.createImageData(w, h), H = (x, y) => A[(((y + h) % h) * w + (x + w) % w) * 4]; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (H(x - 1, y) - H(x + 1, y)) / 255 * forca, dy = (H(x, y + 1) - H(x, y - 1)) / 255 * forca, l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4; I.data[i] = (dx / l * .5 + .5) * 255; I.data[i + 1] = (dy / l * .5 + .5) * 255; I.data[i + 2] = (1 / l * .5 + .5) * 255; I.data[i + 3] = 255; } g.putImageData(I, 0, 0); const r = new T.CanvasTexture(o); r.wrapS = r.wrapT = T.RepeatWrapping; return r; }
