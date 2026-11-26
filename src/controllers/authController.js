import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import users from "../data/usersData.js";
import { JWT_SECRET, JWT_EXPIRES_IN, JWT_ALGORITHM } from "../config/jwtConfig.js";

class AuthController {
    static async register(req, res) {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Usuário e senha são obrigatórios!" });
        }

        const existingUser = users.find((u) => u.username === username);
        if (existingUser) {
            return res.status(409).json({ message: "Usuário já cadastrado!" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        users.push({ username, password: hashedPassword });

        return res.status(201).json({ message: "Usuário registrado com sucesso!" });
    }

    static async login(req, res) {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Usuário e senha são obrigatórios!" });
        }

        const user = users.find((u) => u.username === username);

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Login incorreto!" });
        }

        const token = jwt.sign(
            { username: user.username },
            JWT_SECRET,
            { expiresIn: JWT_EXPIRES_IN, algorithm: JWT_ALGORITHM }
        );

        return res.status(200).json({ token });
    }
}

export default AuthController;
