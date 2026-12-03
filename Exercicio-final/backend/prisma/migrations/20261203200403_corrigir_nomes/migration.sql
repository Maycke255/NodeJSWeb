-- Renomeia o valor do enum (o DEFAULT da coluna role acompanha sozinho)
ALTER TYPE "Role" RENAME VALUE 'RECEPCIONIST' TO 'RECEPTIONIST';

-- Renomeia a coluna, mantendo os dados
ALTER TABLE "Loan" RENAME COLUMN "createdByid" TO "createdById";

-- Renomeia a FK para o nome que o Prisma espera
ALTER TABLE "Loan" RENAME CONSTRAINT "Loan_createdByid_fkey" TO "Loan_createdById_fkey";
