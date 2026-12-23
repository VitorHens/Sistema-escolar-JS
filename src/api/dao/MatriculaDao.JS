const Matricula = require("../models/Matricula.JS");
const Turma = require("../models/Turma.JS");
const Aluno = require("../models/Aluno.JS");
const Disciplina = require("../models/Disciplina.JS");
const Professor = require("../models/Professor.JS");

module.exports = class MatriculaDAO {
    #database;

    constructor(databaseDependency) {
        this.#database = databaseDependency;
    }

    create = async (objMatricula) => {
        const SQL = `
            INSERT INTO matricula (tur_id, alu_id)
            VALUES (?, ?);
        `;

        const params = [
            objMatricula.turma.tur_id,
            objMatricula.aluno.alu_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        if (!resultado.insertId) {
            throw new Error("Falha ao cadastrar matrícula.");
        }

        return resultado.insertId;
    };

    delete = async (objMatricula) => {
        const SQL = "DELETE FROM matricula WHERE matr_id = ?;";

        const params = [
            objMatricula.matr_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    update = async (objMatricula) => {
        const SQL = `
            UPDATE matricula
            SET tur_id = ?, alu_id = ?
            WHERE matr_id = ?;
        `;

        const params = [
            objMatricula.turma.tur_id,
            objMatricula.aluno.alu_id,
            objMatricula.matr_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    findAll = async () => {
        const SQL = `
            SELECT
                matricula.matr_id,
                matricula.tur_id,
                turma.dis_id,
                disciplina.dis_nome,
                matricula.alu_id,
                aluno.alu_nome,
                professor.prof_id,
                professor.prof_nome
            FROM matricula
            JOIN turma
                ON matricula.tur_id = turma.tur_id
            JOIN aluno
                ON matricula.alu_id = aluno.alu_id
            JOIN disciplina
                ON turma.dis_id = disciplina.dis_id
            JOIN professor
                ON turma.prof_id = professor.prof_id
            ORDER BY matricula.matr_id ASC;
        `;

        const [rows] = await this.#database.execute(SQL);

        const result = [];

        for (const row of rows) {
            const disciplina = new Disciplina();

            if (row.dis_id !== null && row.dis_id !== undefined) {
                disciplina.dis_id = Number(row.dis_id);
            }

            disciplina.dis_nome = row.dis_nome;

            const professor = new Professor();

            if (row.prof_id !== null && row.prof_id !== undefined) {
                professor.prof_id = Number(row.prof_id);
            }

            professor.prof_nome = row.prof_nome;

            const turma = new Turma();
            turma.tur_id = Number(row.tur_id);
            turma.disciplina = disciplina;
            turma.professor = professor;

            const aluno = new Aluno();
            aluno.alu_id = Number(row.alu_id);
            aluno.alu_nome = row.alu_nome;

            const matricula = new Matricula();
            matricula.matr_id = Number(row.matr_id);
            matricula.turma = turma;
            matricula.aluno = aluno;

            result.push(matricula);
        }

        return result;
    };

    count = async () => {
        const SQL = "SELECT COUNT(*) AS qtd FROM matricula;";

        const [rows] = await this.#database.execute(SQL);

        return Number(rows[0].qtd);
    };

    findById = async (matr_id) => {
        const result = await this.findByField(
            "matr_id",
            matr_id
        );

        return result[0] ?? null;
    };

    findByField = async (field, value) => {
        const allowedFields = [
            "matr_id",
            "tur_id",
            "alu_id"
        ];

        if (!allowedFields.includes(field)) {
            throw new Error("Campo inválido para busca.");
        }

        const SQL = `
            SELECT
                matricula.matr_id,
                matricula.tur_id,
                turma.dis_id,
                disciplina.dis_nome,
                matricula.alu_id,
                aluno.alu_nome,
                professor.prof_id,
                professor.prof_nome
            FROM matricula
            JOIN turma
                ON matricula.tur_id = turma.tur_id
            JOIN disciplina
                ON turma.dis_id = disciplina.dis_id
            JOIN professor
                ON turma.prof_id = professor.prof_id
            JOIN aluno
                ON matricula.alu_id = aluno.alu_id
            WHERE matricula.${field} = ?
            ORDER BY matricula.matr_id ASC;
        `;

        const [rows] = await this.#database.execute(SQL, [value]);

        const result = [];

        for (const row of rows) {
            const disciplina = new Disciplina();

            if (row.dis_id !== null && row.dis_id !== undefined) {
                disciplina.dis_id = Number(row.dis_id);
            }

            disciplina.dis_nome = row.dis_nome;

            const professor = new Professor();

            if (row.prof_id !== null && row.prof_id !== undefined) {
                professor.prof_id = Number(row.prof_id);
            }

            professor.prof_nome = row.prof_nome;

            const turma = new Turma();
            turma.tur_id = Number(row.tur_id);
            turma.disciplina = disciplina;
            turma.professor = professor;

            const aluno = new Aluno();
            aluno.alu_id = Number(row.alu_id);
            aluno.alu_nome = row.alu_nome;

            const matricula = new Matricula();
            matricula.matr_id = Number(row.matr_id);
            matricula.turma = turma;
            matricula.aluno = aluno;

            result.push(matricula);
        }

        return result;
    };
};