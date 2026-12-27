const express = require("express");
const path = require("node:path");

const ErrorResponse = require("../http/ErrorResponse.js");
const MysqlDatabase = require("../database/MysqlDatabase.JS");

const JwtMiddleware = require("../middlewares/Professor/ValidateProfessorToken.JS");

const AlunoDAO = require("../dao/AlunoDao.JS");
const AlunoService = require("../services/AlunoService.JS");
const AlunoController = require("../controllers/AlunoController.JS");
const ValidateAlunoBody = require("../middlewares/Aluno/ValidateAlunoBody.JS");
const ValidateAlunoId = require("../middlewares/Aluno/ValidateAlunoId.JS");
const AlunoRouter = require("../routes/AlunoRouter.JS");

const DisciplinaDAO = require("../dao/DisciplinaDao.JS");
const DisciplinaService = require("../services/DisciplinaService.JS");
const DisciplinaController = require("../controllers/DisciplinaController.JS");
const ValidateDisciplinaBody = require("../middlewares/Disciplina/ValidateDisciplinaBody.JS");
const ValidateDisciplinaId = require("../middlewares/Disciplina/ValidateDisciplinaId.JS");
const DisciplinaRouter = require("../routes/DisciplinaRouter.JS");

const ProfessorDAO = require("../dao/ProfessorDao.JS");
const ProfessorService = require("../services/ProfessorService.JS");
const ProfessorController = require("../controllers/ProfessorController.JS");
const ValidateProfessorBody = require("../middlewares/Professor/ValidateProfessorBody.JS");
const ValidateProfessorId = require("../middlewares/Professor/ValidateProfessorId.JS");
const ValidateProfessorLoginBody = require("../middlewares/Professor/ValidateProfessorLoginBody.JS");
const ProfessorRouter = require("../routes/ProfessorRouter.JS");

const TurmaDAO = require("../dao/TurmaDao.JS");
const TurmaService = require("../services/TurmaService.JS");
const TurmaController = require("../controllers/TurmaController.JS");
const ValidateTurmaBody = require("../middlewares/Turma/ValidateTurmaBody.JS");
const ValidateTurmaId = require("../middlewares/Turma/ValidateTurmaId.JS");
const TurmaRouter = require("../routes/TurmaRouter.JS");

const MatriculaDAO = require("../dao/MatriculaDao.JS");
const MatriculaService = require("../services/MatriculaService.js");
const MatriculaController = require("../controllers/MatriculaController.JS");
const ValidateMatriculaBody = require("../middlewares/Matricula/ValidateMatriculaBody.JS");
const ValidateMatriculaId = require("../middlewares/Matricula/ValidateMatriculaId.JS");
const MatriculaRouter = require("../routes/MatriculaRouter.JS");

const NotaDAO = require("../dao/NotaDao.JS");
const NotaService = require("../services/NotaService.JS");
const NotaController = require("../controllers/NotaController.JS");
const ValidateNotaBody = require("../middlewares/Nota/ValidateNotaBody.JS");
const ValidateNotaId = require("../middlewares/Nota/ValidateNotaId.JS");
const NotaRouter = require("../routes/NotaRouter.JS");

