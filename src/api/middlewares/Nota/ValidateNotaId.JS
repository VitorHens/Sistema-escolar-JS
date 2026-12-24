const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateNotaId {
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

        const { fre_id } = request.params;

        if (
            fre_id === undefined ||
            fre_id === null ||
            fre_id === ""
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'fre_id' é obrigatório!"
                }
            );
        }

        const parsed = Number(fre_id);

        if (!Number.isInteger(parsed) || parsed <= 0) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'fre_id' deve ser um número inteiro positivo!"
                }
            );
        }

        next();
    };
};
