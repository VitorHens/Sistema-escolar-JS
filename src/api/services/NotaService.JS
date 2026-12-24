const Nota = require("../models/Nota.JS");
const ErrorResponse = require("../http/ErrorResponse.js");

module.exports = class NotaService {
    #notaDAO;
    #matriculaDAO;

    constructor(notaDAODependency, matriculaDAODependency) {
        this.#notaDAO = notaDAODependency;
        this.#matriculaDAO = matriculaDAODependency;
    }

    createService = async (jsonNota) => {
        const matr_id = jsonNota.nota?.matr_id ?? null;

        if (!matr_id || matr_id === "0") {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'matr_id' é obrigatório!"
                }
            );
        }

        const matriculaExiste = await this.#matriculaDAO.findById(
            matr_id
        );

        if (!matriculaExiste) {
            throw new ErrorResponse(
                404,
                "Matrícula não encontrada",
                {
                    message: `Não existe Matrícula com id ${matr_id}`
                }
            );
        }

        const nota = new Nota();
        nota.fre = jsonNota.nota.fre ?? 0;
        nota.nota = jsonNota.nota.nota ?? 0;
        nota.matr_id = matr_id;
        nota.matricula = matriculaExiste;

        const idCriado = await this.#notaDAO.create(nota);
        nota.fre_id = idCriado;

        return nota;
    };

    findAll = async () => {
        return this.#notaDAO.findAll();
    };

    findByIdService = async (fre_id) => {
        const nota = await this.#notaDAO.findById(fre_id);

        if (!nota) {
            throw new ErrorResponse(
                404,
                "Nota não encontrada",
                {
                    message: `Não existe Nota com id ${fre_id}`
                }
            );
        }

        return nota;
    };

    findByMatriculaService = async (matr_id) => {
        const matriculaExiste = await this.#matriculaDAO.findById(
            matr_id
        );

        if (!matriculaExiste) {
            throw new ErrorResponse(
                404,
                "Matrícula não encontrada",
                {
                    message: `Não existe Matrícula com id ${matr_id}`
                }
            );
        }

        return this.#notaDAO.findByMatriculaId(matr_id);
    };

    updateService = async (fre_id, requestBody) => {
        const notaExiste = await this.#notaDAO.findById(fre_id);

        if (!notaExiste) {
            throw new ErrorResponse(
                404,
                "Nota não encontrada",
                {
                    message: `Não existe Nota com id ${fre_id}`
                }
            );
        }

        const jsonNota = requestBody.Nota ?? requestBody.nota ?? null;

        if (!jsonNota || Object.keys(jsonNota).length === 0) {
            throw new ErrorResponse(
                400,
                "Erro na validação de dados",
                {
                    message: "O campo 'nota' é obrigatório!"
                }
            );
        }

        if (jsonNota.matr_id !== undefined && jsonNota.matr_id !== null) {
            const matriculaExiste = await this.#matriculaDAO.findById(
                jsonNota.matr_id
            );

            if (!matriculaExiste) {
                throw new ErrorResponse(
                    404,
                    "Matrícula não encontrada",
                    {
                        message: `Não existe Matrícula com id ${jsonNota.matr_id}`
                    }
                );
            }
        }

        const nota = new Nota();
        nota.fre_id = fre_id;
        nota.fre = jsonNota.fre ?? notaExiste.fre;
        nota.nota = jsonNota.nota ?? notaExiste.nota;

        const matricula = await this.#matriculaDAO.findById(
            jsonNota.matr_id ?? notaExiste.matricula.matr_id
        );

        nota.matricula = matricula;

        return this.#notaDAO.update(nota);
    };

    deleteService = async (fre_id) => {
        const notaExiste = await this.#notaDAO.findById(fre_id);

        if (!notaExiste) {
            throw new ErrorResponse(
                404,
                "Nota não encontrada",
                {
                    message: `Não existe Nota com id ${fre_id}`
                }
            );
        }

        const nota = new Nota();
        nota.fre_id = fre_id;

        return this.#notaDAO.delete(nota);
    };

    countService = async () => {
        return this.#notaDAO.count();
    };
};