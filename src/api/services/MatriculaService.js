const Turma = require("../models/Turma.JS");
const Aluno = require("../models/Aluno.JS");
const Matricula = require("../models/Matricula.JS");
const ErrorResponse = require("../http/ErrorResponse.js");

module.exports = class MatriculaService {
    #matriculaDAO;
    #turmaDAO;
    #alunoDAO;
    #notaDAO;

    constructor(
        matriculaDAODependency,
        turmaDAODependency,
        alunoDAODependency,
        notaDAODependency
    ) {
        this.#matriculaDAO = matriculaDAODependency;
        this.#turmaDAO = turmaDAODependency;
        this.#alunoDAO = alunoDAODependency;
        this.#notaDAO = notaDAODependency;
    }

    createService = async (jsonMatricula) => {
        const turma = new Turma();
        turma.tur_id = jsonMatricula.matricula.turma.tur_id;

        const turmaExiste = await this.#turmaDAO.findById(
            turma.tur_id
        );

        if (!turmaExiste) {
            throw new ErrorResponse(
                404,
                "Turma não encontrado",
                {
                    message: `Não existe Turma com id ${turma.tur_id}`
                }
            );
        }

        const aluno = new Aluno();
        aluno.alu_id = jsonMatricula.matricula.aluno.alu_id;

        const alunoExiste = await this.#alunoDAO.findById(
            aluno.alu_id
        );

        if (!alunoExiste) {
            throw new ErrorResponse(
                404,
                "Aluno não encontrado",
                {
                    message: `Não existe Aluno com id ${aluno.alu_id}`
                }
            );
        }

        const matricula = new Matricula();
        matricula.turma = turmaExiste;
        matricula.aluno = alunoExiste;

        const idCriado = await this.#matriculaDAO.create(
            matricula
        );

        matricula.matr_id = idCriado;

        return matricula;
    };

    findAll = async () => {
        return this.#matriculaDAO.findAll();
    };

    findByIdService = async (matr_id) => {
        const matricula = await this.#matriculaDAO.findById(
            matr_id
        );

        if (!matricula) {
            throw new ErrorResponse(
                404,
                "Matricula não encontrado",
                {
                    message: `Não existe Matricula com id ${matr_id}`
                }
            );
        }

        return matricula;
    };

    updateService = async (matr_id, requestBody) => {
        const matriculaExiste = await this.#matriculaDAO.findById(
            matr_id
        );

        if (!matriculaExiste) {
            throw new ErrorResponse(
                404,
                "Matricula não encontrado",
                {
                    message: `Não existe Matricula com id ${matr_id}`
                }
            );
        }

        const jsonMatricula = requestBody.matricula;

        const turma = await this.#turmaDAO.findById(
            jsonMatricula.turma.tur_id
        );

        if (!turma) {
            throw new ErrorResponse(
                404,
                "Turma não encontrado",
                {
                    message: "Turma informado não existe"
                }
            );
        }

        const aluno = await this.#alunoDAO.findById(
            jsonMatricula.aluno.alu_id
        );

        if (!aluno) {
            throw new ErrorResponse(
                404,
                "Aluno não encontrado",
                {
                    message: "Aluno informado não existe"
                }
            );
        }

        const matricula = new Matricula();
        matricula.matr_id = matr_id;
        matricula.turma = turma;
        matricula.aluno = aluno;

        return this.#matriculaDAO.update(matricula);
    };

    deleteService = async (matr_id) => {
        const matriculaExiste = await this.#matriculaDAO.findById(
            matr_id
        );

        if (!matriculaExiste) {
            throw new ErrorResponse(
                404,
                "Matricula não encontrado",
                {
                    message: `Não existe Matricula com id ${matr_id}`
                }
            );
        }

        await this.#notaDAO.deleteByMatriculaId(matr_id);

        const matricula = new Matricula();
        matricula.matr_id = matr_id;

        return this.#matriculaDAO.delete(matricula);
    };

    countService = async () => {
        return this.#matriculaDAO.count();
    };
};