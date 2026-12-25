const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateMatriculaBody {
    validateBody = (request, response, next) => {
        const body = request.body;

        if (
            body?.matricula === undefined ||
            body.matricula === null
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'matricula' é obrigatório!"
                }
            );
        }

        const matricula = body.matricula;

        if (
            !Number.isInteger(matricula.turma?.tur_id) ||
            matricula.turma.tur_id <= 0
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message:
                        "O campo 'tur_id' deve ser um número inteiro positivo"
                }
            );
        }

        if (
            !Number.isInteger(matricula.aluno?.alu_id) ||
            matricula.aluno.alu_id <= 0
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message:
                        "O campo 'alu_id' deve ser um número inteiro positivo"
                }
            );
        }

        next();
    };
};
