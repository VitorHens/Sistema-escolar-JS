const ErrorResponse = require("../http/ErrorResponse.js");
const Matricula = require("./Matricula.JS");

module.exports = class Nota {
    #fre_id = null;
    #fre = null;
    #nota = null;
    #matr_id = null;
    #matricula;

    constructor() {
        this.#matricula = new Matricula();
    }

    get fre_id() {
        return this.#fre_id;
    }

    set fre_id(value) {
        const parsed = Number(value);

        if (!["number", "string"].includes(typeof value) || !Number.isSafeInteger(parsed)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "fre_id deve ser um número inteiro."
            });
        }

        if (parsed <= 0) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "fre_id deve ser maior que zero."
            });
        }

        this.#fre_id = parsed;
    }

    get fre() {
        return this.#fre;
    }

    set fre(value) {
        if (typeof value !== "number" && typeof value !== "string") {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "fre deve ser um número."
            });
        }

        const parsed = Number(value);

        if (String(value).trim() === "" || !Number.isFinite(parsed)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "fre deve ser um número."
            });
        }

        if (parsed < 0 || parsed > 100) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "fre deve estar entre 0 e 100."
            });
        }

        this.#fre = parsed;
    }

    get nota() {
        return this.#nota;
    }

    set nota(value) {
        if (typeof value !== "number" && typeof value !== "string") {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "nota deve ser um número."
            });
        }

        const parsed = Number(value);

        if (String(value).trim() === "" || !Number.isFinite(parsed)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "nota deve ser um número."
            });
        }

        if (parsed < 0 || parsed > 100) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "nota deve estar entre 0 e 100."
            });
        }

        if (!Number.isInteger(parsed)) throw new ErrorResponse(400, "A nota deve ser inteira.");
        this.#nota = parsed;
    }

    get matr_id() {
        return this.#matr_id;
    }

    set matr_id(value) {
        const parsed = Number(value);

        if (!["number", "string"].includes(typeof value) || !Number.isSafeInteger(parsed)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "matr_id deve ser um número inteiro."
            });
        }

        if (parsed <= 0) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "matr_id deve ser maior que zero."
            });
        }

        this.#matr_id = parsed;
    }

    get matricula() {
        return this.#matricula;
    }

    set matricula(value) {
        if (!(value instanceof Matricula)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "Matricula deve ser uma instância válida de Matricula."
            });
        }

        this.#matricula = value;
    }

    toJSON() {
        return {
            fre_id: this.#fre_id,
            fre: this.#fre,
            nota: this.#nota,
            matr_id: this.#matr_id,
            Matricula: this.#matricula
        };
    }
};