module.exports = class Server {
    #porta;
    #app;
    #jwtMiddleware;

    #alunoDAO;
    #disciplinaDAO;
    #professorDAO;
    #turmaDAO;
    #matriculaDAO;
    #notaDAO;

    constructor(porta) {
        this.#porta = porta ?? 8080;
    }

    init = async () => {
        this.#app = express();

        this.#app.use((request, response, next) => {
            response.setHeader(
                "Access-Control-Allow-Origin",
                "*"
            );

            response.setHeader(
                "Access-Control-Allow-Methods",
                "GET, POST, PUT, DELETE, OPTIONS"
            );

            response.setHeader(
                "Access-Control-Allow-Headers",
                "Content-Type, Authorization"
            );

            if (request.method === "OPTIONS") {
                return response.sendStatus(204);
            }

            next();
        });

        this.#app.use(express.json());
        this.#app.use(express.urlencoded({ extended: true }));

        this.#app.get("/", (request, response) => {
            return response.redirect(302, "/Login.html");
        });

        this.#app.use(
            express.static(
                path.resolve(__dirname, "../../../public")
            )
        );

        this.#jwtMiddleware = new JwtMiddleware();

        const db = await MysqlDatabase.getPool();

        this.#alunoDAO = new AlunoDAO(db);
        this.#disciplinaDAO = new DisciplinaDAO(db);
        this.#professorDAO = new ProfessorDAO(db);
        this.#turmaDAO = new TurmaDAO(db);
        this.#matriculaDAO = new MatriculaDAO(db);
        this.#notaDAO = new NotaDAO(db);

        this.setupAluno();
        this.setupDisciplina();
        this.setupProfessor();
        this.setupTurma();
        this.setupMatricula();
        this.setupNota();

        this.errorHandler();
    };

    setupAluno = () => {
        const validateAlunoBody = new ValidateAlunoBody();
        const validateAlunoId = new ValidateAlunoId();

        const alunoService = new AlunoService(
            this.#alunoDAO
        );

        const alunoController = new AlunoController(
            alunoService
        );

        const alunoRouter = new AlunoRouter(
            this.#jwtMiddleware,
            validateAlunoBody,
            validateAlunoId,
            alunoController
        );

        this.#app.use(
            "/alunos",
            alunoRouter.createRoutes()
        );
    };

    setupDisciplina = () => {
        const validateDisciplinaBody = new ValidateDisciplinaBody();
        const validateDisciplinaId = new ValidateDisciplinaId();

        const disciplinaService = new DisciplinaService(
            this.#disciplinaDAO
        );

        const disciplinaController = new DisciplinaController(
            disciplinaService
        );

        const disciplinaRouter = new DisciplinaRouter(
            this.#jwtMiddleware,
            validateDisciplinaBody,
            validateDisciplinaId,
            disciplinaController
        );

        this.#app.use(
            "/disciplinas",
            disciplinaRouter.createRoutes()
        );
    };

    setupProfessor = () => {
        const validateProfessorBody = new ValidateProfessorBody();
        const validateProfessorId = new ValidateProfessorId();
        const validateProfessorLoginBody = new ValidateProfessorLoginBody();

        const professorService = new ProfessorService(
            this.#professorDAO
        );

        const professorController = new ProfessorController(
            professorService
        );

        const professorRouter = new ProfessorRouter(
            this.#jwtMiddleware,
            validateProfessorBody,
            validateProfessorId,
            validateProfessorLoginBody,
            professorController
        );

        this.#app.use(
            "/professores",
            professorRouter.createRoutes()
        );
    };

    setupTurma = () => {
        const validateTurmaBody = new ValidateTurmaBody();
        const validateTurmaId = new ValidateTurmaId();

        const turmaService = new TurmaService(
            this.#turmaDAO,
            this.#disciplinaDAO,
            this.#professorDAO
        );

        const turmaController = new TurmaController(
            turmaService
        );

        const turmaRouter = new TurmaRouter(
            this.#jwtMiddleware,
            validateTurmaBody,
            validateTurmaId,
            turmaController
        );

        this.#app.use(
            "/turmas",
            turmaRouter.createRoutes()
        );
    };

    setupMatricula = () => {
        const validateMatriculaBody = new ValidateMatriculaBody();
        const validateMatriculaId = new ValidateMatriculaId();

        const matriculaService = new MatriculaService(
            this.#matriculaDAO,
            this.#turmaDAO,
            this.#alunoDAO,
            this.#notaDAO
        );

        const matriculaController = new MatriculaController(
            matriculaService
        );

        const matriculaRouter = new MatriculaRouter(
            this.#jwtMiddleware,
            validateMatriculaBody,
            validateMatriculaId,
            matriculaController
        );

        this.#app.use(
            "/matriculas",
            matriculaRouter.createRoutes()
        );
    };

    setupNota = () => {
        const validateNotaBody = new ValidateNotaBody();
        const validateNotaId = new ValidateNotaId();

        const notaService = new NotaService(
            this.#notaDAO,
            this.#matriculaDAO
        );

        const notaController = new NotaController(
            notaService
        );

        const notaRouter = new NotaRouter(
            this.#jwtMiddleware,
            validateNotaBody,
            validateNotaId,
            notaController
        );

        this.#app.use(
            "/notas",
            notaRouter.createRoutes()
        );
    };

    errorHandler = () => {
        this.#app.use((error, request, response, next) => {
            if (error instanceof ErrorResponse) {
                return response.status(error.httpCode).send({
                    success: false,
                    message: error.message,
                    error: error.error ?? {}
                });
            }

            const conflict = ["ER_DUP_ENTRY", "ER_ROW_IS_REFERENCED_2", "ER_NO_REFERENCED_ROW_2"].includes(error.code);
            const status = conflict ? 409 : (error.status >= 400 && error.status < 500 ? error.status : 500);
            const message = conflict ? "Registro duplicado ou vínculo inválido com outro cadastro."
                : status === 500 ? "Erro interno no servidor." : "Verifique os dados da requisição.";
            if (status === 500) console.error(error);
            return response.status(status).json({ success: false, message, error: { message } });
        });
    };

    run = () => {
        this.#app.listen(this.#porta, () => {
            console.log(
                `Servidor rodando em http://localhost:${this.#porta}/Login.html`
            );
        });
    };
};