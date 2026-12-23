const ErrorResponse = require("../http/ErrorResponse.js");
const Turma = require("./Turma.JS");
const Aluno = require("./Aluno.JS");

module.exports = class Matricula {
    #matr_id = null;
    #turma;
    #aluno;

    constructor() {
        this.#turma = new Turma();
        this.#aluno = new Aluno();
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

    get turma() {
        return this.#turma;
    }

    set turma(value) {
        if (!(value instanceof Turma)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "Turma deve ser uma instância válida de Turma."
            });
        }

        this.#turma = value;
    }

    get aluno() {
        return this.#aluno;
    }

    set aluno(value) {
        if (!(value instanceof Aluno)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "Aluno deve ser uma instância válida de Aluno."
            });
        }

        this.#aluno = value;
    }

    toJSON() {
        return {
            matr_id: this.#matr_id,
            Turma: this.#turma,
            Aluno: this.#aluno
        };
    }
};