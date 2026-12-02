CREATE DATABASE IF NOT EXISTS bibliotech
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE bibliotech;

CREATE TABLE IF NOT EXISTS administradores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  senha_hash VARCHAR(255) NOT NULL,
  perfil ENUM('admin', 'bibliotecario', 'atendente') NOT NULL DEFAULT 'bibliotecario',
  campus_vinculado VARCHAR(120) NULL,
  ativo TINYINT(1) NOT NULL DEFAULT 1,
  ultimo_login DATETIME NULL,
  criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS livros (
  id VARCHAR(20) PRIMARY KEY,
  titulo VARCHAR(255) NOT NULL,
  autor VARCHAR(255) NOT NULL,
  editora VARCHAR(255) NOT NULL,
  ano INT NOT NULL,
  isbn VARCHAR(30) NOT NULL UNIQUE,
  categoria VARCHAR(100) NOT NULL,
  paginas INT NOT NULL,
  emprestimos_mes INT NOT NULL DEFAULT 0,
  sinopse TEXT
);

CREATE TABLE IF NOT EXISTS exemplares (
  tombo VARCHAR(30) PRIMARY KEY,
  livro_id VARCHAR(20) NOT NULL,
  campus VARCHAR(120) NOT NULL,
  estante VARCHAR(100) NOT NULL,
  status ENUM('Disponível', 'Emprestado', 'Reservado', 'Manutenção') NOT NULL DEFAULT 'Disponível',
  FOREIGN KEY (livro_id) REFERENCES livros(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS usuarios (
  ra VARCHAR(30) PRIMARY KEY,
  nome VARCHAR(255) NOT NULL,
  curso VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  ativo TINYINT(1) NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS emprestimos (
  id VARCHAR(20) PRIMARY KEY,
  ra_usuario VARCHAR(30) NOT NULL,
  tombo_exemplar VARCHAR(30) NOT NULL,
  admin_id INT NULL,
  data_emprestimo DATE NOT NULL,
  data_devolucao DATE NOT NULL,
  data_devolucao_real DATE NULL,
  renovacoes INT NOT NULL DEFAULT 0,
  status ENUM('Em dia', 'Em atraso', 'Devolvido') NOT NULL DEFAULT 'Em dia',
  FOREIGN KEY (ra_usuario) REFERENCES usuarios(ra),
  FOREIGN KEY (tombo_exemplar) REFERENCES exemplares(tombo),
  FOREIGN KEY (admin_id) REFERENCES administradores(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS reservas (
  id VARCHAR(20) PRIMARY KEY,
  ra_usuario VARCHAR(30) NOT NULL,
  livro_id VARCHAR(20) NOT NULL,
  tombo_exemplar VARCHAR(30) NOT NULL,
  campus VARCHAR(120) NOT NULL,
  status VARCHAR(60) NOT NULL DEFAULT 'Pronto para Retirada',
  data_reserva DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (ra_usuario) REFERENCES usuarios(ra),
  FOREIGN KEY (livro_id) REFERENCES livros(id),
  FOREIGN KEY (tombo_exemplar) REFERENCES exemplares(tombo)
);

-- Exemplo de administradores (substitua senha_hash pelo hash gerado no backend)
INSERT IGNORE INTO administradores (id, nome, email, senha_hash, perfil, campus_vinculado, ativo) VALUES
(1, 'Coordenação Bibliotech', 'admin@universidade.edu.br', '$2y$12$ExemploHashArgon2OuBcryptApenasParaTeste123456', 'admin', 'Biblioteca Central', 1),
(2, 'Fernanda Almeida', 'fernanda.almeida@universidade.edu.br', '$2y$12$ExemploHashArgon2OuBcryptApenasParaTeste654321', 'bibliotecario', 'Setorial Exatas', 1);

-- Livros originais + novos livros
INSERT IGNORE INTO livros (id, titulo, autor, editora, ano, isbn, categoria, paginas, emprestimos_mes, sinopse) VALUES
('bk-001', 'Dom Casmurro: Edição Crítica e Anotada', 'Machado de Assis', 'Editora Universitária Nacional', 2024, '978-85-359-0277-8', 'Literatura Brasileira', 416, 89, 'Edição crítica com notas filológicas, variantes textuais e ensaios introdutórios sobre a obra-prima de Machado de Assis.'),
('bk-002', 'Arquitetura de Sistemas Distribuídos Modernos', 'Dra. Helena Vasconcelos', 'Imprensa Politécnica', 2025, '978-65-550-1184-2', 'Ciência da Computação', 528, 114, 'Guia completo sobre consenso distribuído, tolerância a falhas, replicação de dados e escalabilidade em nuvem.'),
('bk-003', 'História Econômica do Brasil Contemporâneo', 'Prof. Antônio Carlos Nogueira', 'Editora Acadêmica Paulista', 2024, '978-85-713-9402-1', 'Economia & História', 384, 96, 'Análise documental e estatística dos ciclos produtivos, instituições e desenvolvimento regional brasileiro.'),
('bk-004', 'Ecologia Tropical e Conservação da Biodiversidade', 'Marina Prado & Carlos Teles', 'Edições Biociências', 2025, '978-65-890-3321-0', 'Ciências Biológicas', 462, 74, 'Estudos de campo na Mata Atlântica e Amazônia combinados com modelagem ecológica e mudanças climáticas.'),
('bk-005', 'Fundamentos de Banco de Dados Relacionais e SQL', 'Eduardo Tavares', 'Imprensa Politécnica', 2024, '978-65-550-2091-2', 'Ciência da Computação', 410, 102, 'Modelagem entidade-relacionamento, normalização, índices, transações ACID e otimização de consultas SQL.'),
('bk-006', 'Introdução à Álgebra Linear e Aplicações', 'Profa. Beatriz Monteiro', 'Editora Acadêmica Paulista', 2023, '978-85-713-8812-9', 'Matemática', 350, 68, 'Espaços vetoriais, transformações lineares, autovalores e aplicações em computação gráfica e aprendizado de máquina.'),
('bk-007', 'Direito Constitucional e Cidadania no Brasil', 'Dr. Gustavo Rocha', 'Editora Jurídica do Sul', 2025, '978-65-812-4409-3', 'Direito', 590, 81, 'Análise sistemática da Constituição de 1988, controle de constitucionalidade, direitos fundamentais e instituições.'),
('bk-008', 'Métodos de Pesquisa Científica e Redação Acadêmica', 'Camila Duarte & João Pedro Reis', 'Editora Universitária Nacional', 2024, '978-85-359-1920-2', 'Metodologia Científica', 276, 93, 'Planejamento de projetos, revisão bibliográfica, ética em pesquisa, métodos quantitativos e qualitativos e normas técnicas.'),
('bk-009', 'Física Clássica: Mecânica e Termodinâmica', 'Prof. Ricardo Andrade', 'Imprensa Politécnica', 2023, '978-65-550-0741-8', 'Física', 512, 57, 'Leis de Newton, conservação de energia e momento, mecânica lagrangiana básica, calor e leis da termodinâmica.'),
('bk-010', 'Psicologia Cognitiva e Processos de Aprendizagem', 'Dra. Sofia Lima', 'Edições Humanas', 2025, '978-65-845-7710-4', 'Psicologia & Educação', 338, 79, 'Atenção, memória de trabalho, resolução de problemas, metacognição e estratégias eficazes de estudo.');

-- Exemplares originais + novos exemplares
INSERT IGNORE INTO exemplares (tombo, livro_id, campus, estante, status) VALUES
('BIB-2024-00101', 'bk-001', 'Biblioteca Central', 'Estante B-14', 'Disponível'),
('BIB-2024-00102', 'bk-001', 'Biblioteca Central', 'Sala Especial 03', 'Disponível'),
('BIB-2024-00103', 'bk-001', 'Setorial Humanidades', 'Estante L-02', 'Emprestado'),
('BIB-2025-00410', 'bk-002', 'Setorial Exatas', 'Estante C-08', 'Disponível'),
('BIB-2025-00411', 'bk-002', 'Biblioteca Central', 'Estante T-19', 'Emprestado'),
('BIB-2024-00822', 'bk-003', 'Biblioteca Central', 'Estante E-04', 'Reservado'),
('BIB-2025-00915', 'bk-004', 'Setorial Biociências', 'Estante BIO-11', 'Disponível'),
('BIB-2024-01021', 'bk-005', 'Setorial Exatas', 'Estante C-02', 'Disponível'),
('BIB-2024-01022', 'bk-005', 'Biblioteca Central', 'Estante T-05', 'Disponível'),
('BIB-2023-01105', 'bk-006', 'Setorial Exatas', 'Estante M-01', 'Disponível'),
('BIB-2025-01201', 'bk-007', 'Setorial Humanidades', 'Estante D-09', 'Disponível'),
('BIB-2024-01304', 'bk-008', 'Biblioteca Central', 'Estante G-01', 'Disponível'),
('BIB-2023-01409', 'bk-009', 'Setorial Exatas', 'Estante F-07', 'Disponível'),
('BIB-2025-01502', 'bk-010', 'Setorial Humanidades', 'Estante P-04', 'Disponível');

INSERT IGNORE INTO usuarios (ra, nome, curso, email, ativo) VALUES
('2024.1.08891', 'Ana Clara Silva', 'Graduação • Letras & Humanidades', 'ana.clara@universidade.edu.br', 1),
('2023.2.04412', 'Lucas Mendes Ferreira', 'Graduação • Engenharia de Software', 'lucas.mendes@universidade.edu.br', 1),
('2022.1.01933', 'Rafael Costa Oliveira', 'Pós-Graduação • Matemática Aplicada', 'rafael.oliveira@universidade.edu.br', 1);

INSERT IGNORE INTO emprestimos (id, ra_usuario, tombo_exemplar, admin_id, data_emprestimo, data_devolucao, data_devolucao_real, renovacoes, status) VALUES
('EMP-9094', '2023.2.04412', 'BIB-2024-00103', 2, '2026-11-24', '2026-12-08', NULL, 0, 'Em dia'),
('EMP-9088', '2024.1.08891', 'BIB-2025-00411', 1, '2026-11-20', '2026-12-05', NULL, 0, 'Em dia');

INSERT IGNORE INTO reservas (id, ra_usuario, livro_id, tombo_exemplar, campus, status) VALUES
('RES-412', '2024.1.08891', 'bk-003', 'BIB-2024-00822', 'Biblioteca Central', 'Pronto para Retirada');