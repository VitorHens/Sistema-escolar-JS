const Disciplina = require("../models/Disciplina.JS");
const Professor = require("../models/Professor.JS");
const Turma = require("../models/Turma.JS");
const ErrorResponse = require("../http/ErrorResponse.js");

module.exports = class TurmaService {
    #turmaDAO;
    #disciplinaDAO;
    #professorDAO;

    constructor(
        turmaDAODependency,
        disciplinaDAODependency,
        professorDAODependency
    ) {
        this.#turmaDAO = turmaDAODependency;
        this.#disciplinaDAO = disciplinaDAODependency;
        this.#professorDAO = professorDAODependency;
    }

    createService = async (jsonTurma) => {
        const disciplina = new Disciplina();
        disciplina.dis_id = jsonTurma.turma.disciplina.dis_id;

        const disciplinaExiste = await this.#disciplinaDAO.findById(
            disciplina.dis_id
        );

        if (!disciplinaExiste) {
            throw new ErrorResponse(
                404,
                "Disciplina não encontrado",
                {
                    message: `Não existe Disciplina com id ${disciplina.dis_id}`
                }
            );
        }

        const professor = new Professor();
        professor.prof_id = jsonTurma.turma.professor.prof_id;

        const professorExiste = await this.#professorDAO.findById(
            professor.prof_id
        );

        if (!professorExiste) {
            throw new ErrorResponse(
                404,
                "Professor não encontrado",
                {
                    message: `Não existe Professor com id ${professor.prof_id}`
                }
            );
        }

        professor.prof_id = professorExiste.prof_id;
        professor.prof_nome = professorExiste.prof_nome;

        const turma = new Turma();
        turma.disciplina = disciplinaExiste;
        turma.professor = professor;

        const idCriado = await this.#turmaDAO.create(turma);
        turma.tur_id = idCriado;

        return turma;
    };

    findAll = async () => {
        return this.#turmaDAO.findAll();
    };

    findByIdService = async (tur_id) => {
        const turma = await this.#turmaDAO.findById(tur_id);

        if (!turma) {
            throw new ErrorResponse(
                404,
                "turma não encontrado",
                {
                    message: `Não existe turma com id ${tur_id}`
                }
            );
        }

        return turma;
    };

    updateService = async (tur_id, requestBody) => {
        const turmaExiste = await this.#turmaDAO.findById(
            tur_id
        );

        if (!turmaExiste) {
            throw new ErrorResponse(
                404,
                "turma não encontrado",
                {
                    message: `Não existe turma com id ${tur_id}`
                }
            );
        }

        const jsonTurma = requestBody.turma;

        const disciplina = await this.#disciplinaDAO.findById(
            jsonTurma.disciplina.dis_id
        );

        if (!disciplina) {
            throw new ErrorResponse(
                404,
                "Disciplina não encontrado",
                {
                    message: "Disciplina informado não existe"
                }
            );
        }

        const professorExiste = await this.#professorDAO.findById(
            jsonTurma.professor.prof_id
        );

        if (!professorExiste) {
            throw new ErrorResponse(
                404,
                "Professor não encontrado",
                {
                    message: "Professor informado não existe"
                }
            );
        }

        const professor = new Professor();
        professor.prof_id = professorExiste.prof_id;
        professor.prof_nome = professorExiste.prof_nome;

        const turma = new Turma();
        turma.tur_id = tur_id;
        turma.disciplina = disciplina;
        turma.professor = professor;

        return this.#turmaDAO.update(turma);
    };

    deleteService = async (tur_id) => {
        const turmaExiste = await this.#turmaDAO.findById(
            tur_id
        );

        if (!turmaExiste) {
            throw new ErrorResponse(
                404,
                "turma não encontrado",
                {
                    message: `Não existe turma com id ${tur_id}`
                }
            );
        }

        const turma = new Turma();
        turma.tur_id = tur_id;

        return this.#turmaDAO.delete(turma);
    };

    countService = async () => {
        return this.#turmaDAO.count();
    };
};