const jwt = require("jsonwebtoken");
const crypto = require("node:crypto");

module.exports = class MeuTokenJWT {
    static #KEY = process.env.JWT_SECRET;
    static #ALGORITHM = "HS256";
    static #TYPE = "JWT";

    #payload;
    #iss;
    #aud;
    #sub;
    #duration;

    constructor() {
        this.#payload = null;
        this.#iss = "http://localhost";
        this.#aud = "http://localhost";
        this.#sub = "acesso_sistema";
        this.#duration = 3600 * 24 * 30;
    }

    gerarToken = (claims) => {
        const headers = {
            alg: MeuTokenJWT.#ALGORITHM,
            typ: MeuTokenJWT.#TYPE
        };

        const agora = Math.floor(Date.now() / 1000);

        const payload = {
            iss: this.#iss,
            aud: this.#aud,
            sub: this.#sub,
            iat: agora,
            nbf: agora,
            exp: agora + this.#duration,
            jti: crypto.randomBytes(16).toString("hex"),
            professor: {
                prof_nome: claims.prof_nome ?? null,
                prof_id: claims.prof_id ?? null
            }
        };

        return jwt.sign(payload, MeuTokenJWT.#KEY, {
            algorithm: MeuTokenJWT.#ALGORITHM,
            header: headers
        });
    };

    validateToken = (stringToken) => {
        if (typeof stringToken !== "string" || stringToken === "") {
            return false;
        }

        let token = stringToken.trim();

        if (token.startsWith("Bearer ")) {
            token = token.substring(7);
        }

        const padrao = /^[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+$/;

        if (!padrao.test(token)) {
            return false;
        }

        try {
            const payloadValido = jwt.verify(token, MeuTokenJWT.#KEY, {
                algorithms: [MeuTokenJWT.#ALGORITHM]
            });

            if (payloadValido.iss !== this.#iss) {
                return false;
            }

            if (payloadValido.aud !== this.#aud) {
                return false;
            }

            if (payloadValido.sub !== this.#sub) {
                return false;
            }

            this.#payload = payloadValido;

            return true;
        } catch {
            return false;
        }
    };

    getPayload = () => {
        return this.#payload;
    };

    setPayload = (payload) => {
        this.#payload = payload;
        return this;
    };

    limparPayload = () => {
        this.#payload = null;
        return this;
    };

    getIss = () => {
        return this.#iss;
    };

    setIss = (iss) => {
        this.#iss = iss;
        return this;
    };

    getAud = () => {
        return this.#aud;
    };

    setAud = (aud) => {
        this.#aud = aud;
        return this;
    };

    getSub = () => {
        return this.#sub;
    };

    setSub = (sub) => {
        this.#sub = sub;
        return this;
    };

    getDuration = () => {
        return this.#duration;
    };

    setDuration = (duration) => {
        this.#duration = duration;
        return this;
    };
};