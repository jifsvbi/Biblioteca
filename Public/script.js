/* ==========================================================================
   PARTE 1: CAMADA DE DADOS E SERVIÇOS (PRONTA PARA CONECTAR AO BACK-END)
   - Não utiliza localStorage (dados ficam apenas em memória).
   - Quando tiver sua API REST, substitua o conteúdo destas funções por fetch().
   ========================================================================== */

const bancoEmMemoria = {
  livros: [
    {
      id: 'bk-001',
      titulo: 'Dom Casmurro: Edição Crítica e Anotada',
      autor: 'Machado de Assis',
      editora: 'Editora Universitária Nacional',
      ano: 2024,
      isbn: '978-85-359-0277-8',
      categoria: 'Literatura Brasileira',
      paginas: 416,
      emprestimosMes: 89,
      sinopse:
        'Edição crítica com notas filológicas, variantes textuais e ensaios introdutórios sobre a obra-prima de Machado de Assis.',
      exemplares: [
        { tombo: 'BIB-2024-00101', campus: 'Biblioteca Central', estante: 'Estante B-14', status: 'Disponível' },
        { tombo: 'BIB-2024-00102', campus: 'Biblioteca Central', estante: 'Sala Especial 03', status: 'Disponível' },
        { tombo: 'BIB-2024-00103', campus: 'Setorial Humanidades', estante: 'Estante L-02', status: 'Emprestado' }
      ]
    },
    {
      id: 'bk-002',
      titulo: 'Arquitetura de Sistemas Distribuídos Modernos',
      autor: 'Dra. Helena Vasconcelos',
      editora: 'Imprensa Politécnica',
      ano: 2025,
      isbn: '978-65-550-1184-2',
      categoria: 'Ciência da Computação',
      paginas: 528,
      emprestimosMes: 114,
      sinopse:
        'Guia completo sobre consenso distribuído, tolerância a falhas, replicação de dados e escalabilidade em nuvem.',
      exemplares: [
        { tombo: 'BIB-2025-00410', campus: 'Setorial Exatas', estante: 'Estante C-08', status: 'Disponível' },
        { tombo: 'BIB-2025-00411', campus: 'Biblioteca Central', estante: 'Estante T-19', status: 'Emprestado' }
      ]
    },
    {
      id: 'bk-003',
      titulo: 'História Econômica do Brasil Contemporâneo',
      autor: 'Prof. Antônio Carlos Nogueira',
      editora: 'Editora Acadêmica Paulista',
      ano: 2024,
      isbn: '978-85-713-9402-1',
      categoria: 'Economia & História',
      paginas: 384,
      emprestimosMes: 96,
      sinopse:
        'Análise documental e estatística dos ciclos produtivos, instituições e desenvolvimento regional brasileiro.',
      exemplares: [
        { tombo: 'BIB-2024-00822', campus: 'Biblioteca Central', estante: 'Estante E-04', status: 'Disponível' }
      ]
    },
    {
      id: 'bk-004',
      titulo: 'Ecologia Tropical e Conservação da Biodiversidade',
      autor: 'Marina Prado & Carlos Teles',
      editora: 'Edições Biociências',
      ano: 2025,
      isbn: '978-65-890-3321-0',
      categoria: 'Ciências Biológicas',
      paginas: 462,
      emprestimosMes: 74,
      sinopse:
        'Estudos de campo na Mata Atlântica e Amazônia combinados com modelagem ecológica e mudanças climáticas.',
      exemplares: [
        { tombo: 'BIB-2025-00915', campus: 'Setorial Biociências', estante: 'Estante BIO-11', status: 'Disponível' }
      ]
    }
  ],

  usuario: {
    ra: '2024.1.08891',
    nome: 'Ana Clara Silva',
    emprestimosAtivos: [
      {
        id: 'EMP-9088',
        titulo: 'Arquitetura de Sistemas Distribuídos Modernos',
        tombo: 'BIB-2025-00411',
        devolucao: '25/11/2026',
        renovacoes: 0
      },
      {
        id: 'EMP-9041',
        titulo: 'Metodologia da Pesquisa Científica',
        tombo: 'BIB-2023-00301',
        devolucao: '22/11/2026',
        renovacoes: 1
      }
    ],
    reservas: [
      {
        id: 'RES-412',
        titulo: 'História Econômica do Brasil Contemporâneo',
        campus: 'Biblioteca Central',
        status: 'Pronto para Retirada'
      }
    ]
  },

  circulacao: [
    { protocolo: 'EMP-9094', leitor: 'Lucas Mendes (2023.2.04412)', obra: 'Dom Casmurro (BIB-2024-00103)', devolucao: '28/11/2026', status: 'Em dia' },
    { protocolo: 'EMP-9088', leitor: 'Ana Clara Silva (2024.1.08891)', obra: 'Arquitetura de Sistemas (BIB-2025-00411)', devolucao: '25/11/2026', status: 'Em dia' },
    { protocolo: 'EMP-8970', leitor: 'Rafael Oliveira (2022.1.01933)', obra: 'Introdução à Análise Real (BIB-2021-00712)', devolucao: '15/11/2026', status: 'Em atraso' }
  ]
};

