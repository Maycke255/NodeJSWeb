// SCHEMAS DO ZOD (empréstimos): só validam o que o CLIENTE envia.
// userId (leitor) e bookId vêm do body: o funcionário informa quem leva qual livro.
// Os outros campos são preenchidos pelo servidor, nunca pelo body:
//   - createdById / returnedById → funcionário logado (quando o ensureAuth existir)
//   - createdAt  → @default(now()) no schema.prisma: a data do empréstimo
//   - dueDate   -> calculada no model (hoje + 14 dias)
//   - returnDate → data de retorno do livro, so e preenchida quando o livro retorna
//   - isReturned / isLate → @default(false), mudam só na devolução
// Se o cliente pudesse mandar esses campos, ele poderia escolher a própria data
// de devolução ou se marcar como "não atrasado".
import { z } from "zod";

// POST /api/loans → body: { "bookId": "...", "userId": "..." }
// Campos extras no body são descartados pelo parse.
export const createLoanSchema = z.object({
    bookId: z.uuid("ID do livro invalido!"),   // qual livro
    userId: z.uuid("ID do usuario invalido!"), // qual leitor (não é o funcionário logado)
});


// GET /api/loans/:id e PUT /api/loans/:id → valida o req.params ({ id: "..." })
export const loanIdSchema = z.object({
    id: z.uuid("ID do emprestimo invalido!"),
});

// Tipo gerado a partir do schema, sem precisar de interface
export type CreateLoanInput = z.infer<typeof createLoanSchema>;