const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateAlunoId {
    validateIdParam = (request, response, next) => {
        const { alu_id } = request.params;

        if (
            alu_id === undefined ||
            alu_id === null ||
            alu_id === ""
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'alu_id' é obrigatório!"
                }
            );
        }

        const parsed = Number(alu_id);

        if (!Number.isInteger(parsed) || parsed <= 0) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O parâmetro 'alu_id' deve ser um número inteiro positivo!"
                }
            );
        }

        next();
    };
};