// Objeto que centraliza as chamadas (futura ponte com seu Back-end)
const apiService = {
  async listarLivros() {
    // Futuro Back-end: return await (await fetch('/api/livros')).json();
    return bancoEmMemoria.livros;
  },

  async buscarUsuario() {
    // Futuro Back-end: return await (await fetch('/api/usuario')).json();
    return bancoEmMemoria.usuario;
  },

  async listarCirculacao() {
    // Futuro Back-end: return await (await fetch('/api/admin/circulacao')).json();
    return bancoEmMemoria.circulacao;
  },

  async reservarExemplar(livroId, tombo) {
    // Futuro Back-end: await fetch('/api/reservas', { method: 'POST', body: JSON.stringify({ livroId, tombo }) });
    const livro = bancoEmMemoria.livros.find((l) => l.id === livroId);
    const exemplar = livro.exemplares.find((e) => e.tombo === tombo);

    if (exemplar.status === 'Disponível') {
      exemplar.status = 'Reservado';
    }

    bancoEmMemoria.usuario.reservas.unshift({
      id: 'RES-' + Math.floor(100 + Math.random() * 900),
      titulo: livro.titulo,
      campus: exemplar.campus,
      status: 'Pronto para Retirada'
    });
  },

  async renovarEmprestimo(emprestimoId) {
    // Futuro Back-end: await fetch(`/api/emprestimos/${emprestimoId}/renovar`, { method: 'POST' });
    const item = bancoEmMemoria.usuario.emprestimosAtivos.find((e) => e.id === emprestimoId);
    if (item && item.renovacoes < 2) {
      item.renovacoes += 1;
      item.devolucao = '09/12/2026';
      return true;
    }
    return false;
  },

  async registrarOperacaoBalcao(modo, ra, nome, tombo) {
    // Futuro Back-end: await fetch(`/api/admin/${modo}`, { method: 'POST', ... });
    let livroEncontrado = null;
    let exemplarEncontrado = null;

    for (const livro of bancoEmMemoria.livros) {
      const ex = livro.exemplares.find((e) => e.tombo.toUpperCase() === tombo.toUpperCase());
      if (ex) {
        livroEncontrado = livro;
        exemplarEncontrado = ex;
        break;
      }
    }

    if (!exemplarEncontrado) {
      throw new Error(`Código "${tombo}" não encontrado no acervo.`);
    }

    if (modo === 'emprestimo') {
      if (exemplarEncontrado.status === 'Emprestado') {
        throw new Error(`O exemplar ${tombo} já está emprestado.`);
      }
      exemplarEncontrado.status = 'Emprestado';
      bancoEmMemoria.circulacao.unshift({
        protocolo: 'EMP-' + Math.floor(9100 + Math.random() * 899),
        leitor: `${nome} (${ra})`,
        obra: `${livroEncontrado.titulo} (${exemplarEncontrado.tombo})`,
        devolucao: '02/12/2026',
        status: 'Em dia'
      });
    } else {
      exemplarEncontrado.status = 'Disponível';
      bancoEmMemoria.circulacao = bancoEmMemoria.circulacao.filter(
        (c) => !c.obra.toUpperCase().includes(tombo.toUpperCase())
      );
    }
  }
};


