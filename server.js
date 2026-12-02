const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Serve o front-end da raiz do projeto
app.use(express.static(__dirname));

// =========================================================
// CONFIGURAÇÃO DA CONEXÃO COM O MYSQL
// =========================================================
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3307),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bibliotech',
  waitForConnections: true,
  connectionLimit: 10
});

function formatarDataBR(data) {
  if (!data) return '';
  const d = new Date(data);
  return d.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
}

// =========================================================
// ROTAS DA API REST
// =========================================================

// 1. Listar todos os livros com seus respectivos exemplares
app.get('/api/livros', async (req, res) => {
  try {
    const [livros] = await pool.query('SELECT * FROM livros');
    const [exemplares] = await pool.query('SELECT * FROM exemplares');

    const resultado = livros.map((livro) => ({
      id: livro.id,
      titulo: livro.titulo,
      autor: livro.autor,
      editora: livro.editora,
      ano: livro.ano,
      isbn: livro.isbn,
      categoria: livro.categoria,
      paginas: livro.paginas,
      emprestimosMes: livro.emprestimos_mes,
      sinopse: livro.sinopse,
      exemplares: exemplares
        .filter((ex) => ex.livro_id === livro.id)
        .map((ex) => ({
          tombo: ex.tombo,
          campus: ex.campus,
          estante: ex.estante,
          status: ex.status
        }))
    }));

    res.json(resultado);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// 2. Buscar dados do usuário, empréstimos ativos e reservas
app.get('/api/usuario/:ra', async (req, res) => {
  try {
    const { ra } = req.params;
    const [[usuario]] = await pool.query('SELECT * FROM usuarios WHERE ra = ? AND ativo = 1', [ra]);
    if (!usuario) return res.status(404).json({ erro: 'Usuário não encontrado' });

    const [emprestimos] = await pool.query(
      `SELECT e.id, e.tombo_exemplar AS tombo, e.data_devolucao, e.renovacoes, l.titulo
       FROM emprestimos e
       JOIN exemplares ex ON e.tombo_exemplar = ex.tombo
       JOIN livros l ON ex.livro_id = l.id
       WHERE e.ra_usuario = ? AND e.status != 'Devolvido'`,
      [ra]
    );

    const [reservas] = await pool.query(
      `SELECT r.id, r.campus, r.status, l.titulo
       FROM reservas r
       JOIN livros l ON r.livro_id = l.id
       WHERE r.ra_usuario = ?`,
      [ra]
    );

    res.json({
      ra: usuario.ra,
      nome: usuario.nome,
      curso: usuario.curso,
      emprestimosAtivos: emprestimos.map((emp) => ({
        id: emp.id,
        titulo: emp.titulo,
        tombo: emp.tombo,
        devolucao: formatarDataBR(emp.data_devolucao),
        renovacoes: emp.renovacoes
      })),
      reservas
    });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// 3. Criar nova reserva
app.post('/api/reservas', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const { ra, livroId, tombo } = req.body;
    await conn.beginTransaction();

    const [[exemplar]] = await conn.query('SELECT * FROM exemplares WHERE tombo = ?', [tombo]);
    if (!exemplar) throw new Error('Exemplar não encontrado.');

    if (exemplar.status !== 'Disponível') {
      throw new Error(`O exemplar ${tombo} não está disponível para reserva.`);
    }

    await conn.query("UPDATE exemplares SET status = 'Reservado' WHERE tombo = ?", [tombo]);

    const resId = 'RES-' + Math.floor(100 + Math.random() * 900);
    await conn.query(
      'INSERT INTO reservas (id, ra_usuario, livro_id, tombo_exemplar, campus, status) VALUES (?, ?, ?, ?, ?, ?)',
      [resId, ra, livroId, tombo, exemplar.campus, 'Pronto para Retirada']
    );

    await conn.commit();
    res.json({ sucesso: true, id: resId });
  } catch (err) {
    if (conn) await conn.rollback();
    res.status(400).json({ erro: err.message });
  } finally {
    if (conn) conn.release();
  }
});

// 4. Renovar empréstimo (+14 dias)
app.post('/api/emprestimos/:id/renovar', async (req, res) => {
  try {
    const { id } = req.params;
    const [[emp]] = await pool.query('SELECT * FROM emprestimos WHERE id = ?', [id]);
    if (!emp) return res.status(404).json({ erro: 'Empréstimo não encontrado.' });
    if (emp.renovacoes >= 2) {
      return res.status(400).json({ erro: 'Limite máximo de 2 renovações atingido.' });
    }

    await pool.query(
      'UPDATE emprestimos SET data_devolucao = DATE_ADD(data_devolucao, INTERVAL 14 DAY), renovacoes = renovacoes + 1 WHERE id = ?',
      [id]
    );
    res.json({ sucesso: true });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// 5. Listar circulação ativa para o painel administrativo
app.get('/api/admin/circulacao', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT e.id AS protocolo, u.nome, u.ra, l.titulo, e.tombo_exemplar AS tombo,
              e.data_devolucao, e.status
       FROM emprestimos e
       JOIN usuarios u ON e.ra_usuario = u.ra
       JOIN exemplares ex ON e.tombo_exemplar = ex.tombo
       JOIN livros l ON ex.livro_id = l.id
       WHERE e.status != 'Devolvido'
       ORDER BY e.data_emprestimo DESC`
    );

    const resultado = rows.map((r) => ({
      protocolo: r.protocolo,
      leitor: `${r.nome} (${r.ra})`,
      obra: `${r.titulo} (${r.tombo})`,
      devolucao: formatarDataBR(r.data_devolucao),
      status: r.status
    }));

    res.json(resultado);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// 6. Registrar empréstimo ou devolução no MySQL
app.post('/api/admin/balcao', async (req, res) => {
  let conn;
  try {
    conn = await pool.getConnection();
    const { modo, ra, nome, tombo } = req.body;
    await conn.beginTransaction();

    const [[exemplar]] = await conn.query('SELECT * FROM exemplares WHERE tombo = ?', [tombo]);
    if (!exemplar) throw new Error(`Código "${tombo}" não encontrado no acervo.`);

    if (modo === 'emprestimo') {
      if (exemplar.status === 'Emprestado') {
        throw new Error(`O exemplar ${tombo} já está emprestado.`);
      }

      await conn.query(
        'INSERT IGNORE INTO usuarios (ra, nome, curso, email, ativo) VALUES (?, ?, ?, ?, 1)',
        [ra, nome || 'Leitor Balcão', 'Leitor Cadastrado', 'leitor@universidade.edu.br']
      );

      const empId = 'EMP-' + Math.floor(9100 + Math.random() * 899);
      await conn.query(
        `INSERT INTO emprestimos
         (id, ra_usuario, tombo_exemplar, data_emprestimo, data_devolucao, renovacoes, status)
         VALUES (?, ?, ?, CURDATE(), DATE_ADD(CURDATE(), INTERVAL 14 DAY), 0, 'Em dia')`,
        [empId, ra, tombo]
      );

      await conn.query("UPDATE exemplares SET status = 'Emprestado' WHERE tombo = ?", [tombo]);
      await conn.query('UPDATE livros SET emprestimos_mes = emprestimos_mes + 1 WHERE id = ?', [
        exemplar.livro_id
      ]);
    } else if (modo === 'devolucao') {
      await conn.query("UPDATE exemplares SET status = 'Disponível' WHERE tombo = ?", [tombo]);
      await conn.query(
        "UPDATE emprestimos SET status = 'Devolvido', data_devolucao_real = CURDATE() WHERE tombo_exemplar = ? AND status != 'Devolvido'",
        [tombo]
      );
    } else {
      throw new Error('Modo inválido. Use "emprestimo" ou "devolucao".');
    }

    await conn.commit();
    res.json({ sucesso: true });
  } catch (err) {
    if (conn) await conn.rollback();
    res.status(400).json({ erro: err.message });
  } finally {
    if (conn) conn.release();
  }
});

async function verificarBanco() {
  try {
    const connection = await pool.getConnection();
    await connection.ping();
    connection.release();
    console.log('Conexão com MySQL estabelecida na porta 3307.');
  } catch (err) {
    console.error(`Não foi possível conectar ao MySQL: ${err.code || err.message}`);
  }
}

verificarBanco();

const PORT = 3007;
app.listen(PORT, () => {
  console.log(`Servidor BiblioTech rodando em http://localhost:${PORT}`);
});
