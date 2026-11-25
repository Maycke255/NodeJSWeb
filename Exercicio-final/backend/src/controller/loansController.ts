import type { Handler } from "express"; // tipo de função de rota: (req, res, next) => ...
import LoansModel from "../models/loansModel.js";
import { ok } from "../types/apiResponse.js"; // monta a resposta de sucesso padrão
import { loanIdSchema } from "../schemas/loanSchema.js";

class LoansController {
    static getAllLoans: Handler = async (req, res, next) => {
        try {
            const data = await LoansModel.index();
            const message = data.length === 0 ? "Nenhum emprestimo cadastrado no sistema" : undefined;
            return res.status(200).json(ok(data, message));
        } catch (error) {
            next(error);
        }
    }

    static getLoanById: Handler = async (req, res,next) => {
        try {
            const { id } = loanIdSchema.parse(req.params);
            const data = await LoansModel.indexById(id);
            return res.status(200).json(ok(data));
        } catch (error) {
            next(error)
        }
    }
}

export default LoansController;