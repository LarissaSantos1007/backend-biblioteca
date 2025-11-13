import type { Request, Response } from "express";
import { Aluno } from "../model/Aluno.js";

class AlunoController extends Aluno {

    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const resultado = await Aluno.listarAlunos();
            return res.status(200).json(resultado);
        } catch (erro) {
            console.error(" Erro ao listar Alunos:", erro);
            return res.status(500).json({ mensagem: "Erro ao listar Alunos." });
        }
    }

    static async novo(req: Request, res: Response): Promise<Response> {
        try {
            // Extrai os dados enviados pelo cliente na requisição HTTP (normalmente via POST)
            // Esses dados devem estar no corpo da requisição e seguir o formato da interface CarroDTO
            const dadosRecebidosAlunos = req.body;

            // validação de dados (vamos fazer no futuro)

            // Chama o método cadastrarCarro da classe Carro, passando os dados recebidos
            // Esse método deve inserir o carro no banco de dados e retornar true ou false
            const respostaModelo = await Aluno.cadastrarAlunos(dadosRecebidosAlunos);

            // Verifica se o cadastro foi bem-sucedido
            if (respostaModelo) {
                // Se sim, retorna uma resposta HTTP com status 201 (Created)
                // Envia uma mensagem informando que o carro foi cadastrado com sucesso
                return res.status(201).json({ mensagem: "Aluno cadastrado com sucesso." });
            } else {
                // Se não, retorna uma resposta HTTP com status 400 (Bad Request)
                // Envia uma mensagem informando que houve erro no cadastro
                return res.status(400).json({ mensagem: "Erro ao cadastrar Aluno." });
            }
        } catch (error) {
            // Em caso de erro inesperado (como falha de conexão ou erro interno), exibe a mensagem no console
            console.error(`Erro no modelo. ${error}`);

            // Retorna uma resposta HTTP com status 500 (Internal Server Error)
            // Envia uma mensagem informando que não foi possível inserir o novo carro
            return res.status(500).json({ mensagem: "Não foi possível inserir o Aluno" });
        }
    }
}

export default AlunoController;
