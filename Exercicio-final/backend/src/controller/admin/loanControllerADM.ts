// CONTROLLER (escrita de empréstimos): emprestar e devolver.
// Receita de todo método aqui:
//   1. valida o que chegou com o Zod (parse)
//   2. chama o model
//   3. responde com ok(...)
// Qualquer erro (do Zod, HttpError do model ou do Prisma) cai no catch
// e o next(error) entrega para o errorHandler, que monta a resposta de erro.
// Não tem delete: empréstimos ficam guardados como histórico.

import LoansModelADM from "../../models/admin/loansModelADM.js"; // regras e gravação do empréstimo
import type { Handler } from "express"; // tipo de função de rota: (req, res, next) => ...
import { ok } from "../../types/apiResponse.js"; // monta a resposta de sucesso padrão
import { createLoanSchema, loanIdSchema } from "../../schemas/loanSchema.js"; // body do empréstimo e :id da URL

class LoansControllerADM {
    // POST /api/loans → body: { "userId": "...", "bookId": "..." }
    static createNewLoan: Handler = async (req, res, next) => {
        try {
            // O funcionário informa QUAL leitor leva QUAL livro, por isso os dois vêm do body.
            // O parse valida se são UUIDs; inválido → ZodError → 400.
            // ⚠️ Depois do login, o funcionário que registra (createdById) virá do token, nunca do body.
            const { userId, bookId } = createLoanSchema.parse(req.body);
            // O model confere livro, leitor (existe e está ativo), repetição e estoque.
            const newLoan = await LoansModelADM.create(userId, bookId);
            return res.status(201).json(ok(newLoan, "Emprestimo criado com sucesso!")); // 201 = Created
        } catch (error) {
            next(error); // manda o erro para o errorHandler
        }
    }

    // PUT /api/loans/:id → devolver o livro
    // Não lê o body: basta o id do empréstimo. A data e o atraso são definidos no model.
    static returnLoanExist: Handler = async (req, res, next) => {
        try {
            // id do EMPRÉSTIMO, vindo da URL. ID inválido → ZodError → 400.
            const { id } = loanIdSchema.parse(req.params);
            const loanReturned = await LoansModelADM.returnLoan(id); // 404 se não existe, 409 se já foi devolvido
            // O model devolve o empréstimo já fechado, com o isLate definitivo.
            // Devolver com atraso também é sucesso (200): só muda o texto.
            const message = loanReturned.isLate ? "Livro devolvido com atraso!" : "Livro devolvido com sucesso dentro do prazo!";
            return res.status(200).json(ok(loanReturned, message));
        } catch (error) {
            next(error);
        }
    }
}

export default LoansControllerADM