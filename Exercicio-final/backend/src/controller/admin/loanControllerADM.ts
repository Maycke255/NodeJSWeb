import LoansModelADM from "../../models/admin/loansModelADM.js";
import type { Handler } from "express"; // tipo de função de rota: (req, res, next) => ...
import { ok } from "../../types/apiResponse.js"; // monta a resposta de sucesso padrão
import { createLoanSchema, loanIdSchema } from "../../schemas/loanSchema.js";

class LoansControllerADM {
    static createNewLoan: Handler = async (req, res, next) => {
        try {
            const { userId, bookId } = createLoanSchema.parse(req.body);
            const newLoan = await LoansModelADM.create(userId, bookId);
            return res.status(201).json(ok(newLoan, "Emprestimo criado com sucesso!"));
        } catch (error) {
            next(error);
        }
    }

    static returnLoanExist: Handler = async (req, res, next) => {
        try {
            const { id } = loanIdSchema.parse(req.params);
            const loanReturned = await LoansModelADM.returnLoan(id);
            const message = loanReturned.isLate ? "Livro devolvido com atraso!" : "Livro devolvido com sucesso dentro do prazo!";
            return res.status(200).json(ok(loanReturned, message));
        } catch (error) {
            next(error);
        }
    }
}

export default LoansControllerADM