const ErrorResponse = require("../http/ErrorResponse");
module.exports = class Disciplina {
    #dis_id;
    #dis_nome;

    get dis_nome() {
        return this.#dis_nome;
    }

    set dis_nome(value) {
        if (typeof value !== "string") {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "dis_nome deve ser uma string"
            });
        }

        const nome = value.trim();

        if (nome.length < 3) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "dis_nome deve ter pelo menos 3 caracteres"
            });
        }

        this.#dis_nome = nome;
    }

    get dis_id() {
        return this.#dis_id;
    }

    set dis_id(value) {
        const parsed = Number(value);

        if (!Number.isInteger(parsed)) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "dis_id deve ser um número inteiro"
            });
        }

        if (parsed <= 0) {
            throw new ErrorResponse(400, "Erro na validação de dados", {
                message: "dis_id deve ser maior que zero"
            });
        }

        this.#dis_id = parsed;
    }

    toJSON() {
        return {
            dis_id: this.#dis_id,
            dis_nome: this.#dis_nome,
        };
    }
};