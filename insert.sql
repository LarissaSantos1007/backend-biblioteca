INSERT INTO Aluno (nome, sobrenome, data_nascimento, endereco, email, celular) 
VALUES 
('Conor', 'McGregor', '2005-01-15', 'Rua UFC, 123', 'mcgregor@ufc.com', '16998959876'),
('Amanda', 'Nunes', '2004-03-22', 'Rua UFC, 456', 'amanda.nunes@ufc.com', '16995992305'),
('Angelina', 'Jolie', '2003-07-10', 'Rua Hollywood, 789', 'jolie@cinema.com', '16991915502'),
('Natalie', 'Portman', '2002-11-05', 'Rua Hollywood, 101', 'natalie.portman@cinema.com', '16993930703'),
('Shaquille', 'ONeal', '2004-09-18', 'Rua NBA, 202', 'shaquille@gmail.com', '16993937030'),
('Harry', 'Kane', '2000-05-18', 'Rua Futebol, 2024', 'kane@futi.com', '16998951983'),
('Jaqueline', 'Carvalho', '2001-12-10', 'Rua Volei, 456', 'jack@volei.com', '16991993575'),
('Sheilla', 'Castro', '2003-04-25', 'Rua Volei, 2028', 'sheilla.castro@volei.com', '16981974547'),
('Gabriela', 'Guimarães', '2007-08-19', 'Rua Volei, 2028', 'gaby@volei.com', '16983932215'),
('Magic', 'Johnson', '2003-07-08', 'Rua NBA, 1999', 'magic@gmail.com', '16993932020'),
('Larissa', 'Santos', '2008-07-10', 'Rua Daniel Infante, 41', 'larissa@santos.com', '16992424990'),
('Jonathan', 'Dias', '2007-09-06', 'Rua anta Lidia, 226', 'jonathan@dias.com', '16991225449'),
('Marlene', 'Carvalho', '1985-03-14', 'Rua Francisco de Paula, 332', 'marlene@carvalho.com', '169923526854'),
('Marcio', 'Baptista', '1985-05-12', 'Rua Novo Horizonte, 331', 'marcio@baptista.com', '16993753703'),
('Pedro', 'Santos', '2015-07-22', 'Rua Eldorado, 71', 'pedro@santos.com', '16993913590'),
('Tifany', 'Castorino', '1990-05-13', 'Rua Campos Eliseos, 40', 'tifanyy@catorino.com', '16998925386'),
('Matheus', 'Hugo', '1995-08-01', 'Rua Domingos Moura, 436', 'matheuss@hugo.com', '16991269214'),
('Maria', 'Jose', '2002-10-25', 'Avenida Paulista, 358', 'maria@jose.com', '16981974098'),
('Joao', 'Aparecido', '1965-11-01', 'Rua das Flores, 228', 'joao@aparecido.com', '16983934365'),
('Samile', 'Oliveira', '2004-03-02', 'Travessa das Palmeiras, 1929', 'samile@oliveira.com', '16998576020');

