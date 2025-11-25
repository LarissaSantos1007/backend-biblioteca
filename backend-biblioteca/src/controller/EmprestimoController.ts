import type { Request, Response } from "express";
import { Emprestimo } from "../model/Emprestimo.js";

class EmprestimoController extends Emprestimo {

    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const resultado = await Emprestimo.listarEmprestimo();
            return res.status(200).json(resultado);
        } catch (erro) {
            console.error(" Erro ao listar Emprestimo:", erro);
            return res.status(500).json({ mensagem: "Erro ao listar Emprestimos." });
        }
    }

    static async novo(req: Request, res: Response): Promise<Response> {
        try {

            const dadosRecebidosEmprestimo = req.body;


            const respostaModelo = await Emprestimo.cadastrarEmprestimo(dadosRecebidosEmprestimo);


            if (respostaModelo) {

                return res.status(201).json({ mensagem: "Emprestimo cadastrado com sucesso." });
            } else {

                return res.status(400).json({ mensagem: "Erro ao cadastrar Emprestimo." });
            }
        } catch (error) {

            console.error(`Erro no modelo. ${error}`);

            return res.status(500).json({ mensagem: "Não foi possível inserir o emprestimo" });
        }
    }
}

export default EmprestimoController;