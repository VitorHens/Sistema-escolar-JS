
module.exports = class ProfessorController {
    #professorService;

    constructor(professorServiceDependency) {
        this.#professorService = professorServiceDependency;
    }

    loginController = async (request, response, next) => {
        try {
            const resultado = await this.#professorService.loginService(
                request.body.professor
            );

            const professor = resultado.professor;
            const token = resultado.token;

            const objResposta = {
                success: true,
                message: "Login realizado com sucesso",
                data: {
                    professor: {
                        prof_id: professor.prof_id,
                        prof_nome: professor.prof_nome
                    },
                    token: token
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    store = async (request, response, next) => {
        try {
            const novoProfessor = await this.#professorService.createService(
                request.body
            );

            const objResposta = {
                success: true,
                message: "Cadastro realizado com sucesso",
                data: {
                    Professores: [
                        {
                            prof_id: novoProfessor.prof_id,
                            prof_nome: novoProfessor.prof_nome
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
            const professores = await this.#professorService.findAllService();

            const objResposta = {
                success: true,
                message: "Busca realizada com sucesso",
                data: {
                    Professores: professores
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    show = async (request, response, next) => {
        try {
            const prof_id = Number(request.params.prof_id);

            const professor = await this.#professorService.findByIdService(
                prof_id
            );

            const objResposta = {
                success: true,
                message: "Executado com sucesso",
                data: {
                    Professores: professor
                }
            };

            return response.status(200).send(objResposta);
        } catch (error) {
            next(error);
        }
    };

    update = async (request, response, next) => {
        try {
            const prof_id = Number(request.params.prof_id);
            const prof_nome = request.body.professor.prof_nome;

            await this.#professorService.updateService(
                prof_id,
                prof_nome
            );

            const objResposta = {
                success: true,
                message: "Atualizado com sucesso",
                data: {
                    Professores: [
                        {
                            prof_id: prof_id,
                            prof_nome: prof_nome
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
            const prof_id = Number(request.params.prof_id);

            await this.#professorService.deleteService(prof_id);

            const objResposta = {
                success: true,
                message: "Excluído com sucesso",
                data: {
                    Professores: [
                        {
                            prof_id: prof_id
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
            const total = await this.#professorService.countService();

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