INSERT INTO Livro (titulo, autor, editora, ano_publicacao, isbn, quant_total, quant_disponivel, valor_aquisicao, status_livro_emprestado) 
VALUES 
('O Senhor dos Anéis', 'J.R.R. Tolkien', 'HarperCollins', '1954', '978-0007525546', 10, 10, 150.00, 'Disponível'),
('1984', 'George Orwell', 'Companhia das Letras', '1949', '978-8535906770', 8, 8, 90.00, 'Disponível'),
('Dom Quixote', 'Miguel de Cervantes', 'Penguin Classics', '1605', '978-0142437230', 6, 6, 120.00, 'Disponível'),
('O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 'Agir', '1943', '978-8522008731', 12, 12, 50.00, 'Disponível'),
('A Revolução dos Bichos', 'George Orwell', 'Penguin', '1945', '978-0141036137', 7, 7, 80.00, 'Disponível'),
('O Hobbit', 'J.R.R. Tolkien', 'HarperCollins', '1937', '978-0007458424', 9, 9, 140.00, 'Disponível'),
('O Conde de Monte Cristo', 'Alexandre Dumas', 'Penguin Classics', '1844', '978-0140449266', 5, 5, 110.00, 'Disponível'),
('Orgulho e Preconceito', 'Jane Austen', 'Penguin Classics', '1813', '978-0141439518', 7, 7, 90.00, 'Disponível'),
('Moby Dick', 'Herman Melville', 'Penguin Classics', '1851', '978-0142437247', 4, 4, 100.00, 'Disponível'),
('Guerra e Paz', 'Liev Tolstói', 'Companhia das Letras', '1869', '978-8535922343', 3, 3, 130.00, 'Disponível')
('O Nome do Vento', 'Rothfus', 'Arqueiro', '2007', '978-8599296363', 10, 10, 120.00, 'Disponível'),
('Harry Potter e a Pedra Filosofal', 'J.K. Rowling', 'Rocco', '1997', '978-8532511014', 15, 15, 85.00, 'Disponível'),
('A Menina que Roubava Livros', 'Markus Zusak', 'Intrinseca', '2005', '978-8535902772', 12, 12, 75.00, 'Disponível'),
('O Codigo Da Vinci', 'Dan Brown', 'Arqueiro', '2003', '978-8599296493', 9, 9, 98.00, 'Disponível'),
('It: A Coisa', 'Stephen King', 'Suma de Letras', '1986', '978-8560280940', 6, 6, 140.00, 'Disponível'),
('O Silmarillion', 'J.R.R. Tolkien', 'HarperCollins', '1977', '978-0007523221', 5, 5, 150.00, 'Disponível'),
('O Apanhador no Campo de Centeio', 'J.D. Salinger', 'Editora do Autor', '1951', '978-0241950432', 8, 8, 70.00, 'Disponível'),
('As Cronicas de Narnia', 'C.S. Lewis', 'HarperCollins', '1956', '978-8578270698', 10, 10, 130.00, 'Disponível'),
('A Metamorfose', 'Franz Kafka', 'Companhia das Letras', '1915', '978-8535914843', 7, 7, 60.00, 'Disponível')
('O Senhor das Moscas', 'William Golding', 'Editora Martins Fontes', '1954', '978-8520436023', 6, 6, 85.00, 'Disponível');




INSERT INTO Emprestimo (id_aluno, id_livro, data_emprestimo, data_devolucao, status_emprestimo) 
VALUES 
(1, 2, '2024-09-01', '2024-09-15', 'Em andamento'),
(2, 1, '2024-09-02', '2024-09-16', 'Em andamento'),
(3, 5, '2024-09-03', '2024-09-17', 'Em andamento'),
(5, 3, '2024-09-04', '2024-09-18', 'Em andamento'),
(4, 6, '2024-09-05', '2024-09-19', 'Em andamento'),
(6, 4, '2024-09-06', '2024-09-20', 'Em andamento'),
(7, 8, '2024-09-07', '2024-09-21', 'Em andamento'),
(8, 7, '2024-09-08', '2024-09-22', 'Em andamento'),
(10, 9, '2024-09-09', '2024-09-23', 'Em andamento'),
(9, 10, '2024-09-10', '2024-09-24', 'Em andamento'),
(1, 10, '2024-09-11', '2024-09-25', 'Em andamento'),
(2, 3, '2024-09-11', '2024-09-25', 'Em andamento'),
(4, 5, '2024-09-11', '2024-09-25', 'Em andamento'),
(6, 2, '2024-09-11', '2024-09-25', 'Em andamento'),
(3, 1, '2024-09-12', '2024-09-26', 'Em andamento'),
(5, 4, '2024-09-12', '2024-09-26', 'Em andamento'),
(7, 2, '2024-09-13', '2024-09-27', 'Em andamento'),
(8, 5, '2024-09-13', '2024-09-27', 'Em andamento'),
(9, 3, '2024-09-14', '2024-09-28', 'Em andamento'),
(10, 6, '2024-09-14', '2024-09-28', 'Em andamento'),
(1, 7, '2024-09-15', '2024-09-29', 'Em andamento'),
(2, 8, '2024-09-15', '2024-09-29', 'Em andamento'),
(3, 9, '2024-09-16', '2024-09-30', 'Em andamento'),
(4, 10, '2024-09-16', '2024-09-30', 'Em andamento');

