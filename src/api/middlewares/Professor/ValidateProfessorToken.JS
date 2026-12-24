const ErrorResponse = require("../../http/ErrorResponse.js");
const MeuTokenJWT = require("../../http/MeuTokenJWT.JS");

module.exports = class ValidateProfessorToken {
    validateToken = (request, response, next) => {
        const authorization = request.headers.authorization;

        if (!authorization || authorization === "0") {
            throw new ErrorResponse(
                401,
                "Acesso não autorizado",
                {
                    message: "Token de autenticação não informado"
                }
            );
        }

        if (!authorization.startsWith("Bearer ")) {
            throw new ErrorResponse(
                401,
                "Acesso não autorizado",
                {
                    message: "Formato do token inválido"
                }
            );
        }

        const jwt = new MeuTokenJWT();

        if (!jwt.validateToken(authorization)) {
            throw new ErrorResponse(
                401,
                "Acesso não autorizado",
                {
                    message: "Token inválido ou expirado"
                }
            );
        }

        request.jwtPayload = jwt.getPayload();

        next();
    };
};