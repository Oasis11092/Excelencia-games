/* Sons gravados (arquivos mp3). Baixa uma vez, decodifica e toca; se o arquivo não vier, quem chamou usa o som antigo. */
const B = {}, LACO = { selva: [2.4, 27.360090702947847], deserto: [1.6, 66.6847619047619], chuva: [2.5453514739229024, 51.659297052154194] };
export function baixa(A, ...nomes) { for (const n of nomes) if (!B[n]) { B[n] = fetch("./" + n + ".mp3").then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ok, no) => A.decodeAudioData(b, ok, no))).then(b => B[n].som = b).catch(() => { B[n].falhou = true; }); } }
export function uma(A, n, dst, vol = 1) { const b = B[n] && B[n].som; if (!b) return false; const s = A.createBufferSource(), g = A.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(dst); s.start(); return true; }
/* repetição sem emenda. Devolve { vol, para } e chama semArq se o arquivo falhar */
export function laco(A, n, dst, vol, semArq, ini = 0) {
  baixa(A, n); const g = A.createGain(); g.gain.value = 0; g.connect(dst); let s = null, fim = false;
  B[n].then(() => { if (fim) return; const b = B[n].som; if (!b) { if (semArq) semArq(); return; } s = A.createBufferSource(); s.buffer = b; s.loop = true; [s.loopStart, s.loopEnd] = LACO[n]; s.connect(g); s.start(0, ini); g.gain.setTargetAtTime(vol, A.currentTime, .08); });
  return { nome: n, vol(v) { vol = v; if (s) g.gain.setTargetAtTime(v, A.currentTime, .25); }, para(t = .12) { if (fim) return; fim = true; g.gain.cancelScheduledValues(A.currentTime); g.gain.setTargetAtTime(0, A.currentTime, t); if (s) s.stop(A.currentTime + t * 6); setTimeout(() => g.disconnect(), t * 7000 + 200); } };
}
