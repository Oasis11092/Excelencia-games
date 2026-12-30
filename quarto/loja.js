/* DECORAÇÃO: o que dá para trocar no quarto e quanto custa em bananas. preco 0 = já é seu. */
export const LOJA = [
  { id: "parede", nome: "Parede", emo: "🎨", itens: { noite: ["Azul-noite", 0, "#3d4a6b"], mata: ["Verde-mata", 30, "#3f5f4c"], laranja: ["Laranja do clube", 40, "#b5602c"], vinho: ["Vinho", 40, "#6b2f3d"], areia: ["Areia", 30, "#c4ad8c"], lilas: ["Lilás", 40, "#7a6a9c"], tijolo: ["Tijolinho", 120, "#8f4c38"], ripa: ["Ripa de madeira", 150, "#8a5a36"] } },
  { id: "janela", nome: "Janela", emo: "🌳", itens: { noite: ["Floresta à noite", 0, "linear-gradient(#101c38 40%,#2f4a5a)"], tarde: ["Fim de tarde", 40, "linear-gradient(#e98a5c 30%,#ffd193 60%,#6a5a34)"], dia: ["Floresta de dia", 40, "linear-gradient(#bfe3ef 35%,#5f9a48)"], chuva: ["Dia de chuva", 60, "linear-gradient(#7f9296 40%,#56705c)"] } },
  { id: "piso", nome: "Piso", emo: "🪵", itens: { carvalho: ["Carvalho", 0, "#a9794c"], escuro: ["Madeira escura", 50, "#5a3a26"], cinza: ["Madeira cinza", 50, "#8b857c"], xadrez: ["Xadrez", 90, "#d8d2c4"], carpete: ["Carpete", 70, "#5b6478"] } },
  { id: "tapete", nome: "Tapete", emo: "🧶", itens: { redondo: ["Redondo cru", 0, "#d9cdb8"], listra: ["Listrado", 40, "#c8672f"], folha: ["Folha", 60, "#4d7f45"], banana: ["Banana", 90, "#f0c53a"], clube: ["Do clube", 120, "#1d1a1a"] } },
  { id: "cama", nome: "Cama", emo: "🛏️", itens: { azul: ["Azul", 0, "#4b6fa8"], laranja: ["Laranja", 30, "#d8712c"], verde: ["Verde", 30, "#4f8a5b"], rosa: ["Rosa", 30, "#c97a92"], xadrez: ["Xadrez", 60, "#a83a34"], espaco: ["Espaço", 90, "#262a55"] } },
  { id: "led", nome: "Luz de LED", emo: "💡", itens: { laranja: ["Laranja", 0, "#ff8a3c"], azul: ["Azul", 30, "#4a8dff"], roxo: ["Roxo", 30, "#a45cff"], verde: ["Verde", 30, "#4fe08a"], rosa: ["Rosa", 30, "#ff6fae"], muda: ["Muda de cor", 150, "arco"] } },
  { id: "puff", nome: "Puffs", emo: "🫘", itens: { mostarda: ["Mostarda", 0, "#c9922e"], verde: ["Verde", 25, "#5b8a4e"], azul: ["Azul", 25, "#456a9c"], vinho: ["Vinho", 25, "#8a3440"], preto: ["Preto", 25, "#34343a"] } },
  { id: "coisas", nome: "Objetos", emo: "🪴", varios: 1, itens: { planta: ["Planta", 30, "🪴"], bola: ["Bola de futebol", 25, "⚽"], violao: ["Violão", 80, "🎸"], skate: ["Skate", 60, "🛹"], globo: ["Globo", 45, "🌎"], estrelas: ["Estrelas no teto", 70, "✨"], lava: ["Abajur de lava", 90, "🫧"], aquario: ["Aquário", 200, "🐠"], barraca: ["Barraca de acampar", 250, "⛺"], bandeiras: ["Bandeirinhas", 40, "🎏"], cesta: ["Cesta de basquete", 80, "🏀"], poster: ["Pôsteres dos jogos", 50, "🖼️"] } }
];
const pad = () => Object.fromEntries(LOJA.filter(c => !c.varios).map(c => [c.id, Object.keys(c.itens)[0]]));
export const quarto = () => { let q = {}; try { q = (MAC.prof().quarto) || {}; } catch (e) { } return { ...pad(), ...q, coisas: Array.isArray(q.coisas) ? q.coisas : [] }; };
export const guarda = q => { try { const p = MAC.prof(); p.quarto = q; MAC.setProf(p); } catch (e) { } };
export const tem = (c, k) => LOJA.find(x => x.id === c).itens[k][1] === 0 || MAC.owns("q:" + c + ":" + k);
export const compra = (c, k) => MAC.buy("q:" + c + ":" + k, LOJA.find(x => x.id === c).itens[k][1]);
