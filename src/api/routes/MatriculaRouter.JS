const express = require("express");

module.exports = class MatriculaRouter {
    #router;
    #jwtMiddleware;
    #validateMatriculaBody;
    #validateMatriculaId;
    #matriculaController;

    constructor(
        jwtMiddleware,
        validateMatriculaBody,
        validateMatriculaId,
        matriculaController
    ) {
        this.#router = express.Router();

        this.#jwtMiddleware = jwtMiddleware;
        this.#validateMatriculaBody = validateMatriculaBody;
        this.#validateMatriculaId = validateMatriculaId;
        this.#matriculaController = matriculaController;
    }

    createRoutes = () => {
        this.#router.post("/",
            this.#jwtMiddleware.validateToken,
            this.#validateMatriculaBody.validateBody,
            this.#matriculaController.store
        );

        this.#router.get("/",
            this.#jwtMiddleware.validateToken,
            this.#matriculaController.index
        );

        this.#router.get("/count",
            this.#jwtMiddleware.validateToken,
            this.#matriculaController.countController
        );

        this.#router.get("/:matr_id",
            this.#jwtMiddleware.validateToken,
            this.#validateMatriculaId.validateIdParam,
            this.#matriculaController.show
        );

        this.#router.put("/:matr_id",
            this.#jwtMiddleware.validateToken,
            this.#validateMatriculaId.validateIdParam,
            this.#validateMatriculaBody.validateBody,
            this.#matriculaController.update
        );

        this.#router.delete("/:matr_id",
            this.#jwtMiddleware.validateToken,
            this.#validateMatriculaId.validateIdParam,
            this.#matriculaController.destroy
        );

        return this.#router;
    };
};