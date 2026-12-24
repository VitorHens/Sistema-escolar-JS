const express = require("express");

module.exports = class NotaRouter {
    #router;
    #jwtMiddleware;
    #validateNotaBody;
    #validateNotaId;
    #notaController;

    constructor(
        jwtMiddleware,
        validateNotaBody,
        validateNotaId,
        notaController
    ) {
        this.#router = express.Router();

        this.#jwtMiddleware = jwtMiddleware;
        this.#validateNotaBody = validateNotaBody;
        this.#validateNotaId = validateNotaId;
        this.#notaController = notaController;
    }

    createRoutes = () => {
        this.#router.post("/",
            this.#jwtMiddleware.validateToken,
            this.#validateNotaBody.validateBody,
            this.#notaController.store
        );

        this.#router.get("/",
            this.#jwtMiddleware.validateToken,
            this.#notaController.index
        );

        this.#router.get("/count",
            this.#jwtMiddleware.validateToken,
            this.#notaController.countController
        );

        this.#router.get("/matricula/:matr_id",
            this.#jwtMiddleware.validateToken,
            this.#notaController.findByMatriculaController
        );

        this.#router.get("/:fre_id",
            this.#jwtMiddleware.validateToken,
            this.#validateNotaId.validateIdParam,
            this.#notaController.show
        );

        this.#router.put("/:fre_id",
            this.#jwtMiddleware.validateToken,
            this.#validateNotaId.validateIdParam,
            this.#validateNotaBody.validateBody,
            this.#notaController.update
        );

        this.#router.delete("/:fre_id",
            this.#jwtMiddleware.validateToken,
            this.#validateNotaId.validateIdParam,
            this.#notaController.destroy
        );

        return this.#router;
    };
};