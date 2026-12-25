const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateMatriculaId {
    validateIdParam = (request, response, next) => {
        if (!request.route) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "Rota não encontrada!"
                }
            );
        }

        const { matr_id } = request.params;

        if (
            matr_id === undefined ||
            matr_id === null ||
            matr_id === ""
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'matr_id' é obrigatório!"
                }
            );
        }

        const parsed = Number(matr_id);

        if (!Number.isInteger(parsed) || parsed <= 0) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'matr_id' deve ser um número inteiro positivo!"
                }
            );
        }

        next();
    };
};
