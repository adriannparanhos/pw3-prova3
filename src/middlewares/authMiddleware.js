import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/jwtConfig.js";

const authenticateJWT = (req, res, next) => {
    const authHeader = req.header("Authorization");

    let token;
    if (authHeader) {
        const parts = authHeader.split(" ");
        if (parts.length === 2 && /^Bearer$/i.test(parts[0])) {
            token = parts[1];
        }
    }

    if (!token) {
        return res.status(401).json({ message: "Acesso negado. Token não fornecido." });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            if (err.name === "TokenExpiredError") {
                return res.status(401).json({ message: "Acesso negado. Token expirado." });
            }
            if (err.name === "JsonWebTokenError") {
                return res.status(403).json({ message: "Acesso negado. Token inválido." });
            }
            return res.status(403).json({ message: "Acesso negado. Erro na verificação do token." });
        }

        req.user = user;
        next();
    });
};

export default authenticateJWT;
