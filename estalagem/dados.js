/* CATÁLOGO: para criar um item novo basta acrescentar uma linha aqui e o modelo em modelos3d.js.
   tam = [largura, fundo] em quadrados. camada: chao | tapete | parede. */
export const VERSAO = 1, MOEDAS = 4000, VENDA = .7;
export const CATS = [["paredes", "Paredes", "🧱"], ["pisos", "Pisos", "🟫"], ["aberturas", "Portas", "🚪"], ["salao", "Salão", "🪑"], ["sucos", "Sucos", "🧃"], ["cozinha", "Cozinha", "🍳"], ["lanches", "Lanches", "🥪"], ["compras", "Compras", "🧺"], ["equipe", "Equipe", "🐵"], ["quartos", "Quartos", "🛏️"], ["espaco", "Espaço", "🪜"], ["enfeites", "Enfeites", "🏮"], ["jardim", "Jardim", "🌳"]];
export const PAREDES = { pedra: { nome: "Parede de pedra", preco: 25 }, enxaimel: { nome: "Parede de vigas", preco: 32 }, tora: { nome: "Parede de toras", preco: 20 }, tijolo: { nome: "Parede de tijolo", preco: 30 } };
export const PISOS = { tabua: { nome: "Tábuas claras", preco: 8 }, escura: { nome: "Tábuas escuras", preco: 10 }, pedra: { nome: "Pedras", preco: 12 }, xadrez: { nome: "Ladrilho xadrez", preco: 16 }, terracota: { nome: "Lajota", preco: 14 }, bruto: { nome: "Assoalho simples", preco: 0, oculto: 1 } };
/* altura de um andar para o outro */
export const HA = 2.52;
export const ABERTURAS = { porta: { nome: "Porta de madeira", preco: 90, passa: 1 }, arco: { nome: "Passagem aberta", preco: 60, passa: 1 }, janela: { nome: "Janela", preco: 70 }, vitral: { nome: "Vitral colorido", preco: 140 } };
export const NOITE = 19, ABRE = 7.5, FECHA = 23.5, DIAMIN = 2.2;
/* SUCOS: cada sabor vem de um barril. libera = quantos sucos servir para poder comprar. */
/* copos que cabem em um barril cheio */
export const COPOS = 10;
export const SUCOS = {
  laranja: { nome: "Laranja", emo: "🍊", cor: "#ff9a1f", preco: 12, barril: 110, libera: 0, usa: ["laranja"] },
  uva: { nome: "Uva", emo: "🍇", cor: "#8a3fd0", preco: 16, barril: 180, libera: 5, usa: ["uva"] },
  morango: { nome: "Morango", emo: "🍓", cor: "#f0304a", preco: 20, barril: 280, libera: 15, usa: ["morango"] },
  abacaxi: { nome: "Abacaxi", emo: "🍍", cor: "#ffd52e", preco: 24, barril: 400, libera: 30, usa: ["abacaxi"] },
  melancia: { nome: "Melancia", emo: "🍉", cor: "#ff5a5a", preco: 29, barril: 550, libera: 50, usa: ["melancia"] },
  banana: { nome: "Vitamina de banana", emo: "🍌", cor: "#fff0b0", preco: 36, barril: 800, libera: 80, usa: ["banana", "leite"] }
};
export const barrilDe = k => k === "laranja" ? "barril" : "barril_" + k;
/* LANCHES: precisam de fogão e cozinheiro. receita = preço para aprender; tempo = segundos de preparo. */
export const LANCHES = {
  bananada: { nome: "Banana assada", emo: "🍌", preco: 22, receita: 0, tempo: 10, libera: 0, usa: ["banana"] },
  sanduiche: { nome: "Sanduíche", emo: "🥪", preco: 30, receita: 150, tempo: 13, libera: 25, usa: ["pao", "queijo"] },
  torta: { nome: "Torta de maçã", emo: "🥧", preco: 42, receita: 300, tempo: 17, libera: 45, usa: ["maca", "farinha"] },
  sopa: { nome: "Sopa do Vovô Bento", emo: "🍲", preco: 52, receita: 450, tempo: 19, libera: 70, usa: ["legumes"] },
  pizza: { nome: "Pizza da Macacada", emo: "🍕", preco: 66, receita: 700, tempo: 22, libera: 100, usa: ["farinha", "queijo"] },
  bolo: { nome: "Bolo de banana", emo: "🍰", preco: 82, receita: 1000, tempo: 26, libera: 140, usa: ["banana", "farinha", "leite"] }
};
/* INGREDIENTES: tudo o que os sucos e lanches gastam. preco = por unidade. Cada copo ou prato usa um de cada item da lista "usa". */
export const INGREDIENTES = {
  laranja: { nome: "Laranja", emo: "🍊", preco: 2 }, uva: { nome: "Uva", emo: "🍇", preco: 3 }, morango: { nome: "Morango", emo: "🍓", preco: 4 }, abacaxi: { nome: "Abacaxi", emo: "🍍", preco: 5 }, melancia: { nome: "Melancia", emo: "🍉", preco: 6 },
  banana: { nome: "Banana", emo: "🍌", preco: 3 }, leite: { nome: "Leite", emo: "🥛", preco: 4 }, pao: { nome: "Pão", emo: "🍞", preco: 4 }, queijo: { nome: "Queijo", emo: "🧀", preco: 5 }, maca: { nome: "Maçã", emo: "🍎", preco: 6 }, farinha: { nome: "Farinha", emo: "🌾", preco: 5 }, legumes: { nome: "Legumes", emo: "🥕", preco: 10 }
};
export const CABE = 20, CAIXA = 10;
/* TERRENOS: cada compra aumenta o lote para a direita e para a frente */
export const TERRENOS = [{ w: 26, d: 20, preco: 800 }, { w: 32, d: 24, preco: 1800 }, { w: 38, d: 28, preco: 3500 }, { w: 44, d: 32, preco: 6000 }];
/* DIFICULDADES */
export const DIFS = {
  /* ganho: preço pago; chegada: movimento; contas: luz, lenha e impostos (sobe com o tamanho da casa); salario e compra: multiplicadores;
     premio: valor dos objetivos; libera: quantos clientes a mais para destravar; cai: quanto a fama cai quando alguém sai chateado */
  facil: { nome: "Fácil", emo: "🍌", moedas: 600, paciencia: 1.3, ganho: 1, chegada: 1, contas: 10, salario: 1, compra: 1, premio: 1, libera: 1, cai: 1, desc: "Clientes calmos. Bom para os pequenos." },
  normal: { nome: "Normal", emo: "🥥", moedas: 350, paciencia: .72, ganho: .85, chegada: 1.15, contas: 35, salario: 2.4, compra: 1.8, premio: .6, libera: 1.5, cai: 1.8, desc: "Precisa cuidar do dinheiro e do movimento." },
  dificil: { nome: "Difícil", emo: "🌶️", moedas: 220, paciencia: .54, ganho: .78, chegada: 1.3, contas: 55, salario: 3, compra: 2.2, premio: .4, libera: 2, cai: 2.6, desc: "Clientes apressados, contas altas e pouco lucro." },
  livre: { nome: "Livre", emo: "🏰", moedas: 99999, paciencia: 2, ganho: 1, chegada: 1.2, contas: 0, salario: 0, compra: 0, premio: 1, libera: 1, cai: 1, tudo: 1, desc: "Moedas de sobra, só para construir." }
};
/* movimento por hora: almoço e jantar enchem a casa */
export const PICO = h => 1 + 1.1 * Math.exp(-(((h - 12.3) / 1) ** 2)) + 1 * Math.exp(-(((h - 19.8) / 1.2) ** 2)) - (h < 10 ? .3 : 0);
/* EQUIPE: preço e quantos clientes servir para poder contratar cada um. sal = salário por dia. O Tito não cobra. */
export const EQUIPE = {
  garcom: { nome: "Garçom", emo: "🥤", quem: ["garcom", "garcom2", "garcom3", "garcom4", "garcom5", "garcom6"], preco: [0, 350, 700, 1100, 1600, 2200], libera: [0, 10, 35, 60, 90, 130], sal: 15, desc: "Leva sucos e lanches às mesas." },
  cozinheiro: { nome: "Cozinheiro", emo: "🍳", quem: ["chef", "chef2", "chef3"], preco: [300, 800, 1600], libera: [8, 50, 110], sal: 25, desc: "Prepara os lanches. Precisa de um fogão." },
  faxineiro: { nome: "Faxineiro", emo: "🧹", quem: ["faxina", "faxina2"], preco: [250, 700], libera: [20, 80], sal: 12, desc: "Limpa as mesas. Mesa limpa dá mais fama." },
  musico: { nome: "Músico", emo: "🎵", quem: ["musico"], preco: [600], libera: [40], sal: 20, desc: "Com música os clientes esperam mais." }
};
export const ITENS = {
  mesa: { cat: "salao", nome: "Mesa redonda", preco: 80, tam: [1, 1], mesa: 1, desc: "Os clientes comem aqui. Ponha cadeiras viradas para ela." },
  mesona: { cat: "salao", nome: "Mesa comprida", preco: 150, tam: [2, 1], mesa: 1, desc: "Cabe mais gente em volta." },
  cadeira: { cat: "salao", nome: "Cadeira", preco: 35, tam: [1, 1], assentos: 1, desc: "Só vale como lugar se estiver virada para uma mesa." },
  banco: { cat: "salao", nome: "Banco de tábua", preco: 55, tam: [2, 1], assentos: 2, desc: "Dois lugares, virado para a mesa." },
  poltrona: { cat: "salao", nome: "Poltrona", preco: 120, tam: [1, 1], assentos: 1, desc: "Confortável. Também precisa de uma mesa na frente.", charme: 2 },
  balcao: { cat: "salao", nome: "Balcão", preco: 70, tam: [1, 1], balcao: 1, passe: 1, desc: "Cabe 1 prato pronto. Encoste um no outro para fazer um balcão comprido." },
  lareira: { cat: "salao", nome: "Lareira", preco: 260, tam: [2, 1], encosta: 1, luz: [0, .55, .2, 1.6], charme: 4, desc: "Precisa ficar encostada em uma parede." },
  fogao: { cat: "cozinha", nome: "Fogão a lenha", preco: 240, tam: [1, 1], cozinha: 1, luz: [0, .3, .4, .7], fogo: 1, desc: "O cozinheiro prepara os lanches aqui. Um fogão para cada cozinheiro." },
  banquinho: { cat: "salao", nome: "Banquinho da equipe", preco: 25, tam: [1, 1], descanso: 1, desc: "Garçons e faxineiros sentam aqui quando não têm nada para fazer." },
  mesalanche: { cat: "cozinha", nome: "Mesa dos lanches", preco: 110, tam: [2, 1], cozinha: 1, passe: 6, desc: "O cozinheiro deixa os lanches prontos aqui e o garçom vem buscar. Cabem 6 pratos." },
  passe: { cat: "cozinha", nome: "Balcão de pedidos", preco: 120, tam: [1, 1], cozinha: 1, passe: 3, desc: "O cozinheiro deixa os pratos aqui e o garçom vem buscar. Cabem 3 pratos." },
  bancada: { cat: "cozinha", nome: "Bancada de preparo", preco: 90, tam: [1, 1], cozinha: 1, prepara: 1, passe: 1, desc: "Os lanches saem mais rápido, e cabe 1 prato pronto para o garçom buscar." },
  pia: { cat: "cozinha", nome: "Pia", preco: 100, tam: [1, 1], cozinha: 1, lava: 1, desc: "O faxineiro traz a louça suja e lava aqui." },
  estante: { cat: "cozinha", nome: "Despensa", preco: 130, tam: [1, 1], estoque: 20, desc: "Mostra nas prateleiras o que resta. Cabem mais 20 de cada." },
  caixotes: { cat: "cozinha", nome: "Caixotes de fruta", preco: 60, tam: [1, 1], estoque: 8, desc: "Cabem mais 8 de cada fruta e ingrediente." },
  lampiao: { cat: "enfeites", nome: "Lampião de pé", preco: 75, tam: [1, 1], luz: [0, 1.72, 0, 1], charme: 1, desc: "Ilumina à noite." },
  tocha: { cat: "enfeites", nome: "Tocha de parede", preco: 45, camada: "parede", luz: [0, 1.62, .26, .9], charme: 1, desc: "Prenda em uma parede." },
  quadro: { cat: "enfeites", nome: "Quadro do vovô", preco: 85, camada: "parede", charme: 2, desc: "Prenda em uma parede." },
  escudo: { cat: "enfeites", nome: "Escudo da família", preco: 95, camada: "parede", charme: 2, desc: "Prenda em uma parede." },
  tapete: { cat: "enfeites", nome: "Tapete", preco: 90, tam: [2, 2], camada: "tapete", charme: 2, desc: "Dá para pôr móveis em cima." },
  passadeira: { cat: "enfeites", nome: "Passadeira", preco: 60, tam: [1, 3], camada: "tapete", charme: 1, desc: "Dá para pôr móveis em cima." },
  vaso: { cat: "enfeites", nome: "Vaso de planta", preco: 40, tam: [1, 1], charme: 1, desc: "Deixa tudo mais alegre." },
  cama: { cat: "quartos", nome: "Cama de solteiro", preco: 180, tam: [1, 2], cama: 38, desc: "Um hóspede por noite. O quarto não pode ter mesas, barris nem fogão." },
  camona: { cat: "quartos", nome: "Cama de rei", preco: 480, tam: [2, 2], cama: 85, charme: 2, desc: "O hóspede paga bem mais por ela." },
  criado: { cat: "quartos", nome: "Criado-mudo", preco: 60, tam: [1, 1], luz: [0, 1.15, 0, .28], charme: 1, desc: "Com vela. Quarto bonito vale mais." },
  armario: { cat: "quartos", nome: "Guarda-roupa", preco: 150, tam: [1, 1], charme: 2, desc: "Quarto bonito vale mais." },
  bau: { cat: "quartos", nome: "Baú", preco: 90, tam: [1, 1], charme: 1, desc: "Para o hóspede guardar as coisas." },
  escada: { cat: "espaco", nome: "Escada para o 1º andar", preco: 900, tam: [1, 3], escada: 1, libera: 30, desc: "Já vem com o andar de cima pronto: assoalho e paredes." },
  arvore: { cat: "jardim", nome: "Árvore", preco: 60, tam: [1, 1], fora: 1, charme: 1, desc: "Só do lado de fora." },
  bananeira: { cat: "jardim", nome: "Bananeira", preco: 95, tam: [1, 1], fora: 1, charme: 2, desc: "Só do lado de fora." },
  moita: { cat: "jardim", nome: "Moita florida", preco: 30, tam: [1, 1], fora: 1, charme: 1, desc: "Só do lado de fora." },
  poco: { cat: "jardim", nome: "Poço", preco: 220, tam: [2, 2], fora: 1, charme: 3, desc: "Só do lado de fora." },
  placa: { cat: "jardim", nome: "Placa da estalagem", preco: 80, tam: [1, 1], fora: 1, charme: 1, desc: "Para o povo achar a estalagem." }
};
for (const k in SUCOS) ITENS[barrilDe(k)] = { cat: "sucos", nome: k === "banana" ? SUCOS[k].nome : "Suco de " + SUCOS[k].nome.toLowerCase(), preco: SUCOS[k].barril, tam: [1, 1], bebida: k, libera: SUCOS[k].libera, desc: "Cada copo vende por " + SUCOS[k].preco + " moedas. Deixe a frente livre para o garçom." };
/* metas: cada uma confere o estado de verdade. g = térreo; g.todos() junta os dois andares */
const sabores = g => new Set(g.todos().map(o => ITENS[o.t].bebida).filter(Boolean)).size, sv = g => g.s.servidos || 0;
export const METAS = [
  { id: "serve5", txt: "Atenda 5 clientes", tem: sv, alvo: 5, premio: 80 },
  { id: "lugares4", txt: "Tenha 4 lugares de sentar", tem: g => g.total().lugares, alvo: 4, premio: 100 },
  { id: "sabor2", txt: "Compre um segundo sabor", tem: sabores, alvo: 2, premio: 120 },
  { id: "serve20", txt: "Atenda 20 clientes", tem: sv, alvo: 20, premio: 200 },
  { id: "fogao", txt: "Coloque um fogão", tem: g => g.conta(o => ITENS[o.t].fogo), alvo: 1, premio: 150 },
  { id: "chef", txt: "Contrate um cozinheiro", tem: g => g.s.time.cozinheiro, alvo: 1, premio: 200 },
  { id: "lanche10", txt: "Sirva 10 lanches", tem: g => g.s.lanches || 0, alvo: 10, premio: 250 },
  { id: "lugares", txt: "Tenha 8 lugares de sentar", tem: g => g.total().lugares, alvo: 8, premio: 200 },
  { id: "luz", txt: "Coloque 3 luzes", tem: g => g.conta(o => ITENS[o.t].luz), alvo: 3, premio: 100 },
  { id: "equipe", txt: "Tenha 2 garçons", tem: g => g.s.time.garcom, alvo: 2, premio: 200 },
  { id: "charme", txt: "Chegue a 20 de charme", tem: g => g.total().charme, alvo: 20, premio: 300 },
  { id: "terreno", txt: "Compre mais terreno", tem: g => g.s.terreno, alvo: 1, premio: 300 },
  { id: "escada", txt: "Construa a escada", tem: g => g.conta(o => o.t === "escada"), alvo: 1, premio: 400 },
  { id: "hospede", txt: "Receba 3 hóspedes", tem: g => g.s.hospedes || 0, alvo: 3, premio: 300 },
  { id: "sabor4", txt: "Tenha 4 sabores de suco", tem: sabores, alvo: 4, premio: 400 },
  { id: "receitas4", txt: "Aprenda 4 receitas", tem: g => g.s.receitas.length, alvo: 4, premio: 500 },
  { id: "serve100", txt: "Atenda 100 clientes", tem: sv, alvo: 100, premio: 800 },
  { id: "camas5", txt: "Tenha 5 camas", tem: g => g.conta(o => ITENS[o.t].cama), alvo: 5, premio: 800 },
  { id: "sabor6", txt: "Tenha todos os sabores", tem: sabores, alvo: 6, premio: 1200 },
  { id: "receitas6", txt: "Aprenda todas as receitas", tem: g => g.s.receitas.length, alvo: 6, premio: 1500 },
  { id: "terreno4", txt: "Compre todo o terreno", tem: g => g.s.terreno, alvo: 4, premio: 3000 }
];
