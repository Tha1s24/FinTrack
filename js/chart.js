/* ============================================
   FINTRACK — chart.js
   Inicialização e atualização do gráfico
   ============================================ */

let donutChart = null;

function inicializarGrafico() {
  const ctx = document.getElementById("donut-chart").getContext("2d");

  donutChart = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: [],
      datasets: [
        {
          data: [],
          backgroundColor: [],
          borderWidth: 0,
          hoverOffset: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: "68%",
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: (ctx) =>
              ` ${formatarMoeda(ctx.parsed)}`,
          },
        },
      },
    },
  });
}

function atualizarGrafico(transacoesFiltradas) {
  const despesas = transacoesFiltradas.filter((t) => t.tipo === "despesa");

  // Agrupa por categoria
  const catMap = {};
  despesas.forEach((t) => {
    catMap[t.categoria] = (catMap[t.categoria] || 0) + t.valor;
  });

  const labels = Object.keys(catMap);
  const data   = labels.map((l) => catMap[l]);
  const colors = labels.map((l) => CAT_CORES[l] || "#888885");

  // Atualiza chart
  donutChart.data.labels                        = labels;
  donutChart.data.datasets[0].data             = data;
  donutChart.data.datasets[0].backgroundColor  = colors;
  donutChart.update();

  // Atualiza legenda textual
  const listEl = document.getElementById("cat-list");

  if (!labels.length) {
    listEl.innerHTML = `<div style="color:var(--muted);font-size:12px">Nenhuma despesa no período.</div>`;
    return;
  }

  const total = data.reduce((a, b) => a + b, 0);

  listEl.innerHTML = labels
    .map(
      (label, i) => `
      <div class="cat-row">
        <div class="cat-info">
          <span class="dot" style="background:${colors[i]}"></span>
          ${label}
        </div>
        <div class="cat-val" style="color:${colors[i]}">
          ${((data[i] / total) * 100).toFixed(0)}% — ${formatarMoeda(data[i])}
        </div>
      </div>`
    )
    .join("");
}