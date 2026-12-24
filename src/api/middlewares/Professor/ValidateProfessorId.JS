const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateProfessorId {
    validateIdParam = (request, response, next) => {
        const { prof_id } = request.params;

        if (
            prof_id === undefined ||
            prof_id === null ||
            prof_id === ""
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'prof_id' é obrigatório!"
                }
            );
        }

        const parsed = Number(prof_id);

        if (!Number.isInteger(parsed) || parsed <= 0) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'prof_id' deve ser um número inteiro positivo!"
                }
            );
        }

        next();
    };
};
