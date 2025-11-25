CREATE TABLE alunos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    matricula VARCHAR(20) UNIQUE NOT NULL,
    curso VARCHAR(100),
    data_nascimento DATE NOT NULL,
    email VARCHAR(100)
);

CREATE TABLE livros (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    autor VARCHAR(100) NOT NULL,
    editora VARCHAR(100),
    ano_publicacao INT,
    isbn VARCHAR(13) UNIQUE NOT NULL
);

CREATE TABLE emprestimos (
    id SERIAL PRIMARY KEY,
    id_aluno INT NOT NULL,
    id_livro INT NOT NULL,
    data_emprestimo DATE NOT NULL,
    data_devolucao DATE,
    status VARCHAR(20) DEFAULT 'Em andamento',
    FOREIGN KEY (id_aluno) REFERENCES alunos(id) ON DELETE CASCADE,
    FOREIGN KEY (id_livro) REFERENCES livros(id) ON DELETE CASCADE
);

INSERT INTO alunos (nome, matricula, curso, data_nascimento, email) VALUES
('Lucas Almeida', '2021001', 'Engenharia de Software', '2001-08-15', 'lucas.almeida@email.com'),
('Fernanda Costa', '2021002', 'Direito', '2000-11-30', 'fernanda.costa@email.com'),
('Ricardo Lima', '2021003', 'Administração', '1999-06-05', 'ricardo.lima@email.com'),
('Juliana Rocha', '2021004', 'Medicina', '2002-02-20', 'juliana.rocha@email.com');

INSERT INTO livros (titulo, autor, editora, ano_publicacao, isbn) VALUES
('Dom Casmurro', 'Machado de Assis', 'Editora Globo', 1899, '9788535902774'),
('O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 'HarperCollins', 1943, '9788595081512'),
('Harry Potter e a Pedra Filosofal', 'J.K. Rowling', 'Rocco', 1997, '9788532511016'),
('A Menina que Roubava Livros', 'Markus Zusak', 'Intrínseca', 2005, '9788579800245');

INSERT INTO emprestimos (id_aluno, id_livro, data_emprestimo, data_devolucao, status)
VALUES
    (1, 3, '2025-03-01', '2025-03-08', 'Entregue'),
    (2, 4, '2025-03-02', '2025-03-10', 'Não entregue'),
    (3, 1, '2025-03-03', '2025-03-10', 'Entregue'),
    (4, 2, '2025-03-04', '2025-03-15', 'Não entregue'),
    (1, 6, '2025-03-05', '2025-03-12', 'Entregue');