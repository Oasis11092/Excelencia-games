/* LISTA DO QUARTO: é aqui que se coloca um jogo ou app novo.
   arq = página dentro do app (GitHub); art = link do artefato (só para testar no Claude). */
const A = "https://claude.ai/artifact/";
export const LUGARES = {
  tv: { nome: "TV", dica: "Jogar na TV", jogos: ["kart", "corre", "deserto", "pulo", "chefoes", "selva"] },
  pc: { nome: "Computador", dica: "Usar o computador", jogos: ["cidade", "estalagem", "desenha", "xadrez", "naval", "duelo"] },
  flip: { nome: "Fliperama", dica: "Jogar no fliperama", jogos: ["fusao", "memoria", "ligue4", "pct"] },
  mural: { nome: "Mural do clube", dica: "Ver o mural do clube", jogos: ["tvns", "campori"] },
  estante: { nome: "Estante de troféus", dica: "Ver o ranking", jogos: ["rank"] },
  espelho: { nome: "Espelho", dica: "Olhar no espelho", jogos: ["perfil"] },
  celular: { nome: "Celular", dica: "Abrir o chat", jogos: ["chat"] }
};
export const JOGOS = {
  kart: { nome: "Kart da Macacada", txt: "Corra, use os itens e chegue em primeiro.", arq: "kart.html", art: "ac47d78f-8783-4b5a-b0d9-a75523ee9cd8" },
  corre: { nome: "Corre, Macaco!", txt: "Fuja pelos trilhos e pegue bananas.", arq: "corre.html", art: "6a1dc4c3-2a57-4e0c-8b6b-8e58927f3bec" },
  deserto: { nome: "Macaco no Deserto", txt: "Pule os cactos e vá o mais longe que der.", arq: "deserto.html", art: "69a7cdf8-11c4-44d9-aa02-05535c5a46f0" },
  pulo: { nome: "Pulo ao Infinito", txt: "Suba de plataforma em plataforma até o espaço.", arq: "pulo.html", art: "85b6f23a-63ff-4bd8-9650-12d7bfadd058" },
  chefoes: { nome: "Contra os Chefões", txt: "Atravesse a floresta e vença os quatro chefões.", arq: "chefoes.html", art: "fa9493af-6f0e-4e5e-9f1a-cb996f635e07" },
  selva: { nome: "Macaco na Selva", txt: "Fuja da avalanche de cocos.", arq: "selva.html", art: "14632b71-625d-46a1-88f9-9f41b0ebf5ae" },
  cidade: { nome: "Cidade dos Macacos", txt: "Chegue de trem, faça amigos e ajude o clube.", arq: "cidade.html", art: "34274004-416f-4c9e-84aa-485b85a5a6a8" },
  estalagem: { nome: "A Grande Estalagem", txt: "Construa, sirva os clientes e cuide da casa.", arq: "estalagem.html", art: "4fd283b1-6f8e-4472-91c9-9a11c10eb40a" },
  desenha: { nome: "Desenha e Adivinha", txt: "Um desenha e os outros descobrem o que é.", arq: "desenha.html", art: "Q5S6xonWKNneLSr2jjTLet" },
  xadrez: { nome: "Xadrez da Macacada", txt: "Contra o robô ou contra um amigo.", arq: "xadrez.html", art: "SXBpXx5uNLfxZCJ5h5ihxe" },
  naval: { nome: "Batalha Naval", txt: "Afunde a frota do adversário.", arq: "naval.html", art: "JJBJpfqUMF9r7jxLQy4Vvt" },
  duelo: { nome: "Duelo online", txt: "Perguntas ao vivo contra um amigo.", arq: "duelo.html", art: "" },
  fusao: { nome: "Fusão dos Macacos", txt: "Junte macacos iguais e faça gigantes.", arq: "fusao.html", art: "XNATp3F1wttgyuSStAkwuj" },
  memoria: { nome: "Memória dos Macacos", txt: "Ache os pares.", arq: "memoria.html", art: "LgdqPXayVYDqRP4oBXrvg4" },
  ligue4: { nome: "Ligue 4 das Bananas", txt: "Faça quatro em linha antes do outro.", arq: "ligue4.html", art: "9VL6VeU1yomwVay2VUiN8e" },
  pct: { nome: "Pedra, Cipó e Tesoura", txt: "Quem faz três pontos primeiro ganha.", arq: "pct.html", art: "K63KCb2LUYKbBTpW1aEZQD" },
  tvns: { nome: "Te Vejo na Sexta", txt: "A roleta de perguntas do clube.", arq: "index.html#tvns", art: "" },
  campori: { nome: "Campori Barretos", txt: "Dias, horários e avisos do acampamento.", url: "https://campori-barretos.github.io/", cor: "#1f6f5c" },
  rank: { nome: "Ranking", txt: "Veja quem está na frente em cada jogo.", arq: "ranking.html", art: "" },
  perfil: { nome: "Meu macaco", txt: "Troque de macaco, veja seus prêmios e entre na sua conta.", arq: "perfil.html", art: "" },
  chat: { nome: "Chat do clube", txt: "Converse com o pessoal do clube.", arq: "chat.html", art: "" }
};
/* onde abrir cada um: no app é a própria página; no Claude é o artefato de teste */
export const NOCLAUDE = /claude\.ai|claudeusercontent|localhost/.test(location.hostname);
export function endereco(j) { if (j.url) return j.url; if (!NOCLAUDE) return "../" + j.arq; return j.art ? A + j.art : ""; }
