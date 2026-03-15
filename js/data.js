/* ============================================
   FINTRACK — data.js
   Categorias, dados e localStorage
   ============================================ */

const CATEGORIAS = {
  receita: [
    { nome: "Salário",       cor: "#c8f542" },
    { nome: "Freelance",     cor: "#4dffd4" },
    { nome: "Investimentos", cor: "#5c9fff" },
    { nome: "Outros",        cor: "#888885" },
  ],
  despesa: [
    { nome: "Moradia",      cor: "#ff5c5c" },
    { nome: "Alimentação",  cor: "#ffb84d" },
    { nome: "Transporte",   cor: "#ff7eb3" },
    { nome: "Saúde",        cor: "#5c9fff" },
    { nome: "Educação",     cor: "#4dffd4" },
    { nome: "Lazer",        cor: "#c8f542" },
    { nome: "Assinaturas",  cor: "#a78bfa" },
    { nome: "Outros",       cor: "#888885" },
  ],
};

// Mapa rápido de nome → cor (todas as categorias)
const CAT_CORES = {};
[...CATEGORIAS.receita, ...CATEGORIAS.despesa].forEach((c) => {
  CAT_CORES[c.nome] = c.cor;
});

const MESES = [
  "Janeiro", "Fevereiro", "Março", "Abril",
  "Maio", "Junho", "Julho", "Agosto",
  "Setembro", "Outubro", "Novembro", "Dezembro",
];

/* ---------- localStorage ---------- */

function carregarTransacoes() {
  return JSON.parse(localStorage.getItem("fintrack_v2") || "[]");
}

function salvarTransacoes(lista) {
  localStorage.setItem("fintrack_v2", JSON.stringify(lista));
}

/* ---------- Dados de exemplo (seed) ---------- */

function gerarSeed(ano, mes) {
  const m = `${ano}-${String(mes + 1).padStart(2, "0")}`;
  return [
    { id: "1", tipo: "receita",  descricao: "Salário mensal",        valor: 5500, categoria: "Salário",      data: `${m}-05` },
    { id: "2", tipo: "despesa",  descricao: "Aluguel",                valor: 1400, categoria: "Moradia",      data: `${m}-10` },
    { id: "3", tipo: "despesa",  descricao: "Mercado semanal",        valor: 320,  categoria: "Alimentação",  data: `${m}-08` },
    { id: "4", tipo: "despesa",  descricao: "Passagem de ônibus",     valor: 180,  categoria: "Transporte",   data: `${m}-07` },
    { id: "5", tipo: "receita",  descricao: "Freela de design",       valor: 900,  categoria: "Freelance",    data: `${m}-12` },
    { id: "6", tipo: "despesa",  descricao: "Netflix / Spotify",      valor: 55,   categoria: "Assinaturas",  data: `${m}-01` },
    { id: "7", tipo: "despesa",  descricao: "Academia",               valor: 120,  categoria: "Saúde",        data: `${m}-03` },
    { id: "8", tipo: "despesa",  descricao: "Restaurante com amigos", valor: 210,  categoria: "Lazer",        data: `${m}-14` },
    { id: "9", tipo: "despesa",  descricao: "Curso online",           valor: 97,   categoria: "Educação",     data: `${m}-02` },
  ];
}

/* ---------- Utilitários ---------- */

function formatarMoeda(valor) {
  return "R$ " + valor.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function hoje() {
  return new Date().toISOString().split("T")[0];
}

function gerarId() {
  return Date.now().toString();
}