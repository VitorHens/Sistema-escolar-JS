const ErrorResponse = require("../http/ErrorResponse.js");
const Disciplina = require("./Disciplina.JS");
const Professor = require("./Professor.JS");

module.exports = class Turma {
    #tur_id = null;
    #disciplina;
    #professor;

    constructor() {
        this.#disciplina = new Disciplina();
        this.#professor = new Professor();
    }

    get tur_id() {
        return this.#tur_id;
    }

    set tur_id(value) {
        const parsed = Number(value);

        if (!["number", "string"].includes(typeof value) || !Number.isSafeInteger(parsed)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "tur_id deve ser um número inteiro."
            });
        }

        if (parsed <= 0) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "tur_id deve ser maior que zero."
            });
        }

        this.#tur_id = parsed;
    }

    get disciplina() {
        return this.#disciplina;
    }

    set disciplina(value) {
        if (!(value instanceof Disciplina)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "Disciplina deve ser uma instância válida de Disciplina."
            });
        }

        this.#disciplina = value;
    }

    get professor() {
        return this.#professor;
    }

    set professor(value) {
        if (!(value instanceof Professor)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "Professor deve ser uma instância válida de Professor."
            });
        }

        this.#professor = value;
    }

    toJSON() {
        return {
            tur_id: this.#tur_id,
            Disciplina: this.#disciplina,
            Professor: this.#professor
        };
    }
};