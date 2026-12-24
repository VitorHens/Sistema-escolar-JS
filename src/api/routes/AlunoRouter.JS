const express = require("express");

module.exports = class AlunoRouter {
    #router;
    #jwtMiddleware;
    #validateAlunoBody;
    #validateAlunoId;
    #alunoController;

    constructor(
        jwtMiddleware,
        validateAlunoBody,
        validateAlunoId,
        alunoController
    ) {
        this.#router = express.Router();

        this.#jwtMiddleware = jwtMiddleware;
        this.#validateAlunoBody = validateAlunoBody;
        this.#validateAlunoId = validateAlunoId;
        this.#alunoController = alunoController;
    }

    createRoutes = () => {
        this.#router.post("/",
            this.#jwtMiddleware.validateToken,
            this.#validateAlunoBody.validateBody,
            this.#alunoController.store
        );

        this.#router.get("/",
            this.#jwtMiddleware.validateToken,
            this.#alunoController.index
        );

        this.#router.get("/count",
            this.#jwtMiddleware.validateToken,
            this.#alunoController.countController
        );

        this.#router.get("/:alu_id",
            this.#jwtMiddleware.validateToken,
            this.#validateAlunoId.validateIdParam,
            this.#alunoController.show
        );

        this.#router.put("/:alu_id",
            this.#jwtMiddleware.validateToken,
            this.#validateAlunoId.validateIdParam,
            this.#validateAlunoBody.validateBody,
            this.#alunoController.update
        );

        this.#router.delete("/:alu_id",
            this.#jwtMiddleware.validateToken,
            this.#validateAlunoId.validateIdParam,
            this.#alunoController.destroy
        );

        return this.#router;
    };
};