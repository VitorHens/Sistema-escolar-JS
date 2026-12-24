
module.exports = class AlunoController {
    #alunoService;

    constructor(alunoServiceDependency) {
        this.#alunoService = alunoServiceDependency;
    }

    store = async (request, response, next) => {
        try {
            const novoAluno = await this.#alunoService.createService(
                request.body
            );

            const objResposta = {
                success: true,
                message: "Cadastro realizado com sucesso",
                data: {
                    Alunos: [
                        {
                            alu_id: novoAluno.alu_id,
                            alu_nome: novoAluno.alu_nome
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
            const alunos = await this.#alunoService.findAllService();

            const objResposta = {
                success: true,
                message: "Busca realizada com sucesso",
                data: {
                    alunos: alunos
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    show = async (request, response, next) => {
        try {
            const alu_id = Number(request.params.alu_id);

            const aluno = await this.#alunoService.findByIdService(
                alu_id
            );

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    alunos: aluno
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    update = async (request, response, next) => {
        try {
            const alu_id = Number(request.params.alu_id);
            const alu_nome = request.body.aluno.alu_nome;

            await this.#alunoService.updateService(
                alu_id,
                alu_nome
            );

            const objResposta = {
                success: true,
                message: "Atualizado com sucesso",
                data: {
                    alunos: [
                        {
                            alu_id: alu_id,
                            alu_nome: alu_nome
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
            const alu_id = Number(request.params.alu_id);

            await this.#alunoService.deleteService(alu_id);

            const objResposta = {
                success: true,
                message: "Excluído com sucesso",
                data: {
                    alunos: [
                        {
                            alu_id: alu_id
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
            const total = await this.#alunoService.countService();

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