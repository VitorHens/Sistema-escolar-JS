const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateDisciplinaBody {
    validateBody = (request, response, next) => {
        const body = request.body;

        if (
            body?.disciplina === undefined ||
            body.disciplina === null
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'Disciplina' é obrigatório!"
                }
            );
        }

        const disciplina = body.disciplina;

        if (
            disciplina.dis_nome === undefined ||
            disciplina.dis_nome === null ||
            String(disciplina.dis_nome).trim() === ""
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'dis_nome' é obrigatório!"
                }
            );
        }

        next();
    };
};
