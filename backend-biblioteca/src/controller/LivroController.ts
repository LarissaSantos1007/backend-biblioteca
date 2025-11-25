import type { Request, Response } from "express";
import { Livro } from "../model/Livro.js";

class LivroController extends Livro {

    static async todos(req: Request, res: Response): Promise<Response> {
        try {
            const resultado = await Livro.listarLivros();
            return res.status(200).json(resultado);
        } catch (erro) {
            console.error(" Erro ao listar livros:", erro);
            return res.status(500).json({ mensagem: "Erro ao listar livros." });
        }
    }

    static async novo(req: Request, res: Response): Promise<Response> {
        try {
            const dadosRecebidosLivro = req.body;
            const respostaModelo = await Livro.cadastrarLivro(dadosRecebidosLivro);


            if (respostaModelo) {

                return res.status(201).json({ mensagem: "Livro cadastrado com sucesso." });
            } else {

                return res.status(400).json({ mensagem: "Erro ao cadastrar livro." });
            }
        } catch (error) {

            console.error(`Erro no modelo. ${error}`);

            return res.status(500).json({ mensagem: "Não foi possível inserir o livro" });
        }
    }
}

export default LivroController;
