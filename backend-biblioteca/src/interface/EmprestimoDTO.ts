export interface EmprestimoDTO {
    id?: number,
    idAluno: number,
    idLivro: number,
    dataEmprestimo: number,
    dataDevolucao?: number,
    status?: string
}