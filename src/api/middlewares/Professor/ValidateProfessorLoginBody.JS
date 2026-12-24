const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateProfessorLoginBody {
    validateLoginBody = (request, response, next) => {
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
            String(professor.prof_nome).trim() === "" ||
            String(professor.prof_nome).trim() === "0"
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'prof_nome' é obrigatório!"
                }
            );
        }

        if (typeof professor.prof_nome !== "string") {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "Nome inválido!"
                }
            );
        }

        if (
            professor.prof_id === undefined ||
            professor.prof_id === null ||
            String(professor.prof_id).trim() === "" ||
            String(professor.prof_id).trim() === "0"
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'prof_id' é obrigatório!"
                }
            );
        }

        next();
    };
};
