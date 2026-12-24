
module.exports = class MatriculaController {
    #matriculaService;

    constructor(matriculaServiceDependency) {
        this.#matriculaService = matriculaServiceDependency;
    }

    store = async (request, response, next) => {
        try {
            const resultado = await this.#matriculaService.createService(
                request.body
            );

            const objResposta = {
                success: true,
                message: "Cadastro realizado com sucesso",
                data: {
                    Matriculas: [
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
            const lista = await this.#matriculaService.findAll();

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    Matriculas: lista
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    show = async (request, response, next) => {
        try {
            const matr_id = Number(request.params.matr_id);

            const matricula = await this.#matriculaService.findByIdService(
                matr_id
            );

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    Matriculas: [
                        matricula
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
            const quantidade = await this.#matriculaService.countService();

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
            const matr_id = Number(request.params.matr_id);

            await this.#matriculaService.updateService(
                matr_id,
                request.body
            );

            const matriculaAtualizada =
                await this.#matriculaService.findByIdService(matr_id);

            const objResposta = {
                success: true,
                message: "Atualizado com sucesso",
                data: {
                    Matriculas: [
                        matriculaAtualizada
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
            const matr_id = Number(request.params.matr_id);

            const excluiu = await this.#matriculaService.deleteService(
                matr_id
            );

            const status = excluiu ? 200 : 404;
            const mensagem = excluiu
                ? "Excluído com sucesso"
                : "Matricula não encontrada";

            const objResposta = {
                success: excluiu,
                message: mensagem,
                data: {
                    matr_id: matr_id
                }
            };

            return response.status(status).send(objResposta);
        } catch (error) {
            next(error);
        }
    };
};