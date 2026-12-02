/* ==========================================================================
   PARTE 1: COMUNICAÇÃO COM O BACK-END (API REST + MYSQL)
   ========================================================================== */

const API_URL = 'http://localhost:3007/api';
const RA_USUARIO_LOGADO = '2024.1.08891';

let cacheLivros = [];

const apiService = {
  async listarLivros() {
    const resp = await fetch(`${API_URL}/livros`);
    if (!resp.ok) throw new Error('Erro ao carregar livros do banco.');
    cacheLivros = await resp.json();
    return cacheLivros;
  },

  async buscarUsuario() {
    const resp = await fetch(`${API_URL}/usuario/${RA_USUARIO_LOGADO}`);
    if (!resp.ok) throw new Error('Erro ao carregar dados do usuário.');
    return await resp.json();
  },

  async listarCirculacao() {
    const resp = await fetch(`${API_URL}/admin/circulacao`);
    if (!resp.ok) throw new Error('Erro ao carregar circulação.');
    return await resp.json();
  },

  async reservarExemplar(livroId, tombo) {
    const resp = await fetch(`${API_URL}/reservas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ra: RA_USUARIO_LOGADO, livroId, tombo })
    });
    const dados = await resp.json();
    if (!resp.ok) throw new Error(dados.erro || 'Erro ao reservar.');
  },

  async renovarEmprestimo(emprestimoId) {
    const resp = await fetch(`${API_URL}/emprestimos/${emprestimoId}/renovar`, {
      method: 'POST'
    });
    const dados = await resp.json();
    if (!resp.ok) throw new Error(dados.erro || 'Não foi possível renovar.');
  },

  async registrarOperacaoBalcao(modo, ra, nome, tombo) {
    const resp = await fetch(`${API_URL}/admin/balcao`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ modo, ra, nome, tombo })
    });
    const dados = await resp.json();
    if (!resp.ok) throw new Error(dados.erro || 'Erro na operação do balcão.');
  }
};


/* ==========================================================================
   PARTE 2: NAVEGAÇÃO E ESTADO DA INTERFACE
   ========================================================================== */

let livroAtualId = 'bk-001';
let tamanhoFonteLeitor = 15;

function mostrarTela(nomeTela, botaoClicado) {
  document.querySelectorAll('.screen').forEach((tela) => tela.classList.remove('active'));
  document.getElementById(`screen-${nomeTela}`).classList.add('active');

  if (botaoClicado) {
    document.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.remove('active'));
    botaoClicado.classList.add('active');
  }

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
   PARTE 3: RENDERIZAÇÃO DAS TELAS COM OS DADOS DO MYSQL
   ========================================================================== */

async function atualizarTudo() {
  try {
    const [livros, usuario, circulacao] = await Promise.all([
      apiService.listarLivros(),
      apiService.buscarUsuario(),
      apiService.listarCirculacao()
    ]);

    renderizarCatalogo(livros);
    renderizarRanking(livros);
    renderizarDetalhesLivro(livros.find((l) => l.id === livroAtualId) || livros[0]);
    renderizarPerfil(usuario);
    renderizarAdmin(livros, usuario, circulacao);
  } catch (erro) {
    mostrarAviso('Falha ao conectar com o servidor Node/MySQL: ' + erro.message, true);
  }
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
  if (!livro) return;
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
  document.getElementById('perfil-nome').textContent = usuario.nome;
  document.getElementById('perfil-curso').textContent = usuario.curso;
  document.getElementById('stat-ativos').textContent = usuario.emprestimosAtivos.length;
  document.getElementById('stat-reservas').textContent = usuario.reservas.length;
  document.getElementById('mobile-qtd-emprestimos').textContent = usuario.emprestimosAtivos.length;
  document.getElementById('mobile-qtd-reservas').textContent = usuario.reservas.length;

  document.getElementById('lista-emprestimos-usuario').innerHTML =
    usuario.emprestimosAtivos.length === 0
      ? '<p class="muted">Nenhum empréstimo ativo no momento.</p>'
      : usuario.emprestimosAtivos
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
  renderizarCatalogo(cacheLivros);
}

function abrirDetalhesLivro(id) {
  livroAtualId = id;
  renderizarDetalhesLivro(cacheLivros.find((l) => l.id === id));
  mostrarTela('details');
}

async function acaoReservar(livroId, tombo) {
  try {
    await apiService.reservarExemplar(livroId, tombo);
    await atualizarTudo();
    mostrarAviso(`Reserva salva no MySQL para o exemplar ${tombo}!`);
  } catch (erro) {
    mostrarAviso(erro.message, true);
  }
}

function reservarPrimeiroLivre(livroId) {
  const livro = cacheLivros.find((l) => l.id === livroId);
  if (!livro) return;
  const livre = livro.exemplares.find((e) => e.status === 'Disponível') || livro.exemplares[0];
  acaoReservar(livroId, livre.tombo);
}

async function acaoRenovar(emprestimoId) {
  try {
    await apiService.renovarEmprestimo(emprestimoId);
    await atualizarTudo();
    mostrarAviso('Empréstimo renovado por +14 dias no banco de dados!');
  } catch (erro) {
    mostrarAviso(erro.message, true);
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
        ? `Empréstimo do exemplar ${tombo} gravado no MySQL!`
        : `Devolução do exemplar ${tombo} gravada no MySQL!`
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

document.addEventListener('DOMContentLoaded', atualizarTudo);