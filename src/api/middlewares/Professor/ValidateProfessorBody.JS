const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateProfessorBody {
    validateBody = (request, response, next) => {
        const body = request.body;

        if (
            body?.professor === undefined ||
            body.professor === null
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'professor' é obrigatório!"
                }
            );
        }

        const professor = body.professor;

        if (
            professor.prof_nome === undefined ||
            professor.prof_nome === null ||
            String(professor.prof_nome).trim() === ""
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'prof_nome' é obrigatório!"
                }
            );
        }

        next();
    };
};
