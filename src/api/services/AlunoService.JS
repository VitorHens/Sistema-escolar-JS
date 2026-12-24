const Aluno = require("../models/Aluno.JS");
const ErrorResponse = require("../http/ErrorResponse.js");

module.exports = class AlunoService {
    #alunoDAO;

    constructor(alunoDAODependency) {
        this.#alunoDAO = alunoDAODependency;
    }

    createService = async (objJS) => {
        const aluno = new Aluno();
        aluno.alu_nome = objJS.aluno.alu_nome;
        aluno.alu_status = "ativo";

        const resultado = await this.#alunoDAO.findByField(
           "alu_nome",
            aluno.alu_nome
        );

        if (resultado.length > 0) {
            throw new ErrorResponse(
                400,
                "Aluno já existe",
                {
                    message: `O Aluno ${aluno.alu_nome} já existe`
                }
            );
        }

        return this.#alunoDAO.create(aluno);
    }; 

    countService = async () => {
        return this.#alunoDAO.count();
    };

    findAllService = async () => {
        return this.#alunoDAO.findAll();
    };

    findByIdService = async (alu_id) => {
        const aluno = new Aluno();
        aluno.alu_id = alu_id;

        return this.#alunoDAO.findById(aluno.alu_id);
    };

    updateService = async (alu_id, alu_nome) => {
        const alunoExistente = await this.#alunoDAO.findById(
            alu_id
        );

        if (!alunoExistente) {
            throw new ErrorResponse(
                404,
                "Aluno não encontrado",
                {
                    message: `Não existe Aluno com id ${alu_id}`
                }
            );
        }

        const aluno = new Aluno();
        aluno.alu_id = alu_id;
        aluno.alu_nome = alu_nome;

        return this.#alunoDAO.update(aluno);
    };

    deleteService = async (alu_id) => {
        const alunoExistente = await this.#alunoDAO.findById(
            alu_id
        );

        if (!alunoExistente) {
            throw new ErrorResponse(
                404,
                "Aluno não encontrado",
                {
                    message: `Não existe Aluno com id ${alu_id}`
                }
            );
        }

        const aluno = new Aluno();
        aluno.alu_id = alu_id;

        return this.#alunoDAO.delete(aluno);
    };
};