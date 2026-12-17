const Disciplina = require("../models/Disciplina.JS");

module.exports = class DisciplinaDAO {
    #database;

    constructor(databaseDependency) {
        this.#database = databaseDependency;
    }

    create = async (objDisciplina) => {
        const SQL = `
            INSERT INTO disciplina (dis_nome)
            VALUES (?);
        `;

        const params = [
            objDisciplina.dis_nome
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        if (!resultado.insertId) {
            throw new Error("Erro ao cadastrar disciplina.");
        }

        objDisciplina.dis_id = Number(resultado.insertId);

        return objDisciplina;
    };

    delete = async (objDisciplina) => {
        const SQL = "DELETE FROM disciplina WHERE dis_id = ?;";

        const params = [
            objDisciplina.dis_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    update = async (objDisciplina) => {
        const SQL = `
            UPDATE disciplina
            SET dis_nome = ?
            WHERE dis_id = ?;
        `;

        const params = [
            objDisciplina.dis_nome,
            objDisciplina.dis_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    findAll = async () => {
        const SQL = "SELECT * FROM disciplina;";

        const [rows] = await this.#database.execute(SQL);

        const disciplinas = [];

        for (const row of rows) {
            const disciplina = new Disciplina();
            disciplina.dis_id = Number(row.dis_id);
            disciplina.dis_nome = row.dis_nome;

            disciplinas.push(disciplina);
        }

        return disciplinas;
    };

    count = async () => {
        const SQL = "SELECT COUNT(*) AS qtd FROM disciplina;";

        const [rows] = await this.#database.execute(SQL);

        return Number(rows[0].qtd);
    };

    findById = async (dis_id) => {
        const resultado = await this.findByField(
            "dis_id",
            dis_id
        );

        if (resultado.length > 0) {
            return resultado[0];
        }

        return null;
    };

    findByField = async (field, value) => {
        const camposPermitidos = [
            "dis_id",
            "dis_nome"
        ];

        if (!camposPermitidos.includes(field)) {
            throw new Error("Campo inválido.");
        }

        const SQL = `
            SELECT *
            FROM disciplina
            WHERE ${field} = ?;
        `;

        const [rows] = await this.#database.execute(SQL, [value]);

        const disciplinas = [];

        for (const row of rows) {
            const disciplina = new Disciplina();
            disciplina.dis_id = Number(row.dis_id);
            disciplina.dis_nome = row.dis_nome;

            disciplinas.push(disciplina);
        }

        return disciplinas;
    };
};