const express = require("express");

module.exports = class TurmaRouter {
    #router;
    #jwtMiddleware;
    #validateTurmaBody;
    #validateTurmaId;
    #turmaController;

    constructor(
        jwtMiddleware,
        validateTurmaBody,
        validateTurmaId,
        turmaController
    ) {
        this.#router = express.Router();

        this.#jwtMiddleware = jwtMiddleware;
        this.#validateTurmaBody = validateTurmaBody;
        this.#validateTurmaId = validateTurmaId;
        this.#turmaController = turmaController;
    }

    createRoutes = () => {
        this.#router.post("/",
            this.#jwtMiddleware.validateToken,
            this.#validateTurmaBody.validateBody,
            this.#turmaController.store
        );

        this.#router.get("/",
            this.#jwtMiddleware.validateToken,
            this.#turmaController.index
        );

        this.#router.get("/count",
            this.#jwtMiddleware.validateToken,
            this.#turmaController.countController
        );

        this.#router.get("/:tur_id",
            this.#jwtMiddleware.validateToken,
            this.#validateTurmaId.validateIdParam,
            this.#turmaController.show
        );

        this.#router.put("/:tur_id",
            this.#jwtMiddleware.validateToken,
            this.#validateTurmaId.validateIdParam,
            this.#validateTurmaBody.validateBody,
            this.#turmaController.update
        );

        this.#router.delete("/:tur_id",
            this.#jwtMiddleware.validateToken,
            this.#validateTurmaId.validateIdParam,
            this.#turmaController.destroy
        );

        return this.#router;
    };
};