import { DatabaseModel } from "./DatabaseModel.js";
import type { LivroDTO } from "../interface/LivroDTO.js";

const database = new DatabaseModel().pool; // Inicializa o pool de conexões com o banco de dados

class Livro {
    // Atributos
    private idLivro: number = 0;
    private titulo: string;
    private autor: string;
    private editora: string;
    private anoPublicacao: number;
    private isbn: string;

    // Construtor
    constructor(
        _titulo: string,
        _autor: string,
        _editora: string,
        _isbn: string,
        _ano_publicacao: number
    ) {
        this.titulo = _titulo;
        this.autor = _autor;
        this.editora = _editora;
        this.isbn = _isbn;
        this.anoPublicacao = _ano_publicacao;
    }

    // Métodos Get e Set

    public getIdLivro(): number {
        return this.idLivro;
    }

    public setIdLivro(id_livro: number): void {
        this.idLivro = id_livro;
    }

    public getTitulo(): string {
        return this.titulo;
    }
    public setTitulo(titulo: string): void {
        this.titulo = titulo;
    }

    public getAutor(): string {
        return this.autor;
    }
    public setAutor(autor: string): void {
        this.autor = autor;
    }

    public getEditora(): string {
        return this.editora;
    }
    public setEditora(editora: string): void {
        this.editora = editora;
    }

    public getIsbn(): string {
        return this.isbn;
    }
    public setIsbn(isbn: string): void {
        this.isbn = isbn;
    }

    // fazer get e set do atributo anoPublicacao
    public getAnoPublicacao(): number {
        return this.anoPublicacao;
    }

    public setAnoPublicacao(_ano_publicacao: number): void {
        this.anoPublicacao = _ano_publicacao;
    }

    // fazer método para listar TODOS os livros
     /**
     * Retorna os clientes cadastrados no banco de dados
     * @returns Lista com clientes cadastrados
     * @returns valor nulo em caso de erro na consulta
     */
    static async listarLivros(): Promise<Array<Livro> | null> {
        try {
            // Cria uma lista vazia que irá armazenar os objetos do tipo Cliente
            let listaDeLivros: Array<Livro> = [];

            // Define a consulta SQL que irá buscar todos os registros da tabela 'clientes'
            const querySelectLivros = `SELECT * FROM livros;`;

            // Executa a consulta no banco de dados e aguarda a resposta
            const respostaBD = await database.query(querySelectLivros);

            // Percorre cada linha retornada pela consulta
            respostaBD.rows.forEach((livroBD) => {
                // Cria um novo objeto Cliente usando os dados da linha atual (nome, cpf, telefone)
                const novoLivro: Livro = new Livro(
                    livroBD.titulo,
                    livroBD.autor,
                    livroBD.editora,
                    livroBD.isbn,
                    livroBD.ano_publicacao
                );

                // Define o ID do cliente usando o valor retornado do banco
                novoLivro.setIdLivro(livroBD.id);

                // Adiciona o novo cliente à lista de clientes
                listaDeLivros.push(novoLivro);
            });

            // Retorna a lista completa de clientes
            return listaDeLivros;
        } catch (error) {
            // Em caso de erro na execução da consulta, exibe uma mensagem no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna null para indicar que houve uma falha na operação
            return null;
        }
    }

    // fazer método para listar livro POR ID

    // fazer método para cadastrar livro
    static async cadastrarLivro(livro: LivroDTO): Promise<boolean> {
        try {
            // Define a query SQL para inserir um novo cliente na tabela 'cliente'
            // Os valores serão passados como parâmetros ($1, $2, $3)
            // O comando RETURNING retorna o id_cliente gerado automaticamente pelo banco
            const queryInsertLivro = `INSERT INTO livros (titulo, autor, editora, ano_publicacao, isbn)
                                VALUES
                                ($1, $2, $3, $4, $5)
                                RETURNING id;`;

            // Executa a query no banco de dados, passando os dados do cliente como parâmetros
            // Usa toUpperCase() para padronizar o nome em letras maiúsculas
            const respostaBD = await database.query(queryInsertLivro, [
                livro.titulo.toUpperCase(),
                livro.autor.toUpperCase(),
                livro.editora.toUpperCase(),
                livro.anoPublicacao,
                livro.isbn.toUpperCase()
            ]);

            // Verifica se a resposta do banco contém pelo menos uma linha
            // Isso indica que o cliente foi inserido com sucesso
            if (respostaBD.rows.length > 0) {
                // Exibe no console uma mensagem de sucesso com o ID do cliente cadastrado
                console.info(`Livro cadastrado com sucesso. ID: ${respostaBD.rows[0].id}`);

                // Retorna true indicando que o cadastro foi realizado com sucesso
                return true;
            }

            // Se nenhuma linha foi retornada, significa que o cadastro falhou
            // Retorna false indicando falha na operação
            return false;
        } catch (error) {
            // Em caso de erro na execução da query, exibe uma mensagem de erro no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna false indicando que houve uma falha na operação
            return false;
        }
    }
}
export { Livro };