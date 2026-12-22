const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateTurmaId {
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

        const { tur_id } = request.params;

        if (
            tur_id === undefined ||
            tur_id === null ||
            tur_id === ""
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'tur_id' é obrigatório!"
                }
            );
        }

        const parsed = Number(tur_id);

        if (!Number.isInteger(parsed) || parsed <= 0) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'tur_id' deve ser um número inteiro positivo!"
                }
            );
        }

        next();
    };
};
