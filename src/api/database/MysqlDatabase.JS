const mysql = require("mysql2/promise");

module.exports = class MysqlDatabase {
    static #pool;

    static async connect() {
        if (!MysqlDatabase.#pool) {
            MysqlDatabase.#pool = mysql.createPool({
                host: "127.0.0.1",
                user: "root",
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME || "universidadeWeb",
                port: Number(process.env.DB_PORT || 3306),
                charset: "utf8mb4",
                waitForConnections: true,
                connectionLimit: 25,
                queueLimit: 0
            });

            try {
                const connection =
                    await MysqlDatabase.#pool.getConnection();

                console.log("Conectado ao MySQL com sucesso!");

                connection.release();
            } catch (error) {
                await MysqlDatabase.#pool.end();
                MysqlDatabase.#pool = null;

                console.error(
                    "Falha ao conectar ao MySQL:",
                    error.message
                );

                throw error;
            }
        }

        return MysqlDatabase.#pool;
    }

    static async getPool() {
        return await MysqlDatabase.connect();
    }
};