
module.exports = class DisciplinaController {
    #disciplinaService;

    constructor(disciplinaServiceDependency) {
        this.#disciplinaService = disciplinaServiceDependency;
    }

    store = async (request, response, next) => {
        try {
            const novaDisciplina = await this.#disciplinaService.createService(
                request.body
            );

            const objResposta = {
                success: true,
                message: "Cadastro realizado com sucesso",
                data: {
                    disciplinas: [
                        {
                            dis_id: novaDisciplina.dis_id,
                            dis_nome: novaDisciplina.dis_nome
                        }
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
            const disciplinas = await this.#disciplinaService.findAllService();

            const objResposta = {
                success: true,
                message: "Busca realizada com sucesso",
                data: {
                    disciplinas: disciplinas
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    show = async (request, response, next) => {
        try {
            const dis_id = Number(request.params.dis_id);

            const disciplina = await this.#disciplinaService.findByIdService(
                dis_id
            );

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    disciplinas: disciplina
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    update = async (request, response, next) => {
        try {
            const dis_id = Number(request.params.dis_id);
            const dis_nome = request.body.disciplina.dis_nome;

            await this.#disciplinaService.updateService(
                dis_id,
                dis_nome
            );

            const objResposta = {
                success: true,
                message: "Atualizado com sucesso",
                data: {
                    disciplinas: [
                        {
                            dis_id: dis_id,
                            dis_nome: dis_nome
                        }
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
            const dis_id = Number(request.params.dis_id);

            await this.#disciplinaService.deleteService(dis_id);

            const objResposta = {
                success: true,
                message: "Excluído com sucesso",
                data: {
                    disciplinas: [
                        {
                            dis_id: dis_id
                        }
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
            const total = await this.#disciplinaService.countService();

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    count: total
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };
};