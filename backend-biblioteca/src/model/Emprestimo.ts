import { DatabaseModel } from "./DatabaseModel.js";
import type { EmprestimoDTO } from "../interface/EmprestimoDTO.js";

const database = new DatabaseModel().pool; // Inicializa o pool de conexões com o banco de dados

class Emprestimo {
    // Atributos
    private id: number = 0;
    private idAluno: number;
    private idLivro: number;
    private dataEmprestimo: number;
    private dataDevolucao: number;
    

    // Construtor
    constructor(
        _id: number,
        _idAluno: number,
        _idLivro: number,
        _dataEmprestimo: number,
        _dataDevolucao: number
    ) {
        this.id = _id;
        this.idAluno = _idAluno;
        this.idLivro = _idLivro;
        this.dataEmprestimo = _dataEmprestimo;
        this.dataDevolucao = _dataDevolucao;
    }

    // Métodos Get e Set

    public getid(): number {
        return this.id
    }

    public setid (_id: number): void {
        this.id = _id
    }
    public getIdAluno(): number {
        return this.idAluno;
    }

    public setIdAluno(_id_aluno: number): void {
        this.idAluno = _id_aluno;
    }

    public getidLivro(): number {
    return this.idLivro;
    }
    public setidLivro(_idLivro: number): void {
    this.idLivro = _idLivro;
    }

    public getdataEmprestimo(): number {
        return this.dataEmprestimo;
    }
    public setdataEmprestimo(_dataEmprestimo: number): void {
        this.dataEmprestimo = _dataEmprestimo;
    }

    public getdataDevolucao(): number {
        return this.dataDevolucao;
    }
    public setdataDevolucao(_dataDevolucao: number): void {
    this.dataDevolucao = _dataDevolucao;
    }

    // fazer método para listar TODOS os livros
     /**
     * Retorna os clientes cadastrados no banco de dados
     * @returns Lista com clientes cadastrados
     * @returns valor nulo em caso de erro na consulta
     */
    static async listarEmprestimo(): Promise<Array<Emprestimo> | null> {
        try {
            // Cria uma lista vazia que irá armazenar os objetos do tipo Cliente
            let listaDeEmprestimos: Array<Emprestimo> = [];

            // Define a consulta SQL que irá buscar todos os registros da tabela 'clientes'
            const querySelectEmprestimo= `SELECT * FROM emprestimos;`;

            // Executa a consulta no banco de dados e aguarda a resposta
            const respostaBD = await database.query(querySelectEmprestimo);

            // Percorre cada linha retornada pela consulta
            respostaBD.rows.forEach((emprestimoBD) => {
                // Cria um novo objeto Cliente usando os dados da linha atual (nome, cpf, telefone)
                const novoEmprestimo: Emprestimo = new Emprestimo(
                    emprestimoBD.id,
                    emprestimoBD.id_aluno,
                    emprestimoBD.id_livro,
                    emprestimoBD.data_emprestimo,
                    emprestimoBD.data_devolucao
                );

                // Define o ID do emprestimo usando o valor retornado do banco
                novoEmprestimo.setid(emprestimoBD.id);

                // Adiciona o novo emprestimo à lista
                listaDeEmprestimos.push(novoEmprestimo);
            });

            // Retorna a lista completa de clientes
            return listaDeEmprestimos;
        } catch (error) {
            // Em caso de erro na execução da consulta, exibe uma mensagem no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna null para indicar que houve uma falha na operação
            return null;
        }
    }
    // remover método placeholder

    // fazer método para listar livro POR ID

    // fazer método para cadastrar livro
    static async cadastrarEmprestimo(emprestimo: EmprestimoDTO): Promise<boolean> {
        try {
            // Define a query SQL para inserir um novo cliente na tabela 'cliente'
            // Os valores serão passados como parâmetros ($1, $2, $3)
            // O comando RETURNING retorna o id_cliente gerado automaticamente pelo banco
            const queryInsertEmprestimo = `INSERT INTO emprestimos (id_aluno, id_livro, data_emprestimo, data_devolucao)
                                VALUES
                                ($1, $2, $3, $4)
                                RETURNING id;`;

            // Executa a query no banco de dados, passando os dados do cliente como parâmetros
            // Usa toUpperCase() para padronizar o nome em letras maiúsculas
            const respostaBD = await database.query(queryInsertEmprestimo, [
                emprestimo.idAluno,
                emprestimo.idLivro,
                emprestimo.dataEmprestimo,
                emprestimo.dataDevolucao
            ]);

            // Verifica se a resposta do banco contém pelo menos uma linha
            // Isso indica que o cliente foi inserido com sucesso
            if (respostaBD.rows.length > 0) {
                // Exibe no console uma mensagem de sucesso com o ID do cliente cadastrado
                console.info(`Emprestimo cadastrado com sucesso. ID: ${respostaBD.rows[0].id}`);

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
export { Emprestimo };