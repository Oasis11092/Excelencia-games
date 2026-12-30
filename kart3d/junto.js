/* Correr junto: salas, quem está nelas e a conversa entre os celulares durante a corrida.
   Cada aparelho manda só o próprio kart; o líder da sala (quem criou, ou o próximo) manda também os macacos do computador. */
export const MAXP = 6, VAGAS = 6;
const CFG = window.CLUBE_ONLINE || {}, temCfg = () => !!(CFG.url && CFG.key && !/SEU-PROJETO/.test(CFG.url));
let cli = null, pLib = null;
function lib() {
  if (!temCfg()) return Promise.resolve(false); if (window.supabase) return Promise.resolve(true);
  return pLib || (pLib = new Promise(ok => { const s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.91.0/dist/umd/supabase.js"; const f = v => { clearTimeout(z); if (!v) pLib = null; ok(v); }, z = setTimeout(() => f(false), 12000); s.onload = () => f(!!window.supabase); s.onerror = () => f(false); document.head.appendChild(s); }));
}
/* um canal: pela internet (Supabase) ou, sem ela, entre abas do mesmo aparelho */
class Canal {
  constructor(nome, eu, recebe, gente, olha) {
    this.eu = eu; this.mostra = !olha; this.morto = false; this.ok = false; this.tent = 0; this.pp = {};
    if (cli) {
      const le = () => { const st = this.ch.presenceState(), p = {}; for (const k in st) p[k] = st[k][st[k].length - 1]; this.pp = p; gente(p); };
      const abre = () => { clearTimeout(this.z); this.ok = false; const ch = this.ch = cli.channel(nome, { config: { broadcast: { self: false }, presence: { key: eu.id } } });
        ch.on("broadcast", { event: "m" }, q => recebe(q.payload)); ch.on("presence", { event: "sync" }, () => { if (ch === this.ch) le(); });
        ch.subscribe(s => { if (this.morto || ch !== this.ch) return; if (s === "SUBSCRIBED") { this.ok = true; this.tent = 0; if (this.mostra) ch.track(this.eu); le(); } else if (s === "CHANNEL_ERROR" || s === "TIMED_OUT" || s === "CLOSED") { this.ok = false; clearTimeout(this.z); this.z = setTimeout(this.reabre, Math.min(8000, 1200 * ++this.tent)); } }); };
      this.reabre = () => { if (this.morto) return; const v = this.ch; this.ch = null; try { cli.removeChannel(v); } catch (e) { } abre(); };
      this.diz = m => { if (this.ok) this.ch.send({ type: "broadcast", event: "m", payload: m }); };
      this.muda = q => { this.eu = q; this.mostra = true; if (this.ok) this.ch.track(q); };
      this.acorda = () => { if (!this.morto && (!this.ok || !this.ch || this.ch.state !== "joined")) this.reabre(); };
      this.fecha = () => { this.morto = true; clearTimeout(this.z); try { this.ch.untrack(); cli.removeChannel(this.ch); } catch (e) { } };
      abre();
    } else {
      const bc = new BroadcastChannel(nome), vi = {}; this.ok = true;
      const le = () => { const n = Date.now(), p = {}; for (const k in vi) if (k === this.eu.id && this.mostra || n - vi[k].t < 5000) p[k] = vi[k].m; this.pp = p; gente(p); };
      bc.onmessage = e => { const d = e.data; if (this.morto) return; if (d.h) { vi[d.h.id] = { m: d.h, t: Date.now() }; le(); } if (d.tchau) { delete vi[d.tchau]; le(); } if (d.quem && this.mostra) bc.postMessage({ h: this.eu }); if (d.m) recebe(d.m); };
      const oi = () => { if (this.mostra) { vi[this.eu.id] = { m: this.eu, t: Date.now() }; bc.postMessage({ h: this.eu }); } le(); };
      this.z = setInterval(oi, 1500); bc.postMessage({ quem: 1 }); setTimeout(() => { if (!this.morto) oi(); }, 0);
      this.diz = m => { if (!this.morto) bc.postMessage({ m }); }; this.muda = q => { this.eu = q; this.mostra = true; oi(); }; this.acorda = () => { };
      this.fecha = () => { this.morto = true; clearInterval(this.z); try { if (this.mostra) bc.postMessage({ tchau: this.eu.id }); bc.close(); } catch (e) { } };
    }
  }
}
const FEIAS = ["porra", "caralho", "merda", "bosta", "puta", "foda", "fodase", "fdp", "buceta", "viado", "cacete", "otario", "idiota", "imbecil", "desgraca", "arrombado", "cuzao"], limpo = t => String(t).toLowerCase().normalize("NFD").replace(/[^a-z0-9]/g, "");
export const nomeBom = t => { const n = String(t || "").replace(/[^\p{L}\p{N} _.\-]/gu, "").trim().slice(0, 12); return !n || FEIAS.some(f => limpo(n).includes(f)) ? "Macaco" : n; };
function meuId() { let i; try { i = sessionStorage.getItem("kart-id"); } catch (e) { } if (!i) { i = Math.random().toString(36).slice(2, 10); try { sessionStorage.setItem("kart-id", i); } catch (e) { } } return i; }
const cod = () => { const L = "ABCDEFGHJKLMNPQRSTUVWXYZ"; let s = ""; for (let i = 0; i < 4; i++) s += L[Math.random() * L.length | 0]; return s; };

/* api: { perfil(), herois, salas(lista), sala(), recado(txt), monta(i), largada(lista), vai(), estado(), chega(msg), saiu(txt) } */
export function criarJunto(api) {
  const J = { id: meuId(), internet: false, cod: "", pista: 0, gente: {}, ordem: [], corrida: null, hz: 4 };
  let lob = null, ch = null, salas = [], anun = "", tAn = 0, zP = 0, zM = 0, achou = false, prontos = null, zG = 0, sumiu = {}, wl = null, tPs = 0;
  const eu = () => { const p = api.perfil(); return { id: J.id, n: nomeBom(p.nome), h: p.hero, j: J.j, e: J.corrida ? "corre" : "sala", ps: J.pista }; };
  const acesa = () => { try { if (navigator.wakeLock && !wl) navigator.wakeLock.request("screen").then(l => { wl = l; l.addEventListener("release", () => { wl = null; }); }).catch(() => { }); } catch (e) { } };
  J.lider = () => J.ordem[0]; J.souLider = () => J.ordem[0] === J.id;
  function lobby(olha) { if (lob) lob.fecha(); lob = new Canal("kart-salas", { id: J.id, r: null }, () => { }, pp => { salas = Object.values(pp).map(q => q.r).filter(r => r && /^[A-Z]{4}$/.test(r.c)); if (!J.cod) api.salas(salas); ritmo(); }, olha); }
  J.abre = async () => { api.recado("Conectando..."); acesa(); const on = await lib(); if (on && !cli) cli = window.supabase.createClient(CFG.url, CFG.key, { realtime: { params: { eventsPerSecond: 12 } } }); J.internet = !!cli; if (J.cod || J.fora) return; lobby(true); api.salas(salas); api.recado(J.internet ? "" : temCfg() ? "Sem internet agora. Só dá para correr com outra aba deste aparelho." : "Aqui é só teste entre abas. Pela internet funciona no app do clube."); };
  J.cria = () => entra(cod(), true); J.entra = c => entra(c, false);
  function entra(c, novo) {
    c = String(c).toUpperCase().replace(/[^A-Z]/g, ""); if (c.length !== 4) return api.recado("O código tem 4 letras.");
    if (ch) ch.fecha(); J.cod = c; J.j = novo ? 0 : Date.now(); J.gente = {}; J.ordem = []; J.corrida = null; achou = novo; sumiu = {}; if (!novo && lob) { lob.fecha(); lob = null; }
    ch = new Canal("kart-" + c, eu(), recebe, gente); clearTimeout(zP); if (!novo) zP = setTimeout(() => { if (!achou) J.sai("Não achei a sala " + c + ". Ela pode ter fechado."); }, 12000); api.sala();
  }
  function gente(pp) {
    if (!J.cod) return; const n = Date.now();
    /* quem pisca por alguns segundos não é tirado da sala */
    for (const k in J.gente) if (!pp[k]) { if (!sumiu[k]) sumiu[k] = n; if (n - sumiu[k] < 6000) pp = { ...pp, [k]: J.gente[k] }; } for (const k in pp) if (J.gente[k] !== pp[k] || !sumiu[k]) delete sumiu[k];
    J.gente = pp; J.ordem = Object.keys(pp).sort((a, b) => (pp[a].j || 0) - (pp[b].j || 0) || (a < b ? -1 : 1)); if (!pp[J.id]) return api.sala();
    if (J.ordem.length > 1) achou = true; if (J.ordem.indexOf(J.id) >= MAXP) return J.sai("Essa sala já está cheia (6 macacos).");
    if (achou && !J.souLider()) { const l = pp[J.lider()]; if (l && Date.now() - tPs > 6000 && l.ps !== J.pista && l.ps >= 0 && l.ps < 3) { J.pista = l.ps; } }
    anuncia(); api.sala();
  }
  setInterval(() => { if (ch) { const v = Object.keys(sumiu); if (v.length) gente({ ...ch.pp }); } }, 2000);
  function anuncia() { if (!J.cod || !achou) return; if (!J.souLider()) { if (lob) { lob.fecha(); lob = null; anun = ""; } return; } if (!lob) lobby(false); const r = { c: J.cod, d: J.gente[J.id].n, p: Math.min(MAXP, J.ordem.length), s: J.corrida ? 1 : 0, ps: J.pista }, a = JSON.stringify(r); if (a !== anun || !lob.mostra) { clearTimeout(tAn); tAn = setTimeout(() => { if (lob && J.cod) { anun = a; lob.muda({ id: J.id, r }); } }, anun ? 1500 : 60); } }
  /* o plano grátis aguenta 100 recados por segundo no clube todo: dividimos entre as salas que estão correndo */
  function ritmo() { if (!J.cod || !J.souLider() || !J.corrida) return; const meus = J.ordem.length ** 2, outros = salas.filter(r => r.s && r.c !== J.cod).reduce((a, r) => a + r.p * r.p, 0), hz = cli ? Math.max(1.2, Math.min(9, 76 / (meus + outros))) : 12; if (Math.abs(hz - J.hz) > .3) { J.hz = hz; diz({ t: "hz", v: hz }); } }
  const diz = m => { if (ch) { m.de = J.id; ch.diz(m); } }; J.diz = diz;
  J.trocaPista = i => { if (!J.souLider()) return; J.pista = i; diz({ t: "ps", i }); clearTimeout(zM); zM = setTimeout(() => { zM = 0; if (ch) ch.muda(eu()); }, 2500); api.sala(); };
  J.perfil = () => { if (ch) ch.muda(eu()); };
  J.naSala = () => J.ordem.slice(0, MAXP).filter(k => J.gente[k].e !== "corre");
  J.larga = (bots) => { /* só o líder */
    if (!J.souLider() || prontos) return; const g = J.naSala(); if (g.length < 1) return; const l = g.map(k => ({ id: k, n: J.gente[k].n, h: J.gente[k].h })); if (bots) { const o = api.herois.filter(h => !l.some(x => x.h === h)).sort(() => Math.random() - .5); while (l.length < VAGAS && o.length) { const h = o.pop(); l.push({ id: "", n: "", h, b: 29 + l.length * .35 + Math.random() * .6 }); } } l.sort(() => Math.random() - .5);
    const m = { t: "g", i: J.pista, l, x: Math.random() * 1e9 | 0 }; diz(m); prontos = { x: m.x, falta: new Set(g.filter(k => k !== J.id)) }; prepara(m); zG = setTimeout(vai, 14000); };
  function vai() { if (!prontos) return; clearTimeout(zG); const x = prontos.x; prontos = null; diz({ t: "vai", x }); comeca(x); }
  let prep = null; function prepara(m) { prep = m; api.recado("Preparando a pista..."); setTimeout(() => { if (prep !== m) return; api.monta(m.i); if (!J.souLider()) diz({ t: "ok", x: m.x }); else if (prontos) { prontos.eu = 1; if (!prontos.falta.size) vai(); } }, 40); }
  function comeca(x) { if (!prep || prep.x !== x) return; const m = prep; prep = null; J.corrida = { x, l: m.l, t0: Date.now() }; J.hz = cli ? 3 : 12; api.recado(""); api.largada(m.l); if (ch) ch.muda(eu()); anuncia(); setTimeout(() => ritmo(), 1200); tE = 0; }
  function recebe(m) {
    if (!m || !m.t || !J.cod) return; const c = J.corrida;
    if (m.t === "ps") { if (m.de === J.lider() && m.i >= 0 && m.i < 3) { J.pista = m.i; tPs = Date.now(); api.sala(); } } else if (m.t === "g") { if (m.de === J.lider() && !c && Array.isArray(m.l) && m.l.length <= VAGAS && m.l.some(q => q.id === J.id)) { m.l.forEach(q => { q.n = q.id ? nomeBom(q.n) : ""; if (!api.herois.includes(q.h)) q.h = api.herois[0]; }); J.pista = m.i | 0; prepara(m); } }
    else if (m.t === "ok") { if (prontos && prontos.x === m.x) { prontos.falta.delete(m.de); if (!prontos.falta.size && prontos.eu) vai(); } } else if (m.t === "vai") { if (m.de === J.lider()) { if (prep && prep.x === m.x) setTimeout(() => comeca(m.x), 60); } } else if (m.t === "hz") { if (m.de === J.lider()) J.hz = Math.max(1, Math.min(12, +m.v || 3)); }
    else if (c && m.x === c.x) api.chega(m);
  }
  /* quem cuida de cada kart: o dono; se ele sair, o líder dirige */
  const ativo = k => J.gente[k] && (J.gente[k].e === "corre" || J.corrida && Date.now() - J.corrida.t0 < 8000);
  J.manda = o => o.id && ativo(o.id) ? o.id === J.id : (o.id === J.id || chefe() === J.id);
  const chefe = () => J.corrida ? J.ordem.find(k => ativo(k) && J.corrida.l.some(q => q.id === k)) : null;
  let tE = 0; J.passo = dt => { if (!J.corrida) return; tE += dt; if (tE >= 1 / J.hz) { tE = 0; const k = api.estado(); if (k.length) diz({ t: "e", x: J.corrida.x, k }); } };
  J.evento = m => { if (J.corrida) diz({ ...m, x: J.corrida.x }); };
  J.acabou = () => { J.corrida = null; prep = null; if (ch) ch.muda(eu()); anuncia(); api.sala(); };
  J.sai = txt => { clearTimeout(zP); clearTimeout(zG); clearTimeout(tAn); prontos = prep = null; anun = ""; if (ch) ch.fecha(); ch = null; if (lob) { lob.fecha(); lob = null; } J.cod = ""; J.corrida = null; J.gente = {}; J.ordem = []; api.saiu(txt || ""); lobby(true); };
  J.fechaTudo = () => { J.fora = true; if (ch) J.sai(); if (lob) { lob.fecha(); lob = null; } }; J.volta = () => { J.fora = false; };
  const ac = () => { if (document.hidden) return; if (J.cod || lob) acesa(); for (const c of [lob, ch]) if (c) c.acorda(); }; document.addEventListener("visibilitychange", ac); addEventListener("online", ac); addEventListener("pageshow", ac); addEventListener("pagehide", () => { for (const c of [ch, lob]) if (c && !cli) c.fecha(); });
  return J;
}
