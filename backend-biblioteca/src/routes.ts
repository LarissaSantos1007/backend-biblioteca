import { Router } from "express"; // Importa o módulo Router do express
import type { Request, Response } from "express"; // Importa os módulos de requisição e resposta
import LivroController from "./controller/LivroController.js";
import { Aluno } from "./model/Aluno.js";
import AlunoController from "./controller/AlunoController.js";
import EmprestimoController from "./controller/EmprestimoController.js";

const router = Router(); // cria uma instância de Router

router.get("/api", (req: Request, res: Response) => {
    res.status(200).json({ mensagem: "Olá, seja bem-vindo!" });
});

// Rotas de livros
router.get("/livros", LivroController.todos);
router.post("/livros", LivroController.novo);

router.get("/Alunos", AlunoController.todos);
router.post("/Aluno", AlunoController.novo)

router.get("/Emprestimo", EmprestimoController.todos);
router.post("/Emprestimo", EmprestimoController.novo)

export { router };