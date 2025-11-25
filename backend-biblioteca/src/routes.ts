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
router.get("/livros", LivroController.todos); // Lista todos os livros
router.post("/livros", LivroController.novo); // Cadastra um novo livro

// Rotas de alunos
router.get("/alunos", AlunoController.todos); // Lista todos os alunos
router.post("/alunos", AlunoController.novo); // Cadastra um novo aluno

// Rotas de empréstimos
router.get("/emprestimos", EmprestimoController.todos); // Lista todos os empréstimos
router.post("/emprestimos", EmprestimoController.novo); // Cadastra um novo empréstimo

export { router };