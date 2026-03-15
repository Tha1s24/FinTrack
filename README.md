# 💸 Fintrack — Controlador de Gastos Pessoais

> Aplicação web de controle financeiro pessoal, desenvolvida com HTML, CSS e JavaScript puro. Permite registrar receitas e despesas, visualizar o saldo mensal e acompanhar gastos por categoria com gráficos interativos.

<br>

## 🖥️ Preview

[![Fintrack Preview](https://via.placeholder.com/900x450/0e0e10/c8f542?text=Clique+para+acessar+o+projeto)](https://seu-usuario.github.io/fintrack)

<div align="center">

🔗 **[Acessar projeto online](https://seu-usuario.github.io/fintrack)**

[![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-222222?style=for-the-badge&logo=github&logoColor=white)](https://seu-usuario.github.io/fintrack)
[![Status](https://img.shields.io/badge/Status-Online-c8f542?style=for-the-badge)](https://seu-usuario.github.io/fintrack)

</div>

> _Substitua `seu-usuario` e os links pela sua URL de deploy real (GitHub Pages, Vercel, Netlify, etc.) e troque a imagem por um screenshot do projeto._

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
| [Chart.js](https://www.chartjs.org/) | 4.4.1 | Gráfico de rosca por categoria |
| Google Fonts | — | Tipografia (Syne + DM Mono) |

> Nenhum framework foi utilizado. Projeto 100% vanilla.

<br>

## 📁 Estrutura do Projeto

```
fintrack/
├── index.html          ← Estrutura e marcação da página
├── css/
│   └── style.css       ← Todos os estilos e variáveis CSS
├── js/
│   ├── data.js         ← Categorias, localStorage e utilitários
│   ├── chart.js        ← Inicialização e atualização do gráfico
│   ├── ui.js           ← Renderização da tabela e formulário
│   └── app.js          ← Lógica principal: CRUD e eventos
└── README.md
```

<br>

## 🚀 Como Executar Localmente

### Pré-requisitos

- [VS Code](https://code.visualstudio.com/) instalado
- Extensão **Live Server** (Ritwick Dey) — instale pela aba de extensões (`Ctrl+Shift+X`)

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/fintrack.git

# 2. Acesse a pasta do projeto
cd fintrack

# 3. Abra no VS Code
code .
```

Após abrir no VS Code:
1. Clique com o botão direito no arquivo `index.html`
2. Selecione **"Open with Live Server"**
3. O projeto abrirá automaticamente em `http://127.0.0.1:5500`

### Alternativa via terminal (requer Node.js)

```bash
# Instalar o servidor HTTP globalmente (apenas uma vez)
npm install -g http-server

# Iniciar o servidor na pasta do projeto
http-server -p 3000 -o
```

Ou sem instalar nada:

```bash
npx serve .
```

> ⚠️ **Não abra o `index.html` diretamente pelo explorador de arquivos.** O Chart.js é carregado via CDN e pode ser bloqueado pelo navegador sem um servidor local.

<br>

## 📦 Dependências Externas (via CDN)

Não é necessário instalar nada com `npm`. As dependências são carregadas automaticamente pelo `index.html`:

```html
<!-- Chart.js -->
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.min.js"></script>

<!-- Google Fonts: Syne + DM Mono -->
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Syne:wght@400;600;700;800&display=swap" rel="stylesheet">
```

<br>

## 🗂️ Categorias Disponíveis

| Tipo | Categorias |
|---|---|
| 💚 Receita | Salário, Freelance, Investimentos, Outros |
| 🔴 Despesa | Moradia, Alimentação, Transporte, Saúde, Educação, Lazer, Assinaturas, Outros |

<br>

## 🔮 Melhorias Futuras

- [ ] Exportar relatório em PDF ou CSV
- [ ] Metas de economia mensais
- [ ] Modo claro / escuro alternável
- [ ] Gráfico de evolução mensal (linha)
- [ ] Suporte a múltiplas contas
- [ ] Integração com API REST (back-end)

<br>

## 👨‍💻 Desenvolvido por

<table>
  <tr>
    <td align="center">
      <b>Seu Nome Aqui</b>
      <br><br>
      <a href="https://github.com/seu-usuario">
        <img src="https://img.shields.io/badge/GitHub-seu--usuario-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub">
      </a>
      <br><br>
      <a href="https://linkedin.com/in/seu-usuario">
        <img src="https://img.shields.io/badge/LinkedIn-seu--usuario-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn">
      </a>
    </td>
  </tr>
</table>

<br>

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<p align="center">
  Feito com 💚 e JavaScript puro
</p>