
module.exports = class TurmaController {
    #turmaService;

    constructor(turmaServiceDependency) {
        this.#turmaService = turmaServiceDependency;
    }

    store = async (request, response, next) => {
        try {
            const resultado = await this.#turmaService.createService(
                request.body
            );

            const objResposta = {
                success: true,
                message: "Cadastro realizado com sucesso",
                data: {
                    Turmas: [
                        resultado
                    ]
                }
            };

            return response.status(201).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    index = async (request, response, next) => {
        try {
            const lista = await this.#turmaService.findAll();

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    Turmas: lista
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    show = async (request, response, next) => {
        try {
            const tur_id = Number(request.params.tur_id);

            const turma = await this.#turmaService.findByIdService(
                tur_id
            );

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    Turmas: [
                        turma
                    ]
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    countController = async (request, response, next) => {
        try {
            const quantidade = await this.#turmaService.countService();

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    count: quantidade
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    update = async (request, response, next) => {
        try {
            const tur_id = Number(request.params.tur_id);

            await this.#turmaService.updateService(
                tur_id,
                request.body
            );

            const resultado = await this.#turmaService.findByIdService(
                tur_id
            );

            const objResposta = {
                success: true,
                message: "Atualizado com sucesso",
                data: {
                    Turmas: [
                        resultado
                    ]
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    destroy = async (request, response, next) => {
        try {
            const tur_id = Number(request.params.tur_id);

            const excluiu = await this.#turmaService.deleteService(
                tur_id
            );

            const status = excluiu ? 200 : 404;
            const mensagem = excluiu
                ? "Excluído com sucesso"
                : "Turma não encontrada";

            const objResposta = {
                success: excluiu,
                message: mensagem,
                data: {
                    tur_id: tur_id
                }
            };

            return response.status(status).send(objResposta);
        } catch (error) {
            next(error);
        }
    };
};