/* ==========================================================================
   PARTE 2: NAVEGAÇÃO E ESTADO DA INTERFACE
   ========================================================================== */

let livroAtualId = 'bk-001';
let tamanhoFonteLeitor = 15;

function mostrarTela(nomeTela, botaoClicado) {
  // Esconde todas as telas
  document.querySelectorAll('.screen').forEach((tela) => tela.classList.remove('active'));
  // Mostra a tela escolhida
  document.getElementById(`screen-${nomeTela}`).classList.add('active');

  // Atualiza botão ativo na barra superior
  if (botaoClicado) {
    document.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.remove('active'));
    botaoClicado.classList.add('active');
  }

  // Esconde cabeçalho público quando estiver no painel administrativo
  const header = document.getElementById('main-header');
  const footer = document.getElementById('main-footer');
  if (nomeTela === 'admin') {
    header.classList.add('hidden');
    footer.classList.add('hidden');
  } else {
    header.classList.remove('hidden');
    footer.classList.remove('hidden');
  }

  window.scrollTo(0, 0);
}

function mostrarAviso(mensagem, erro = false) {
  const toast = document.getElementById('toast');
  toast.textContent = mensagem;
  toast.className = erro ? 'toast error' : 'toast';
  setTimeout(() => toast.classList.add('hidden'), 3200);
}


/* ==========================================================================
   PARTE 3: FUNÇÕES DE RENDERIZAÇÃO (PREENCHEM O HTML)
   ========================================================================== */

async function atualizarTudo() {
  const livros = await apiService.listarLivros();
  const usuario = await apiService.buscarUsuario();
  const circulacao = await apiService.listarCirculacao();

  renderizarCatalogo(livros);
  renderizarRanking(livros);
  renderizarDetalhesLivro(livros.find((l) => l.id === livroAtualId) || livros[0]);
  renderizarPerfil(usuario);
  renderizarAdmin(livros, usuario, circulacao);
}

function renderizarCatalogo(livros) {
  const termo = document.getElementById('input-busca').value.toLowerCase();
  const categoria = document.getElementById('select-categoria').value;
  const apenasDisponiveis = document.getElementById('check-disponivel').checked;

  const filtrados = livros.filter((livro) => {
    const bateTexto =
      livro.titulo.toLowerCase().includes(termo) ||
      livro.autor.toLowerCase().includes(termo) ||
      livro.isbn.toLowerCase().includes(termo);
    const bateCategoria = categoria === 'Todas' || livro.categoria === categoria;
    const temLivre = livro.exemplares.some((e) => e.status === 'Disponível');
    return bateTexto && bateCategoria && (!apenasDisponiveis || temLivre);
  });

  const grid = document.getElementById('grid-livros');
  grid.innerHTML = filtrados
    .map((livro) => {
      const livres = livro.exemplares.filter((e) => e.status === 'Disponível').length;
      return `
        <div class="book-card" onclick="abrirDetalhesLivro('${livro.id}')">
          <div>
            <div class="book-cover">
              <span class="badge ${livres > 0 ? 'badge-green' : 'badge-amber'}">
                ${livres > 0 ? livres + ' disponível' : 'Emprestado'}
              </span>
              <h4>${livro.titulo}</h4>
              <small>${livro.autor}</small>
            </div>
            <span class="muted">${livro.categoria} • ${livro.ano}</span>
            <h3>${livro.titulo}</h3>
            <p class="muted">${livro.autor}</p>
          </div>
          <div class="book-card-footer">
            <span>★ 4.9</span>
            <span class="text-amber">Ver detalhes →</span>
          </div>
        </div>
      `;
    })
    .join('');
}

