# 💸 Fintrack — Controlador de Gastos Pessoais

> Aplicação web de controle financeiro pessoal, desenvolvida com HTML, CSS e JavaScript puro. Permite registrar receitas e despesas, visualizar o saldo mensal e acompanhar gastos por categoria com gráficos interativos.

<br>

## 🖥️ Preview

[![Fintrack Preview](https://via.placeholder.com/900x450/0e0e10/c8f542?text=Clique+para+acessar+o+projeto)](https://fin-track-ten-dun.vercel.app/)

<div align="center">

🔗 **[Acessar projeto online](https://fin-track-ten-dun.vercel.app/)**

[![Deploy](https://img.shields.io/badge/Deploy-Vercel-222222?style=for-the-badge&logo=vercel&logoColor=white)](https://fin-track-ten-dun.vercel.app/)
[![Status](https://img.shields.io/badge/Status-Online-c8f542?style=for-the-badge)](https://fin-track-ten-dun.vercel.app/)

</div>

<br>

## ✨ Funcionalidades

- ➕ **Criar** transações de receita ou despesa
- ✏️ **Editar** transações existentes
- 🗑️ **Excluir** transações com confirmação
- 💾 **Persistência** de dados via `localStorage`
- 📅 **Navegação por mês** para visualizar o histórico
- 🔍 **Busca** por descrição em tempo real
- 🎛️ **Filtros** por tipo (receita/despesa) e categoria
- 📊 **Gráfico de rosca** com distribuição de despesas por categoria
- 📱 **Layout responsivo** adaptado para mobile e desktop

<br>

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Versão | Finalidade |
|---|---|---|
| HTML5 | — | Estrutura semântica da página |
| CSS3 | — | Estilização, Grid Layout e responsividade |
| JavaScript ES6+ | — | Lógica, CRUD e manipulação do DOM |
| Chart.js | 4.4.1 | Gráfico de rosca por categoria |
| Google Fonts | — | Tipografia (Syne + DM Mono) |

> Nenhum framework foi utilizado. Projeto 100% **Vanilla JavaScript**.

<br>

## 📁 Estrutura do Projeto

```

fintrack/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js
│   ├── chart.js
│   ├── ui.js
│   └── app.js
└── README.md

````

<br>

## 🚀 Como Executar Localmente

### Pré-requisitos

- VS Code instalado
- Extensão **Live Server** (Ritwick Dey)

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/Tha1s24/FinTrack.git

# 2. Acesse a pasta do projeto
cd FinTrack

# 3. Abra no VS Code
code .
````

Depois:

1. Clique com botão direito em `index.html`
2. Clique em **Open with Live Server**

O projeto abrirá em:

```
http://127.0.0.1:5500
```

<br>

### Alternativa via terminal (Node.js)

```bash
npm install -g http-server
http-server -p 3000 -o
```

ou

```bash
npx serve .
```

<br>

## 📦 Dependências Externas (CDN)

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>

<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Syne:wght@400;600;700;800&display=swap" rel="stylesheet">
```

<br>

## 🗂️ Categorias

| Tipo       | Categorias                                                                    |
| ---------- | ----------------------------------------------------------------------------- |
| 💚 Receita | Salário, Freelance, Investimentos, Outros                                     |
| 🔴 Despesa | Moradia, Alimentação, Transporte, Saúde, Educação, Lazer, Assinaturas, Outros |

<br>

## 🔮 Melhorias Futuras

* [ ] Exportar relatório em PDF ou CSV
* [ ] Metas de economia mensais
* [ ] Modo claro / escuro
* [ ] Gráfico de evolução mensal
* [ ] Suporte a múltiplas contas
* [ ] Integração com API (back-end)

<br>

## 👨‍💻 Desenvolvido por

<table>
<tr>
<td align="center">

**Thaís Vitória Ferraz Rangel**

<br>

<a href="https://github.com/Tha1s24">
<img src="https://img.shields.io/badge/GitHub-Tha1s24-181717?style=for-the-badge&logo=github&logoColor=white">
</a>

<br><br>

<a href="https://www.linkedin.com/in/thais-vitória-ferraz-rangel">
<img src="https://img.shields.io/badge/LinkedIn-Thaís%20Rangel-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white">
</a>

</td>
</tr>
</table>

<br>

## 📄 Licença

Este projeto está sob a licença **MIT**.
Veja o arquivo `LICENSE` para mais detalhes.

---

<p align="center">
Feito com 💚 e JavaScript puro
</p>
```





