/* As três pistas. Cada ponto é [x, z, altura]. river: linhas de água (ou lava) que cortam o mapa. */
export const PISTAS = [
  { id: "selva", nome: "Selva da Macacada", voltas: 3,
    pontos: [[0,40,2],[0,0,2],[0,-60,2.5],[12,-115,5],[55,-150,9],[110,-148,12],[140,-112,10],[124,-70,6],[92,-38,4],[98,2,3],[142,30,5],[170,70,8],[160,118,10],[115,140,8],[68,122,5],[40,150,3],[2,152,3],[-22,122,2.5],[-14,80,2]],
    rios: [[[-190,-84],[-60,-70],[60,-96],[120,-52],[300,-20]]],
    tunel: [.70,.76], rampas: [.115,.53], turbos: [.05,.235,.40,.60,.88], caixas: [.09,.31,.47,.66,.84],
    tema: { ceu: ["#2f8fe6","#bfeaff"], nevoa: "#c4e9f5", dist: 300, sol: "#fff3d0", luzSol: 2.5, luzCeu: "#cfeaff", luzChao: "#6b8f3a", luzAmb: 1.55, dirSol: [.55,.8,.35],
      grama: ["#5fbf35","#4da62b","#7fd34a"], terra: "#b07a42", rocha: "#8d7a68", areia: "#e7cf8f", agua: ["#1c8fd1","#5fd0f0"], asfalto: "#5b5e68", zebra: ["#e3262e","#ffffff"], arvores: ["selva","palma"], flores: ["#ff6fb0","#ffd94a","#ffffff","#ff7a3a"], montanha: "#5a9a6a", musica: 0, filtro: "#fffdf4" } },
  { id: "praia", nome: "Praia do Pôr do Sol", voltas: 3,
    pontos: [[0,50,2],[0,0,2],[4,-60,2],[-18,-112,2.5],[-70,-140,4],[-118,-118,6],[-128,-70,5],[-96,-34,3],[-104,14,2.5],[-150,44,3],[-168,96,6],[-134,142,9],[-82,136,7],[-52,164,4],[-6,160,2.5],[12,110,2]],
    rios: [[[-280,-20],[-120,-8],[-60,20],[120,-34]]],
    tunel: [.60,.65], rampas: [.10,.49], turbos: [.04,.22,.36,.56,.80], caixas: [.075,.28,.43,.68,.90], mar: true,
    tema: { ceu: ["#5a3f9e","#ffb36b"], nevoa: "#ffbf8a", dist: 320, sol: "#ffc27a", luzSol: 3.1, luzCeu: "#ffd6c0", luzChao: "#c98f5a", luzAmb: 1.75, dirSol: [-.75,.42,-.45],
      grama: ["#f0d08c","#e6c078","#f8e0a4"], terra: "#d8a868", rocha: "#b07a68", areia: "#f8e0a8", agua: ["#1f7fae","#ffb487"], asfalto: "#6a5f68", zebra: ["#ff7a2a","#fff4d8"], arvores: ["palma","palma"], flores: ["#ff5f8f","#ffffff","#ffcf4a","#c86aff"], montanha: "#a0607a", musica: 1, filtro: "#fff4ea" } },
  { id: "vulcao", nome: "Vulcão da Meia-Noite", voltas: 3,
    pontos: [[0,40,3],[0,0,3],[-6,-56,4],[24,-104,7],[78,-112,12],[112,-78,15],[104,-34,12],[134,4,9],[182,0,7],[212,38,6],[198,88,8],[150,104,10],[116,78,7],[78,92,5],[70,140,4],[28,164,3.5],[-14,140,3],[-10,90,3]],
    rios: [[[-180,-30],[-40,-34],[60,-70],[88,-10],[150,60],[320,60]]],
    tunel: [.255,.325], rampas: [.12,.62], turbos: [.06,.22,.42,.56,.86], caixas: [.09,.35,.50,.70,.90], lava: true, noite: true,
    tema: { ceu: ["#141038","#7a3468"], nevoa: "#5a2a5c", dist: 280, sol: "#a9b8ff", luzSol: 2.3, luzCeu: "#a99af0", luzChao: "#c05a35", luzAmb: 2.5, dirSol: [-.4,.75,.5],
      grama: ["#4a3a5c","#3e3050","#5a4870"], terra: "#5a3a34", rocha: "#4a3f4e", areia: "#6a4a44", agua: ["#ff4a12","#ffd23f"], asfalto: "#44424f", zebra: ["#ff8a1e","#2a2230"], arvores: ["seca","cristal"], flores: ["#7af0ff","#d07aff","#7affb0","#ff9a4a"], montanha: "#2c1a34", musica: 2, filtro: "#f6f0ff" } }
];
