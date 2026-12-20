const Turma = require("../models/Turma.JS");
const Disciplina = require("../models/Disciplina.JS");
const Professor = require("../models/Professor.JS");

module.exports = class TurmaDAO {
    #database;

    constructor(databaseDependency) {
        this.#database = databaseDependency;
    }

    create = async (objTurma) => {
        const SQL = `
            INSERT INTO turma (dis_id, prof_id)
            VALUES (?, ?);
        `;

        const params = [
            objTurma.disciplina.dis_id,
            objTurma.professor.prof_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        if (!resultado.insertId) {
            throw new Error("Falha ao cadastrar turma.");
        }

        return resultado.insertId;
    };

    delete = async (objTurma) => {
        const SQL = "DELETE FROM turma WHERE tur_id = ?;";

        const params = [
            objTurma.tur_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    update = async (objTurma) => {
        const SQL = `
            UPDATE turma
            SET dis_id = ?, prof_id = ?
            WHERE tur_id = ?;
        `;

        const params = [
            objTurma.disciplina.dis_id,
            objTurma.professor.prof_id,
            objTurma.tur_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    findAll = async () => {
        const SQL = `
            SELECT
                turma.tur_id,
                turma.dis_id,
                disciplina.dis_nome,
                turma.prof_id,
                professor.prof_nome
            FROM turma
            JOIN disciplina ON turma.dis_id = disciplina.dis_id
            JOIN professor ON turma.prof_id = professor.prof_id
            ORDER BY turma.tur_id ASC;
        `;

        const [resultado] = await this.#database.execute(SQL);

        return resultado.map(this.mapRow);
    };

    count = async () => {
        const SQL = "SELECT COUNT(*) AS qtd FROM turma;";

        const [resultado] = await this.#database.execute(SQL);

        return Number(resultado[0].qtd);
    };

    findById = async (tur_id) => {
        const resultado = await this.findByField(
            "tur_id",
            tur_id
        );

        return resultado[0] || null;
    };

    findByField = async (field, value) => {
        const allowedFields = [
            "tur_id",
            "dis_id",
            "prof_id"
        ];

        if (!allowedFields.includes(field)) {
            throw new Error("Campo inválido para busca.");
        }

        const SQL = `
            SELECT
                turma.tur_id,
                turma.dis_id,
                disciplina.dis_nome,
                turma.prof_id,
                professor.prof_nome
            FROM turma
            JOIN disciplina ON turma.dis_id = disciplina.dis_id
            JOIN professor ON turma.prof_id = professor.prof_id
            WHERE turma.${field} = ?
            ORDER BY turma.tur_id ASC;
        `;

        const params = [
            value
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.map(this.mapRow);
    };

    mapRow = (row) => {
        const disciplina = new Disciplina();
        disciplina.dis_id = row.dis_id;
        disciplina.dis_nome = row.dis_nome;

        const professor = new Professor();
        professor.prof_id = row.prof_id;
        professor.prof_nome = row.prof_nome;

        const turma = new Turma();
        turma.tur_id = row.tur_id;
        turma.disciplina = disciplina;
        turma.professor = professor;

        return turma;
    };
};