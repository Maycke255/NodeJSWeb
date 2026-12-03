// CONTROLLER (leitura de empréstimos): rotas GET.
// Receita: valida o que chegou (Zod) → chama o model → responde com ok(...).
// Erros caem no catch e o next(error) entrega para o errorHandler.

import type { Handler } from "express"; // tipo de função de rota: (req, res, next) => ...
import LoansModel from "../models/loansModel.js"; // buscas no banco, já com o atraso calculado
import { ok } from "../types/apiResponse.js"; // monta a resposta de sucesso padrão
import { loanIdSchema } from "../schemas/loanSchema.js"; // valida o :id da URL (precisa ser UUID)

class LoansController {
    // GET /api/loans
    // Não tem nada para validar: a rota não recebe body nem parâmetro.
    static getAllLoans: Handler = async (req, res, next) => {
        try {
            const data = await LoansModel.index(); // array de empréstimos com livro e leitor (pode ser [])
            // ♻️ PADRÃO REUTILIZÁVEL: lista vazia é um resultado normal (200), não erro.
            // Ternário: vazia → mensagem; com itens → undefined, que não aparece no JSON.
            const message = data.length === 0 ? "Nenhum emprestimo cadastrado no sistema" : undefined;
            return res.status(200).json(ok(data, message)); // 200 = OK
        } catch (error) {
            next(error); // manda o erro para o errorHandler
        }
    }

    // GET /api/loans/:id
    static getLoanById: Handler = async (req, res,next) => {
        try {
            // O :id é o id do EMPRÉSTIMO (não do leitor nem do livro).
            // ID inválido → ZodError → 400, sem nem consultar o banco.
            const { id } = loanIdSchema.parse(req.params);
            const data = await LoansModel.indexById(id); // não achou → HttpError 404 vindo do model
            return res.status(200).json(ok(data));
        } catch (error) {
            next(error)
        }
    }
}

export default LoansController;