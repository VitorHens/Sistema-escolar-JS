const Aluno = require("../models/Aluno.JS");

module.exports = class AlunoDAO {
    #database;

    constructor(databaseDependency) {
        this.#database = databaseDependency;
    }

    create = async (objAluno) => {
        const SQL = `
            INSERT INTO aluno (alu_nome, alu_status)
            VALUES (?, ?);
        `;

        const params = [
            objAluno.alu_nome,
            objAluno.alu_status
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        if (!resultado.insertId) {
            throw new Error("Erro ao cadastrar aluno.");
        }

        objAluno.alu_id = Number(resultado.insertId);

        return objAluno;
    };

    delete = async (objAluno) => {
        const SQL = "DELETE FROM aluno WHERE alu_id = ?;";

        const params = [
            objAluno.alu_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    update = async (objAluno) => {
        const SQL = `
            UPDATE aluno
            SET alu_nome = ?
            WHERE alu_id = ?;
        `;

        const params = [
            objAluno.alu_nome,
            objAluno.alu_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    findAll = async () => {
        const SQL = "SELECT * FROM aluno;";

        const [rows] = await this.#database.execute(SQL);

        const alunos = [];

        for (const row of rows) {
            const aluno = new Aluno();
            aluno.alu_id = Number(row.alu_id);
            aluno.alu_nome = row.alu_nome;
            aluno.alu_status = row.alu_status;

            alunos.push(aluno);
        }

        return alunos;
    };

    count = async () => {
        const SQL = "SELECT COUNT(*) AS qtd FROM aluno;";

        const [rows] = await this.#database.execute(SQL);

        return Number(rows[0].qtd);
    };

    findById = async (alu_id) => {
        const resultado = await this.findByField(
            "alu_id",
            alu_id
        );

        if (resultado.length > 0) {
            return resultado[0];
        }

        return null;
    };

    findByField = async (field, value) => {
        const camposPermitidos = [
            "alu_id",
            "alu_nome"
        ];

        if (!camposPermitidos.includes(field)) {
            throw new Error("Campo inválido.");
        }

        const SQL = `
            SELECT *
            FROM aluno
            WHERE ${field} = ?;
        `;

        const [rows] = await this.#database.execute(SQL, [value]);

        const alunos = [];

        for (const row of rows) {
            const aluno = new Aluno();
            aluno.alu_id = Number(row.alu_id);
            aluno.alu_nome = row.alu_nome;
            aluno.alu_status = row.alu_status;

            alunos.push(aluno);
        }

        return alunos;
    };
};