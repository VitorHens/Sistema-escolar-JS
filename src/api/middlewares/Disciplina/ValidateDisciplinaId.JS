const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateDisciplinaId {
    validateIdParam = (request, response, next) => {
        const { dis_id } = request.params;

        if (
            dis_id === undefined ||
            dis_id === null ||
            dis_id === ""
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'dis_id' é obrigatório!"
                }
            );
        }

        const parsed = Number(dis_id);

        if (!Number.isInteger(parsed) || parsed <= 0) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'dis_id' deve ser um número inteiro positivo!"
                }
            );
        }

        next();
    };
};
