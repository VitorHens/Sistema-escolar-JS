const Disciplina = require("../models/Disciplina.JS");
const ErrorResponse = require("../http/ErrorResponse.js");

module.exports = class DisciplinaService {
    #disciplinaDAO;

    constructor(disciplinaDAODependency) {
        this.#disciplinaDAO = disciplinaDAODependency;
    }

    createService = async (objJS) => {
        const disciplina = new Disciplina();
        disciplina.dis_nome = objJS.disciplina.dis_nome;

        const resultado = await this.#disciplinaDAO.findByField(
            "dis_nome",
            disciplina.dis_nome
        );

        if (resultado.length > 0) {
            throw new ErrorResponse(
                400,
                "Disciplina já existe",
                {
                    message: `O Disciplina ${disciplina.dis_nome} já existe`
                }
            );
        }

        return this.#disciplinaDAO.create(disciplina);
    };

    countService = async () => {
        return this.#disciplinaDAO.count();
    };

    findAllService = async () => {
        return this.#disciplinaDAO.findAll();
    };

    findByIdService = async (dis_id) => {
        const disciplina = new Disciplina();
        disciplina.dis_id = dis_id;

        return this.#disciplinaDAO.findById(disciplina.dis_id);
    };

    updateService = async (dis_id, dis_nome) => {
        const disciplinaExistente = await this.#disciplinaDAO.findById(
            dis_id
        );

        if (!disciplinaExistente) {
            throw new ErrorResponse(
                404,
                "Disciplina não encontrado",
                {
                    message: `Não existe Disciplina com id ${dis_id}`
                }
            );
        }

        const disciplina = new Disciplina();
        disciplina.dis_id = dis_id;
        disciplina.dis_nome = dis_nome;

        return this.#disciplinaDAO.update(disciplina);
    };

    deleteService = async (dis_id) => {
        const disciplinaExistente = await this.#disciplinaDAO.findById(
            dis_id
        );

        if (!disciplinaExistente) {
            throw new ErrorResponse(
                404,
                "Disciplina não encontrado",
                {
                    message: `Não existe Disciplina com id ${dis_id}`
                }
            );
        }

        const disciplina = new Disciplina();
        disciplina.dis_id = dis_id;

        return this.#disciplinaDAO.delete(disciplina);
    };
};