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

            const dadosRecebidosAlunos = req.body;


            const respostaModelo = await Aluno.cadastrarAlunos(dadosRecebidosAlunos);


            if (respostaModelo) {

                return res.status(201).json({ mensagem: "Aluno cadastrado com sucesso." });
            } else {

                return res.status(400).json({ mensagem: "Erro ao cadastrar Aluno." });
            }
        } catch (error) {

            console.error(`Erro no modelo. ${error}`);


            return res.status(500).json({ mensagem: "Não foi possível inserir o aluno" });
        }
    }
}

export default AlunoController;
