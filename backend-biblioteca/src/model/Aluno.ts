import { DatabaseModel } from "./DatabaseModel.js";
import type { AlunoDTO } from "../interface/AlunoDTO.js";

const database = new DatabaseModel().pool; // Inicializa o pool de conexões com o banco de dados

class Aluno {
    // Atributos
    private idAluno: number = 0;
    private nome: string;
    private matricula: number;
    private curso: string;
    private dataNascimento: number;
    private email: string;

    // Construtor
    constructor(
        _nome : string,
        _matricula: number,
        _curso: string,
        _data_nascimento: number,
        _email: string
    ) {
        this.nome = _nome;
        this.matricula = _matricula;
        this.curso = _curso;
        this.dataNascimento = _data_nascimento;
        this.email = _email;
    }

    // Métodos Get e Set

    public getIdAluno(): number {
        return this.idAluno;
    }

    public setIdAluno(_id_aluno: number): void {
        this.idAluno = _id_aluno;
    }

    public getNome(): string {
        return this.nome;
    }
    public setNome(_nome: string): void {
        this.nome = _nome;
    }

    public getMatricula(): number {
        return this.matricula;
    }
    public setMatricula(_matricula: number): void {
        this.matricula = _matricula;
    }

    public getCurso(): string {
        return this.curso;
    }
    public setCurso(_curso: string): void {
        this.curso= _curso;
    }

    public getdataNascimento(): number {
        return this.dataNascimento;
    }
    public setdataNascimento(_dataNascimento: number): void {
        this.dataNascimento = _dataNascimento;
    }

    // fazer get e set do atributo anoPublicacao
    public getEmail(): string {
        return this.email;
    }

    public setEmail(_email: string): void {
        this.email = _email;
    }

    // fazer método para listar TODOS os livros
     /**
     * Retorna os clientes cadastrados no banco de dados
     * @returns Lista com clientes cadastrados
     * @returns valor nulo em caso de erro na consulta
     */
    static async listarAlunos(): Promise<Array<Aluno> | null> {
        try {
            // Cria uma lista vazia que irá armazenar os objetos do tipo Cliente
            let listaDeAlunos: Array<Aluno> = [];

            // Define a consulta SQL que irá buscar todos os registros da tabela 'clientes'
            const querySelectAlunos = `SELECT * FROM alunos;`;

            // Executa a consulta no banco de dados e aguarda a resposta
            const respostaBD = await database.query(querySelectAlunos);

            // Percorre cada linha retornada pela consulta
            respostaBD.rows.forEach((alunoBD) => {
                // Cria um novo objeto Aluno usando os dados da linha atual
                const novoAluno: Aluno = new Aluno(
                    alunoBD.nome,
                    // matricula no DTO e no schema é string
                    alunoBD.matricula,
                    alunoBD.curso,
                    // banco tem data_nascimento (DATE) -> passar como string ou Date/number conforme uso
                    alunoBD.data_nascimento,
                    alunoBD.email
                );

                // Define o ID do aluno usando o valor retornado do banco
                novoAluno.setIdAluno(alunoBD.id);

                // Adiciona o novo aluno à lista
                listaDeAlunos.push(novoAluno);
            });

            // Retorna a lista completa de clientes
            return listaDeAlunos;
        } catch (error) {
            // Em caso de erro na execução da consulta, exibe uma mensagem no console
            console.error(`Erro na consulta ao banco de dados. ${error}`);

            // Retorna null para indicar que houve uma falha na operação
            return null;
        }
    }

    // fazer método para listar livro POR ID

    // fazer método para cadastrar livro
    static async cadastrarAlunos(aluno: AlunoDTO): Promise<boolean> {
        try {
            // Define a query SQL para inserir um novo cliente na tabela 'cliente'
            // Os valores serão passados como parâmetros ($1, $2, $3)
            // O comando RETURNING retorna o id_cliente gerado automaticamente pelo banco
            const queryInsertAluno = `INSERT INTO alunos (nome, matricula, curso, data_nascimento, email)
                                VALUES
                                ($1, $2, $3, $4, $5)
                                RETURNING id;`;

            // Executa a query no banco de dados, passando os dados do cliente como parâmetros
            // Usa toUpperCase() para padronizar o nome em letras maiúsculas
            const respostaBD = await database.query(queryInsertAluno, [
                aluno.nome?.toUpperCase(),
                aluno.matricula,
                aluno.curso?.toUpperCase(),
                aluno.dataNascimento,
                aluno.email?.toUpperCase()
            ]);

            // Verifica se a resposta do banco contém pelo menos uma linha
            // Isso indica que o cliente foi inserido com sucesso
            if (respostaBD.rows.length > 0) {
                // Exibe no console uma mensagem de sucesso com o ID do cliente cadastrado
                console.info(`Aluno cadastrado com sucesso. ID: ${respostaBD.rows[0].id}`);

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
export { Aluno};