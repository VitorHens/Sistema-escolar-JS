const ErrorResponse = require("../../http/ErrorResponse.js");

module.exports = class ValidateNotaBody {
    validateBody = (request, response, next) => {
        const body = request.body;

        if (
            body?.nota === undefined ||
            body.nota === null
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'nota' é obrigatório!"
                }
            );
        }

        const nota = body.nota;
        const valor = nota.nota;

        if (
            request.method === "PUT" &&
            valor === undefined &&
            (nota.fre !== undefined || nota.matr_id !== undefined)
        ) {
            return next();
        }

        if (
            (typeof valor !== "number" && typeof valor !== "string") ||
            String(valor).trim() === "" ||
            !Number.isFinite(Number(valor))
        ) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'nota' é obrigatório e deve ser Numero!"
                }
            );
        }

        next();
    };
};