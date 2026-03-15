/* ============================================
   FINTRACK — app.js
   Lógica principal: CRUD, navegação e eventos
   ============================================ */

/* ---------- Estado global ---------- */
let transactions = carregarTransacoes();
let currentTipo  = "receita";
let editId       = null;
let viewYear     = new Date().getFullYear();
let viewMonth    = new Date().getMonth();

/* ============================================
   RENDER PRINCIPAL
   ============================================ */

function render() {
  // Atualiza label do mês
  document.getElementById("month-label").textContent =
    `${MESES[viewMonth]} ${viewYear}`;

  // Filtra transações do mês atual
  const doMes = transactions.filter((t) => {
    const d = new Date(t.data + "T12:00:00");
    return d.getFullYear() === viewYear && d.getMonth() === viewMonth;
  });

  // Atualiza cards e gráfico com dados do mês inteiro
  atualizarSummary(doMes);
  atualizarGrafico(doMes);

  // Aplica filtros de busca/tipo/categoria
  const search     = document.getElementById("search").value.toLowerCase();
  const filterTipo = document.getElementById("filter-tipo").value;
  const filterCat  = document.getElementById("filter-cat").value;

  let filtradas = [...doMes];

  if (search)              filtradas = filtradas.filter((t) => t.descricao.toLowerCase().includes(search));
  if (filterTipo !== "todos")  filtradas = filtradas.filter((t) => t.tipo === filterTipo);
  if (filterCat  !== "todas")  filtradas = filtradas.filter((t) => t.categoria === filterCat);

  // Ordena da mais recente para a mais antiga
  filtradas.sort((a, b) => b.data.localeCompare(a.data));

  renderizarTabela(filtradas);
}

/* ============================================
   CRUD
   ============================================ */

function salvar() {
  const desc  = document.getElementById("inp-desc").value.trim();
  const valor = parseFloat(document.getElementById("inp-valor").value);
  const cat   = document.getElementById("inp-cat").value;
  const data  = document.getElementById("inp-data").value;

  if (!desc || !valor || valor <= 0 || !data) {
    alert("Preencha todos os campos corretamente.");
    return;
  }

  if (editId) {
    // Atualiza existente
    const idx = transactions.findIndex((t) => t.id === editId);
    if (idx !== -1) {
      transactions[idx] = { id: editId, tipo: currentTipo, descricao: desc, valor, categoria: cat, data };
    }
    cancelarEdicao();
  } else {
    // Cria novo
    transactions.push({
      id: gerarId(),
      tipo: currentTipo,
      descricao: desc,
      valor,
      categoria: cat,
      data,
    });
    limparFormulario();
  }

  salvarTransacoes(transactions);
  render();
}

function iniciarEdicao(id) {
  const t = transactions.find((t) => t.id === id);
  if (!t) return;

  editId = id;
  setTipo(t.tipo);

  document.getElementById("inp-desc").value  = t.descricao;
  document.getElementById("inp-valor").value = t.valor;
  document.getElementById("inp-data").value  = t.data;

  // Aguarda o select ser populado para definir o valor
  setTimeout(() => {
    document.getElementById("inp-cat").value = t.categoria;
  }, 10);

  setModoEdicao(true, t);

  // Rola até o formulário em mobile
  document.querySelector(".sidebar").scrollIntoView({ behavior: "smooth" });
}

function cancelarEdicao() {
  editId = null;
  limparFormulario();
  setModoEdicao(false);
  setTipo("receita");
}

function excluirTransacao(id) {
  if (!confirm("Excluir esta transação?")) return;
  transactions = transactions.filter((t) => t.id !== id);
  salvarTransacoes(transactions);
  render();
}

/* ============================================
   TIPO (RECEITA / DESPESA)
   ============================================ */

function setTipo(tipo) {
  currentTipo = tipo;

  document.getElementById("btn-receita").className =
    `tipo-btn${tipo === "receita" ? " active-receita" : ""}`;

  document.getElementById("btn-despesa").className =
    `tipo-btn${tipo === "despesa" ? " active-despesa" : ""}`;

  popularCatSelect(tipo);
}

/* ============================================
   EVENTOS
   ============================================ */

// Navegação de mês
document.getElementById("prev-month").addEventListener("click", () => {
  viewMonth--;
  if (viewMonth < 0) { viewMonth = 11; viewYear--; }
  render();
});

document.getElementById("next-month").addEventListener("click", () => {
  viewMonth++;
  if (viewMonth > 11) { viewMonth = 0; viewYear++; }
  render();
});

// Filtros
document.getElementById("search").addEventListener("input", render);
document.getElementById("filter-tipo").addEventListener("change", render);
document.getElementById("filter-cat").addEventListener("change", render);

// Formulário
document.getElementById("btn-salvar").addEventListener("click", salvar);
document.getElementById("btn-cancel").addEventListener("click", cancelarEdicao);

document.getElementById("btn-receita").addEventListener("click", () => setTipo("receita"));
document.getElementById("btn-despesa").addEventListener("click", () => setTipo("despesa"));

/* ============================================
   INICIALIZAÇÃO
   ============================================ */

(function init() {
  // Seed de dados de exemplo se localStorage estiver vazio
  if (!transactions.length) {
    transactions = gerarSeed(viewYear, viewMonth);
    salvarTransacoes(transactions);
  }

  document.getElementById("inp-data").value = hoje();

  popularCatSelect("receita");
  popularFilterCat();
  inicializarGrafico();
  render();
})();