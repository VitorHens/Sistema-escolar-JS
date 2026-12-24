const Professor = require("../models/Professor.JS");
const ErrorResponse = require("../http/ErrorResponse.js");
const MeuTokenJWT = require("../http/MeuTokenJWT.JS");

module.exports = class ProfessorService {
    #professorDAO;

    constructor(professorDAODependency) {
        this.#professorDAO = professorDAODependency;
    }

    loginService = async (jsonProfessor) => {
        let professor = new Professor();
        professor.prof_nome = jsonProfessor.prof_nome;
        professor.prof_id = jsonProfessor.prof_id;

        professor = await this.#professorDAO.verificarLogin(
            professor
        );

        if (!professor) {
            throw new ErrorResponse(
                401,
                "Usuário ou senha inválidos",
                {
                    message: "Não foi possível autenticar o funcionário"
                }
            );
        }

        const jwt = new MeuTokenJWT();

        const claims = {
            prof_id: professor.prof_id,
            prof_nome: professor.prof_nome
        };

        const token = jwt.gerarToken(claims);

        return {
            professor,
            token
        };
    };

    createService = async (objPHP) => {
        const professor = new Professor();
        professor.prof_nome = objPHP.professor.prof_nome;

        const resultado = await this.#professorDAO.findByField(
            "prof_nome",
            professor.prof_nome
        );

        if (resultado.length > 0) {
            throw new ErrorResponse(
                400,
                "Professor já existe",
                {
                    message: `O Professor ${professor.prof_nome} já existe`
                }
            );
        }

        const idCriado = await this.#professorDAO.create(
            professor
        );

        professor.prof_id = idCriado;

        return professor;
    };

    countService = async () => {
        return this.#professorDAO.count();
    };

    findAllService = async () => {
        return this.#professorDAO.findAll();
    };

    findByIdService = async (prof_id) => {
        const professor = new Professor();
        professor.prof_id = prof_id;

        return this.#professorDAO.findById(
            professor.prof_id
        );
    };

    updateService = async (prof_id, prof_nome) => {
        const professorExistente = await this.#professorDAO.findById(
            prof_id
        );

        if (!professorExistente) {
            throw new ErrorResponse(
                404,
                "Professor não encontrado",
                {
                    message: `Não existe Professor com id ${prof_id}`
                }
            );
        }

        const professor = new Professor();
        professor.prof_id = prof_id;
        professor.prof_nome = prof_nome;

        return this.#professorDAO.update(professor);
    };

    deleteService = async (prof_id) => {
        const professorExistente = await this.#professorDAO.findById(
            prof_id
        );

        if (!professorExistente) {
            throw new ErrorResponse(
                404,
                "Professor não encontrado",
                {
                    message: `Não existe Professor com id ${prof_id}`
                }
            );
        }

        const professor = new Professor();
        professor.prof_id = prof_id;

        return this.#professorDAO.delete(professor);
    };
};