function renderizarRanking(livros) {
  const top3 = [...livros].sort((a, b) => b.emprestimosMes - a.emprestimosMes).slice(0, 3);
  document.getElementById('grid-mais-emprestados').innerHTML = top3
    .map(
      (livro, i) => `
      <div class="ranking-card" onclick="abrirDetalhesLivro('${livro.id}')" style="cursor:pointer">
        <span class="badge badge-amber">${i + 1}º lugar • ${livro.emprestimosMes} empréstimos</span>
        <h3 style="margin-top:8px">${livro.titulo}</h3>
        <p class="muted">${livro.autor}</p>
      </div>
    `
    )
    .join('');
}

function renderizarDetalhesLivro(livro) {
  const container = document.getElementById('detalhes-livro-container');
  container.innerHTML = `
    <div class="details-grid">
      <div class="card">
        <div class="book-cover" style="height:260px">
          <span>${livro.categoria}</span>
          <h4>${livro.titulo}</h4>
          <small>${livro.autor}</small>
        </div>
        <button class="btn btn-secondary btn-full" onclick="reservarPrimeiroLivre('${livro.id}')">
          Reservar Exemplar
        </button>
        <button class="btn btn-outline btn-full" onclick="mostrarTela('mobile')">
          Ler Amostra Digital
        </button>
      </div>

      <div>
        <div class="card">
          <span class="badge badge-primary">${livro.categoria}</span>
          <h1 style="margin:8px 0">${livro.titulo}</h1>
          <p class="muted">Autor: <strong>${livro.autor}</strong> • ISBN: ${livro.isbn}</p>
          <p style="margin-top:16px">${livro.sinopse}</p>

          <div class="meta-grid">
            <div><span class="muted">Editora</span><br><strong>${livro.editora}</strong></div>
            <div><span class="muted">Ano</span><br><strong>${livro.ano}</strong></div>
            <div><span class="muted">Páginas</span><br><strong>${livro.paginas} p.</strong></div>
          </div>
        </div>

        <div class="card">
          <h3>Exemplares no Acervo</h3>
          <div class="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Tombo</th>
                  <th>Unidade</th>
                  <th>Localização</th>
                  <th>Status</th>
                  <th>Ação</th>
                </tr>
              </thead>
              <tbody>
                ${livro.exemplares
                  .map(
                    (ex) => `
                  <tr>
                    <td><strong>${ex.tombo}</strong></td>
                    <td>${ex.campus}</td>
                    <td>${ex.estante}</td>
                    <td>
                      <span class="badge ${ex.status === 'Disponível' ? 'badge-green' : 'badge-amber'}">
                        ${ex.status}
                      </span>
                    </td>
                    <td>
                      <button class="btn btn-primary" onclick="acaoReservar('${livro.id}', '${ex.tombo}')">
                        ${ex.status === 'Disponível' ? 'Reservar' : 'Fila'}
                      </button>
                    </td>
                  </tr>
                `
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderizarPerfil(usuario) {
  document.getElementById('stat-ativos').textContent = usuario.emprestimosAtivos.length;
  document.getElementById('stat-reservas').textContent = usuario.reservas.length;
  document.getElementById('mobile-qtd-emprestimos').textContent = usuario.emprestimosAtivos.length;
  document.getElementById('mobile-qtd-reservas').textContent = usuario.reservas.length;

  document.getElementById('lista-emprestimos-usuario').innerHTML = usuario.emprestimosAtivos
    .map(
      (emp) => `
      <div class="list-row">
        <div>
          <strong>${emp.titulo}</strong>
          <p class="muted">Tombo: ${emp.tombo} • Devolução: ${emp.devolucao}</p>
        </div>
        <button class="btn btn-primary" onclick="acaoRenovar('${emp.id}')">
          Renovar (${emp.renovacoes}/2)
        </button>
      </div>
    `
    )
    .join('');

  document.getElementById('lista-reservas-usuario').innerHTML =
    usuario.reservas.length === 0
      ? '<p class="muted">Nenhuma reserva ativa.</p>'
      : usuario.reservas
          .map(
            (res) => `
          <div class="list-row">
            <div>
              <span class="badge badge-green">${res.status}</span>
              <h4 style="margin-top:4px">${res.titulo}</h4>
              <p class="muted">${res.campus}</p>
            </div>
          </div>
        `
          )
          .join('');
}

function renderizarAdmin(livros, usuario, circulacao) {
  const totalLivres = livros.reduce(
    (soma, l) => soma + l.exemplares.filter((e) => e.status === 'Disponível').length,
    0
  );

  document.getElementById('kpi-emprestimos').textContent = circulacao.length;
  document.getElementById('kpi-disponiveis').textContent = totalLivres;
  document.getElementById('kpi-reservas').textContent = usuario.reservas.length;

  document.getElementById('tabela-circulacao-body').innerHTML = circulacao
    .map(
      (item) => `
      <tr>
        <td><strong>${item.protocolo}</strong></td>
        <td>${item.leitor}</td>
        <td>${item.obra}</td>
        <td>${item.devolucao}</td>
        <td>
          <span class="badge ${item.status === 'Em atraso' ? 'badge-red' : 'badge-green'}">
            ${item.status}
          </span>
        </td>
      </tr>
    `
    )
    .join('');
}


/* ==========================================================================
   PARTE 4: EVENTOS E AÇÕES DO USUÁRIO
   ========================================================================== */

function filtrarCatalogo() {
  atualizarTudo();
}

function abrirDetalhesLivro(id) {
  livroAtualId = id;
  atualizarTudo();
  mostrarTela('details');
}

async function acaoReservar(livroId, tombo) {
  await apiService.reservarExemplar(livroId, tombo);
  await atualizarTudo();
  mostrarAviso(`Reserva confirmada para o exemplar ${tombo}!`);
}

function reservarPrimeiroLivre(livroId) {
  const livro = bancoEmMemoria.livros.find((l) => l.id === livroId);
  const livre = livro.exemplares.find((e) => e.status === 'Disponível') || livro.exemplares[0];
  acaoReservar(livroId, livre.tombo);
}

async function acaoRenovar(emprestimoId) {
  const ok = await apiService.renovarEmprestimo(emprestimoId);
  if (ok) {
    await atualizarTudo();
    mostrarAviso('Empréstimo renovado por +14 dias!');
  } else {
    mostrarAviso('Limite máximo de 2 renovações atingido.', true);
  }
}

function alternarCamposBalcao() {
  const modo = document.getElementById('balcao-modo').value;
  document.getElementById('campo-ra').style.display = modo === 'emprestimo' ? 'flex' : 'none';
  document.getElementById('campo-nome').style.display = modo === 'emprestimo' ? 'flex' : 'none';
}

async function processarBalcao(event) {
  event.preventDefault();
  const modo = document.getElementById('balcao-modo').value;
  const ra = document.getElementById('balcao-ra').value;
  const nome = document.getElementById('balcao-nome').value;
  const tombo = document.getElementById('balcao-tombo').value.trim();

  try {
    await apiService.registrarOperacaoBalcao(modo, ra, nome, tombo);
    await atualizarTudo();
    mostrarAviso(
      modo === 'emprestimo'
        ? `Empréstimo do exemplar ${tombo} registrado!`
        : `Devolução do exemplar ${tombo} concluída!`
    );
  } catch (erro) {
    mostrarAviso(erro.message, true);
  }
}

function mudarFonte(delta) {
  tamanhoFonteLeitor = Math.min(20, Math.max(12, tamanhoFonteLeitor + delta));
  document.getElementById('leitor-conteudo').style.fontSize = `${tamanhoFonteLeitor}px`;
}

function mudarTemaLeitor(tema) {
  const leitor = document.getElementById('phone-reader');
  leitor.classList.remove('reader-light', 'reader-sepia', 'reader-dark');
  leitor.classList.add(`reader-${tema}`);
}

// Inicializa as telas ao abrir a página
document.addEventListener('DOMContentLoaded', atualizarTudo);