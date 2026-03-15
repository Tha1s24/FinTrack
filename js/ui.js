/* ============================================
   FINTRACK — ui.js
   Renderização da tabela, summary cards e
   população dos selects
   ============================================ */

/* ---------- Summary cards ---------- */

function atualizarSummary(transacoesDoMes) {
  const receita = transacoesDoMes
    .filter((t) => t.tipo === "receita")
    .reduce((a, t) => a + t.valor, 0);

  const despesa = transacoesDoMes
    .filter((t) => t.tipo === "despesa")
    .reduce((a, t) => a + t.valor, 0);

  const saldo = receita - despesa;

  document.getElementById("total-receita").textContent = formatarMoeda(receita);
  document.getElementById("total-despesa").textContent = formatarMoeda(despesa);

  const saldoEl = document.getElementById("saldo");
  saldoEl.textContent  = formatarMoeda(saldo);
  saldoEl.style.color  = saldo >= 0 ? "var(--blue)" : "var(--red)";
}

/* ---------- Tabela ---------- */

function renderizarTabela(transacoes) {
  const tbody = document.getElementById("tbody");
  const empty = document.getElementById("empty");

  if (!transacoes.length) {
    tbody.innerHTML = "";
    empty.classList.remove("empty--hidden");
    return;
  }

  empty.classList.add("empty--hidden");

  tbody.innerHTML = transacoes
    .map((t) => {
      const cor      = CAT_CORES[t.categoria] || "#888885";
      const partes   = t.data.split("-");
      const dataFmt  = `${partes[2]}/${partes[1]}/${partes[0]}`;
      const sinal    = t.tipo === "receita" ? "+" : "−";

      return `
        <tr>
          <td style="color:var(--muted);font-size:12px">${dataFmt}</td>
          <td>${t.descricao}</td>
          <td>
            <span class="cat-badge" style="background:${cor}18; color:${cor}">
              <span class="dot" style="background:${cor}"></span>
              ${t.categoria}
            </span>
          </td>
          <td>
            <span class="tipo-badge tipo-${t.tipo}">
              ${t.tipo === "receita" ? "↑ receita" : "↓ despesa"}
            </span>
          </td>
          <td style="text-align:right" class="valor-${t.tipo}">
            ${sinal} ${formatarMoeda(t.valor)}
          </td>
          <td style="text-align:center">
            <button class="action-btn edit" data-id="${t.id}" title="Editar">✎</button>
            <button class="action-btn del"  data-id="${t.id}" title="Excluir">✕</button>
          </td>
        </tr>`;
    })
    .join("");

  // Eventos dos botões na tabela
  tbody.querySelectorAll(".action-btn.edit").forEach((btn) => {
    btn.addEventListener("click", () => iniciarEdicao(btn.dataset.id));
  });

  tbody.querySelectorAll(".action-btn.del").forEach((btn) => {
    btn.addEventListener("click", () => excluirTransacao(btn.dataset.id));
  });
}

/* ---------- Selects de categoria ---------- */

function popularCatSelect(tipo) {
  const sel = document.getElementById("inp-cat");
  sel.innerHTML = CATEGORIAS[tipo]
    .map((c) => `<option value="${c.nome}">${c.nome}</option>`)
    .join("");
}

function popularFilterCat() {
  const sel = document.getElementById("filter-cat");
  const todasCats = [
    ...new Set(
      [...CATEGORIAS.receita, ...CATEGORIAS.despesa].map((c) => c.nome)
    ),
  ];
  sel.innerHTML =
    `<option value="todas">Todas as categorias</option>` +
    todasCats.map((c) => `<option value="${c}">${c}</option>`).join("");
}

/* ---------- Estado do formulário ---------- */

function setModoEdicao(ativo, transacao = null) {
  const titulo    = document.getElementById("form-title");
  const btnSalvar = document.getElementById("btn-salvar");
  const btnCancel = document.getElementById("btn-cancel");

  if (ativo && transacao) {
    titulo.textContent   = "✎ Editar transação";
    btnSalvar.textContent = "Atualizar";
    btnCancel.classList.remove("btn-cancel--hidden");
  } else {
    titulo.textContent   = "+ Nova transação";
    btnSalvar.textContent = "Salvar";
    btnCancel.classList.add("btn-cancel--hidden");
  }
}

function limparFormulario() {
  document.getElementById("inp-desc").value  = "";
  document.getElementById("inp-valor").value = "";
  document.getElementById("inp-data").value  = hoje();
}