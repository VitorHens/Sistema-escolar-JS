const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateAlunoBody {
    validateBody = (request, response, next) => {
        const body = request.body;

        if (body?.aluno === undefined || body.aluno === null) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'aluno' é obrigatório!"
                }
            );
        }

        const aluno = body.aluno;

        if (
            aluno.alu_nome === undefined ||
            aluno.alu_nome === null ||
            String(aluno.alu_nome).trim() === ""
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'alu_nome' é obrigatório!"
                }
            );
        }

        next();
    };
};
