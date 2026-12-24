const ErrorResponse = require("../http/ErrorResponse.js");
module.exports = class Professor {
    #prof_id = null;
    #prof_nome = null;

    get prof_nome() {
        return this.#prof_nome;
    }

    set prof_nome(value) {
        if (typeof value !== "string") {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "prof_nome deve ser uma string."
            });
        }

        const nome = value.trim();

        if (nome.length < 3) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "prof_nome deve ter pelo menos 3 caracteres."
            });
        }

        if (nome.length > 64) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "prof_nome deve ter no máximo 64 caracteres."
            });
        }

        this.#prof_nome = nome;
    }

    get prof_id() {
        return this.#prof_id;
    }

    set prof_id(value) {
        const parsed = Number(value);

        if (!["number", "string"].includes(typeof value) || !Number.isSafeInteger(parsed)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "prof_id deve ser um número inteiro."
            });
        }

        if (parsed <= 0) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "prof_id deve ser maior que zero."
            });
        }

        this.#prof_id = parsed;
    }

    toJSON() {
        return {
            prof_id: this.#prof_id,
            prof_nome: this.#prof_nome
        };
    }
};