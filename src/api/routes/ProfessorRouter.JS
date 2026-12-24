const express = require("express");

module.exports = class ProfessorRouter {
    #router;
    #jwtMiddleware;
    #validateProfessorBody;
    #validateProfessorId;
    #validateProfessorLoginBody;
    #professorController;

    constructor(
        jwtMiddleware,
        validateProfessorBody,
        validateProfessorId,
        validateProfessorLoginBody,
        professorController
    ) {
        this.#router = express.Router();

        this.#jwtMiddleware = jwtMiddleware;
        this.#validateProfessorBody = validateProfessorBody;
        this.#validateProfessorId = validateProfessorId;
        this.#validateProfessorLoginBody = validateProfessorLoginBody;
        this.#professorController = professorController;
    }

    createRoutes = () => {
        this.#router.post("/login",
            this.#validateProfessorLoginBody.validateLoginBody,
            this.#professorController.loginController
        );

        this.#router.post("/",
            this.#jwtMiddleware.validateToken,
            this.#validateProfessorBody.validateBody,
            this.#professorController.store
        );

        this.#router.get("/",
            this.#jwtMiddleware.validateToken,
            this.#professorController.index
        );

        this.#router.get("/count",
            this.#jwtMiddleware.validateToken,
            this.#professorController.countController
        );

        this.#router.get("/:prof_id",
            this.#jwtMiddleware.validateToken,
            this.#validateProfessorId.validateIdParam,
            this.#professorController.show
        );

        this.#router.put("/:prof_id",
            this.#jwtMiddleware.validateToken,
            this.#validateProfessorId.validateIdParam,
            this.#validateProfessorBody.validateBody,
            this.#professorController.update
        );

        this.#router.delete("/:prof_id",
            this.#jwtMiddleware.validateToken,
            this.#validateProfessorId.validateIdParam,
            this.#professorController.destroy
        );

        return this.#router;
    };
};