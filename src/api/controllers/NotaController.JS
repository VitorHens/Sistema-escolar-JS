
module.exports = class NotaController {
    #notaService;

    constructor(notaServiceDependency) {
        this.#notaService = notaServiceDependency;
    }

    store = async (request, response, next) => {
        try {
            const resultado = await this.#notaService.createService(
                request.body
            );

            const objResposta = {
                success: true,
                message: "Cadastro realizado com sucesso",
                data: {
                    Notas: [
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
            const lista = await this.#notaService.findAll();

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    Notas: lista
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    show = async (request, response, next) => {
        try {
            const fre_id = Number(request.params.fre_id);

            const nota = await this.#notaService.findByIdService(
                fre_id
            );

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    Notas: [
                        nota
                    ]
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    findByMatriculaController = async (request, response, next) => {
        try {
            const matr_id = Number(request.params.matr_id);

            const notas = await this.#notaService.findByMatriculaService(
                matr_id
            );

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    Notas: notas
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    countController = async (request, response, next) => {
        try {
            const quantidade = await this.#notaService.countService();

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
            const fre_id = Number(request.params.fre_id);

            await this.#notaService.updateService(
                fre_id,
                request.body
            );

            const resultado = await this.#notaService.findByIdService(
                fre_id
            );

            const objResposta = {
                success: true,
                message: "Atualizado com sucesso",
                data: {
                    Notas: [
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
            const fre_id = Number(request.params.fre_id);

            const excluiu = await this.#notaService.deleteService(
                fre_id
            );

            const status = excluiu ? 200 : 404;
            const mensagem = excluiu
                ? "Excluído com sucesso"
                : "Nota não encontrada";

            const objResposta = {
                success: excluiu,
                message: mensagem,
                data: {
                    fre_id: fre_id
                }
            };

            return response.status(status).send(objResposta);
        } catch (error) {
            next(error);
        }
    };
};