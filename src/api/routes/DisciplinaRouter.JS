const express = require("express");

module.exports = class DisciplinaRouter {
    #router;
    #jwtMiddleware;
    #validateDisciplinaBody;
    #validateDisciplinaId;
    #disciplinaController;

    constructor(
        jwtMiddleware,
        validateDisciplinaBody,
        validateDisciplinaId,
        disciplinaController
    ) {
        this.#router = express.Router();

        this.#jwtMiddleware = jwtMiddleware;
        this.#validateDisciplinaBody = validateDisciplinaBody;
        this.#validateDisciplinaId = validateDisciplinaId;
        this.#disciplinaController = disciplinaController;
    }

    createRoutes = () => {
        this.#router.post("/",
            this.#jwtMiddleware.validateToken,
            this.#validateDisciplinaBody.validateBody,
            this.#disciplinaController.store
        );

        this.#router.get("/",
            this.#jwtMiddleware.validateToken,
            this.#disciplinaController.index
        );

        this.#router.get("/count",
            this.#jwtMiddleware.validateToken,
            this.#disciplinaController.countController
        );

        this.#router.get("/:dis_id",
            this.#jwtMiddleware.validateToken,
            this.#validateDisciplinaId.validateIdParam,
            this.#disciplinaController.show
        );

        this.#router.put("/:dis_id",
            this.#jwtMiddleware.validateToken,
            this.#validateDisciplinaId.validateIdParam,
            this.#validateDisciplinaBody.validateBody,
            this.#disciplinaController.update
        );

        this.#router.delete("/:dis_id",
            this.#jwtMiddleware.validateToken,
            this.#validateDisciplinaId.validateIdParam,
            this.#disciplinaController.destroy
        );

        return this.#router;
    };
};