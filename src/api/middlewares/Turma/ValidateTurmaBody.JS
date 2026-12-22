const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateTurmaBody {
    validateBody = (request, response, next) => {
        const body = request.body;

        if (
            body?.turma === undefined ||
            body.turma === null
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'turma' é obrigatório!"
                }
            );
        }

        const turma = body.turma;

        if (
            !Number.isInteger(turma.disciplina?.dis_id) ||
            turma.disciplina.dis_id <= 0
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message:
                        "O campo 'dis_id' deve ser um número inteiro positivo"
                }
            );
        }

        if (
            !Number.isInteger(turma.professor?.prof_id) ||
            turma.professor.prof_id <= 0
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message:
                        "O campo 'prof_id' deve ser um número inteiro positivo"
                }
            );
        }

        next();
    };
};
