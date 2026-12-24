const Nota = require("../models/Nota.JS");
const Matricula = require("../models/Matricula.JS");
const Turma = require("../models/Turma.JS");
const Aluno = require("../models/Aluno.JS");
const Disciplina = require("../models/Disciplina.JS");
const Professor = require("../models/Professor.JS");

module.exports = class NotaDAO {
    #database;

    constructor(databaseDependency) {
        this.#database = databaseDependency;
    }

    create = async (objNota) => {
        const SQL = `
            INSERT INTO notas_frequencia
            (fre, nota, matr_id)
            VALUES (?, ?, ?);
        `;

        const params = [
            objNota.fre,
            objNota.nota,
            objNota.matr_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        if (!resultado.insertId) {
            throw new Error("Falha ao inserir nota/frequência.");
        }

        return resultado.insertId;
    };

    delete = async (objNota) => {
        const SQL = `
            DELETE FROM notas_frequencia
            WHERE fre_id = ?;
        `;

        const params = [
            objNota.fre_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    deleteByMatriculaId = async (matr_id) => {
        const SQL = `
            DELETE FROM notas_frequencia
            WHERE matr_id = ?;
        `;

        const params = [
            matr_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    update = async (objNota) => {
        const SQL = `
            UPDATE notas_frequencia
            SET fre = ?, nota = ?, matr_id = ?
            WHERE fre_id = ?;
        `;

        const params = [
            objNota.fre,
            objNota.nota,
            objNota.matricula.matr_id,
            objNota.fre_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    findAll = async () => {
        const SQL = `
            SELECT
                notas_frequencia.fre_id,
                notas_frequencia.fre,
                notas_frequencia.nota,
                notas_frequencia.matr_id,
                matricula.tur_id,
                matricula.alu_id,
                turma.dis_id,
                turma.prof_id,
                disciplina.dis_nome,
                aluno.alu_nome,
                professor.prof_id,
                professor.prof_nome
            FROM notas_frequencia
            JOIN matricula
                ON notas_frequencia.matr_id = matricula.matr_id
            JOIN turma
                ON matricula.tur_id = turma.tur_id
            JOIN aluno
                ON matricula.alu_id = aluno.alu_id
            JOIN disciplina
                ON turma.dis_id = disciplina.dis_id
            JOIN professor
                ON turma.prof_id = professor.prof_id
            ORDER BY notas_frequencia.fre_id ASC;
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
            professor.prof_id = Number(row.prof_id);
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

            const nota = new Nota();
            nota.fre_id = Number(row.fre_id);
            nota.fre = Number(row.fre);
            nota.nota = Number(row.nota);
            nota.matr_id = Number(row.matr_id);
            nota.matricula = matricula;

            result.push(nota);
        }

        return result;
    };

    count = async () => {
        const SQL = `
            SELECT COUNT(*) AS qtd
            FROM notas_frequencia;
        `;

        const [rows] = await this.#database.execute(SQL);

        return Number(rows[0].qtd);
    };

    findById = async (fre_id) => {
        const result = await this.findByField("fre_id", fre_id);

        return result[0] ?? null;
    };

    findByMatriculaId = async (matr_id) => {
        return await this.findByField("matr_id", matr_id);
    };

    findByField = async (field, value) => {
        const allowedFields = [
            "fre_id",
            "matr_id",
            "nota"
        ];

        if (!allowedFields.includes(field)) {
            throw new Error("Campo inválido para busca.");
        }

        const whereField = field === "matr_id"
            ? "notas_frequencia.matr_id"
            : field;

        const SQL = `
            SELECT
                notas_frequencia.fre_id,
                notas_frequencia.fre,
                notas_frequencia.nota,
                notas_frequencia.matr_id,
                matricula.tur_id,
                matricula.alu_id,
                turma.dis_id,
                turma.prof_id,
                disciplina.dis_nome,
                professor.prof_id,
                professor.prof_nome,
                aluno.alu_nome
            FROM notas_frequencia
            JOIN matricula
                ON notas_frequencia.matr_id = matricula.matr_id
            JOIN turma
                ON matricula.tur_id = turma.tur_id
            JOIN aluno
                ON matricula.alu_id = aluno.alu_id
            JOIN professor
                ON turma.prof_id = professor.prof_id
            JOIN disciplina
                ON turma.dis_id = disciplina.dis_id
            WHERE ${whereField} = ?
            ORDER BY notas_frequencia.fre_id ASC;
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
            professor.prof_id = Number(row.prof_id);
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

            const nota = new Nota();
            nota.fre_id = Number(row.fre_id);
            nota.fre = Number(row.fre);
            nota.nota = Number(row.nota);
            nota.matr_id = Number(row.matr_id);
            nota.matricula = matricula;

            result.push(nota);
        }

        return result;
    };
};