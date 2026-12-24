module.exports = class ProfessorDAO {
    #database;

    constructor(databaseDependency) {
        this.#database = databaseDependency;
    }

    create = async (objProfessor) => {
        const SQL = `
            INSERT INTO professor (prof_nome)
            VALUES (?);
        `;

        const params = [
            objProfessor.prof_nome
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        if (!resultado.insertId) {
            throw new Error("Falha ao cadastrar professor.");
        }

        return resultado.insertId;
    };

    delete = async (objProfessor) => {
        const SQL = "DELETE FROM professor WHERE prof_id = ?;";

        const params = [
            objProfessor.prof_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    update = async (objProfessor) => {
        const SQL = `
            UPDATE professor
            SET prof_nome = ?
            WHERE prof_id = ?;
        `;

        const params = [
            objProfessor.prof_nome,
            objProfessor.prof_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado.affectedRows > 0;
    };

    findAll = async () => {
        const SQL = "SELECT * FROM professor;";

        const [resultado] = await this.#database.execute(SQL);

        return resultado;
    };

    count = async () => {
        const SQL = "SELECT COUNT(*) AS qtd FROM professor;";

        const [resultado] = await this.#database.execute(SQL);

        return Number(resultado[0].qtd);
    };

    findById = async (prof_id) => {
        const resultado = await this.findByField(
            "prof_id",
            prof_id
        );

        return resultado[0] || null;
    };

    findByField = async (field, value) => {
        const allowedFields = [
            "prof_id",
            "prof_nome"
        ];

        if (!allowedFields.includes(field)) {
            throw new Error("Campo inválido para busca.");
        }

        const SQL = `
            SELECT *
            FROM professor
            WHERE ${field} = ?;
        `;

        const params = [
            value
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado;
    };

    verificarLogin = async (objProfessor) => {
        const SQL = `
            SELECT *
            FROM professor
            WHERE prof_nome = ? AND prof_id = ?
            LIMIT 1;
        `;

        const params = [
            objProfessor.prof_nome,
            objProfessor.prof_id
        ];

        const [resultado] = await this.#database.execute(SQL, params);

        return resultado[0] || null;
    };
};